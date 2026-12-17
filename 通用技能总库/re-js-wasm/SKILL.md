---
name: re-js-wasm
description: 前端与 WASM 逆向。JS 混淆还原、签名算法定位与抽取、WebAssembly 反编译与还原、微信小程序 wxapkg 解包、Electron asar 提取、Node 原生模块。适用于网站参数签名、前端加密算法、WASM 保护逻辑、小程序协议还原。
---
# re-js-wasm · 前端与 WASM 逆向

**覆盖 17 个二进制技能完全没碰的领域：浏览器侧与 WebAssembly。**

---

## 0. 分层决策

```
目标在前端？
│
├─ 普通 JS 混淆        → §1 混淆还原
├─ 要破某个参数签名     → §2 签名定位与抽取
├─ 加密逻辑在 WASM      → §3 WASM 反编译
├─ 微信小程序           → §4 wxapkg 解包
├─ Electron 应用        → §5 asar 提取
└─ Node 原生 .node      → §6 按 ELF/PE 走二进制链
```

---

## 1. JS 混淆还原

### 1.1 识别混淆器

```bash
# 常见特征
grep -oE '_0x[0-9a-f]{4,6}' sample.js | head -3      # obfuscator.io
grep -c 'var _0x' sample.js                          # 变量名模式
grep -oE '\x60[^`]{200,}\x60' sample.js | head -1    # 大字符串拼接
head -c 500 sample.js                                # 看有无 eval/Function
```

| 特征 | 混淆器 | 首选手段 |
| --- | --- | --- |
| `_0x` 十六进制变量名 | obfuscator.io / javascript-obfuscator | AST 还原 |
| 字符串数组 + 位移函数 | 同上（stringArray） | 提取数组 → 批量解码 |
| 控制流平坦化（`while(!![])` + switch） | javascript-obfuscator controlFlowFlattening | AST 重建 |
| 十六进制转义 `\x6e\x61...` | 简单转义 | 直接解码 |
| 整文件一行 + `eval` | 打包器 | 动态执行取结果 |

### 1.2 静态还原（AST，最稳）

```javascript
// deobf.mjs — 基于 Babel 的通用还原
import { parse } from '@babel/parser';
import traverse from '@babel/traverse';
import generate from '@babel/generator';
import * as t from '@babel/types';
import fs from 'node:fs';

const code = fs.readFileSync(process.argv[2], 'utf8');
const ast = parse(code, { sourceType: 'unambiguous', allowReturnOutsideFunction: true });

// 1) 字符串数组提取 + 引用替换
const stringArrays = new Map();
traverse(ast, {
  VariableDeclarator(path) {
    const { id, init } = path.node;
    if (t.isIdentifier(id) && t.isArrayExpression(init)) {
      const vals = init.elements.map(e => t.isStringLiteral(e) ? e.value : null);
      if (vals.every(v => v !== null) && vals.length > 10) {
        stringArrays.set(id.name, vals);
        console.log(`[+] 字符串数组 ${id.name}: ${vals.length} 项`);
      }
    }
  },
});

// 2) 常量折叠 + 成员访问规范化
traverse(ast, {
  BinaryExpression(path) {
    const v = path.evaluate();
    if (v.confident) path.replaceWith(t.valueToTree(v.value));
  },
  MemberExpression(path) {
    // obj["key"] → obj.key
    if (t.isStringLiteral(path.node.property) && /^[A-Za-z_$][\w$]*$/.test(path.node.property.value)) {
      path.node.computed = false;
      path.node.property = t.identifier(path.node.property.value);
    }
  },
  // !0 → true, !1 → false, void 0 → undefined
  UnaryExpression(path) {
    const v = path.evaluate();
    if (v.confident && typeof v.value === 'boolean') {
      path.replaceWith(t.booleanLiteral(v.value));
    }
  },
});

fs.writeFileSync('deobf.js', generate(ast, { comments: true, compact: false }).code);
console.log('[+] 输出 deobf.js');
```

### 1.3 动态脱壳（eval/Function 场景）

```javascript
// 在目标页面 Console 里跑：拦截所有 eval/Function
(() => {
  const origEval = window.eval;
  const origFn = window.Function;
  window.__dumped = [];

  window.eval = function (s) {
    console.log('[eval]', s.length, 'chars');
    window.__dumped.push(s);
    return origEval.call(this, s);
  };

  window.Function = new Proxy(origFn, {
    construct(target, args) {
      const body = args.length > 1 ? args[args.length - 1] : args[0];
      console.log('[Function]', body.length, 'chars');
      window.__dumped.push(body);
      return Reflect.construct(target, args);
    },
    apply(target, thisArg, args) {
      const body = args.length > 1 ? args[args.length - 1] : args[0];
      window.__dumped.push(body);
      return Reflect.apply(target, thisArg, args);
    },
  });

  console.log('[+] eval/Function 已拦截，执行关键操作后查看 __dumped');
})();
```

---

## 2. 签名定位与抽取

### 2.1 三步定位法

```
1) 网络层定位    → 找出哪个请求带 sign
2) 调用栈回溯    → 从 XHR/fetch 往回找赋值处
3) 参数冻结验证  → hook 常见加密函数确认
```

### 2.2 网络层拦截

```javascript
(() => {
  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (m, u, ...r) {
    this.__m = m; this.__u = u;
    return origOpen.call(this, m, u, ...r);
  };

  XMLHttpRequest.prototype.send = function (body) {
    console.log('[XHR]', this.__m, this.__u);
    if (body) console.log('  body:', body);

    // 抓所有自定义头（sign 常在头里）
    const raw = this.setRequestHeader;
    console.log('  headers 会在 send 后抓，见下');

    return origSend.call(this, body);
  };

  // fetch 拦截
  const origFetch = window.fetch;
  window.fetch = function (input, init) {
    console.log('[fetch]', typeof input === 'string' ? input : input.url);
    if (init?.body) console.log('  body:', init.body);
    if (init?.headers) console.log('  headers:', init.headers);
    return origFetch.apply(this, arguments);
  };
})();
```

### 2.3 Hook 常见加密函数（带调用栈）

```javascript
(() => {
  const log = (tag, args, ret) => {
    const stack = new Error().stack.split('\n').slice(2, 6).join('\n');
    console.log(`[${tag}]`, args, '=>', ret);
    console.log('  调用栈:', stack);
  };

  // WebCrypto
  if (window.crypto?.subtle) {
    for (const m of ['digest', 'encrypt', 'decrypt', 'sign', 'importKey']) {
      const orig = crypto.subtle[m];
      if (!orig) continue;
      crypto.subtle[m] = async function (...a) {
        const r = await orig.apply(this, a);
        log('subtle.' + m, a.map(x => x instanceof ArrayBuffer ? new Uint8Array(x) : x), r);
        return r;
      };
    }
  }

  // CryptoJS
  if (window.CryptoJS) {
    for (const algo of ['MD5', 'SHA1', 'SHA256', 'SHA512', 'AES', 'DES', 'HmacMD5', 'HmacSHA256']) {
      const f = CryptoJS[algo];
      if (typeof f !== 'function') continue;
      CryptoJS[algo] = function (...a) {
        const r = f.apply(this, a);
        log('CryptoJS.' + algo, a, r.toString());
        return r;
      };
      if (f.create) CryptoJS[algo].create = f.create;
    }
  }

  // JSEncrypt
  if (window.JSEncrypt) {
    const orig = JSEncrypt.prototype.encrypt;
    JSEncrypt.prototype.encrypt = function (s) {
      const r = orig.call(this, s);
      log('JSEncrypt.encrypt', [s], r);
      return r;
    };
  }

  // btoa/atob（Base64 中间层）
  for (const f of ['btoa', 'atob']) {
    const orig = window[f];
    window[f] = function (s) {
      const r = orig.call(this, s);
      log(f, [String(s).slice(0, 80)], String(r).slice(0, 80));
      return r;
    };
  }

  console.log('[+] 加密函数已挂载');
})();
```

### 2.4 抽取成纯模块

抽取三原则：

| 原则 | 说明 |
| --- | --- |
| **闭包完整** | 把所有依赖的变量、常量、辅助函数一起带走 |
| **宿主对象外置** | `navigator`/`document`/`window` 用参数注入，不要硬写值 |
| **可验证** | 抽完必须与页面结果逐字节对拍 |

```javascript
// pure.mjs 模板
export function createRuntime(env = {}) {
  const {
    userAgent   = 'MUST_CAPTURE',
    platform    = 'MUST_CAPTURE',
    hardwareConcurrency = 8,
    now         = () => Date.now(),
  } = env;

  // ---- 依赖闭包（原样粘贴，不改写）----
  const SALT = 'xxx';
  function _0x_inner(x) { /* 原样 */ }
  // -------------------------------------

  function sign(input) {
    // 原逻辑
    return 'xxx';
  }

  return { sign };
}
```

**MUST_CAPTURE 标记**：凡是依赖真实浏览器才能得到值（UA、指纹）的，必须标出来，不能瞎填。

### 2.5 对拍验证

```javascript
// verify.mjs
import { createRuntime } from './pure.mjs';

const rt = createRuntime({ userAgent: '<从浏览器复制>', platform: '<从浏览器复制>' });

const CASES = [
  { in: 'test', expect: '<页面里实测的值>' },
  { in: '',     expect: '<页面里实测的值>' },
];

let fail = 0;
for (const [i, c] of CASES.entries()) {
  const got = rt.sign(c.in);
  if (got === c.expect) console.log(`[PASS] ${i}: ${got}`);
  else { console.log(`[FAIL] ${i}: 期望 ${c.expect} 实际 ${got}`); fail++; }
}

// 稳定性
const set = new Set();
for (let i = 0; i < 10; i++) set.add(rt.sign('x'));
console.log(set.size === 1 ? '[PASS] 稳定' : `[FAIL] ${set.size} 种结果`);

process.exit(fail ? 1 : 0);
```

---

## 3. WASM 反编译与还原

### 3.1 识别与提取

```bash
# 找 wasm 模块
grep -oE '[a-zA-Z0-9_/.-]+\.wasm' *.js | sort -u
# 内联 wasm（base64）
grep -oE 'data:application/wasm;base64,[A-Za-z0-9+/=]{100,}' *.js | head -1

# 检查魔数
xxd -l 8 module.wasm     # 应为 00 61 73 6d 01 00 00 00
```

### 3.2 反编译工具链

```bash
# 1) 结构导出（段、函数、类型）
wasm-objdump -x module.wasm > struct.txt

# 2) 反汇编（可读的 WAT）
wasm2wat module.wasm -o module.wat

# 3) 反编译成伪 C（最有用）
#    a) wasm-decompile（wabt 自带，快速）
wasm-decompile module.wasm -o module.dcmp

#    b) Ghidra + wasm 插件（最准）
#       装 ghidra-wasm-plugin 后直接导入 .wasm

#    c) wasm2c → C 源码 → 用正常 C 工具链分析
wasm2c module.wasm -o module.c
```

### 3.3 关键：导出函数定位

```bash
# 看导出表（哪个是加密入口）
wasm-objdump -x module.wasm | grep -A 30 'Export'
```

WAT 里导出函数长这样：

```wat
(export "sign" (func 42))
(export "encrypt" (func 57))
```

### 3.4 内存交互还原

WASM 与 JS 交互全部通过**线性内存**：

```javascript
// 典型调用模式
const { instance } = await WebAssembly.instantiate(bytes, imports);
const mem = new Uint8Array(instance.exports.memory.buffer);

// 1) 把输入写进内存
const input = new TextEncoder().encode('hello');
const ptr = instance.exports.malloc ? instance.exports.malloc(input.length) : 1024;
mem.set(input, ptr);

// 2) 调用
const retLen = instance.exports.sign(ptr, input.length);

// 3) 读回结果
const result = mem.slice(retLen, retLen + 32);
console.log(Buffer.from(result).toString('hex'));
```

**还原要点**：
- `imports` 里的 JS 函数（如 `env.xxx`）必须原样提供，缺一个就实例化失败
- 内存偏移（如固定 `1024`）要从 `malloc` 或原 JS 代码里找
- 若有多内存（`memory.grow`），注意每次 grow 后要重新取 `buffer`

### 3.5 还原成纯 Node 可跑

```javascript
// wasm-pure.mjs
import fs from 'node:fs';

const wasmBytes = fs.readFileSync('./module.wasm');

// 补齐 imports（从原 JS 里抄）
const imports = {
  env: {
    memory: new WebAssembly.Memory({ initial: 256 }),
    abort: () => { throw new Error('abort'); },
    // ...按 wasm-objdump -x 的 Import 段逐个补齐
  },
};

const { instance } = await WebAssembly.instantiate(wasmBytes, imports);

export function sign(input) {
  const mem = new Uint8Array(instance.exports.memory.buffer);
  const buf = Buffer.from(input, 'utf8');
  const ptr = 1024;                     // 按实际调整
  mem.set(buf, ptr);
  const outPtr = instance.exports.sign(ptr, buf.length);
  return Buffer.from(mem.slice(outPtr, outPtr + 32)).toString('hex');
}

// 自测
console.log(sign('hello'));
```

---

## 4. 微信小程序 wxapkg

### 4.1 定位包文件

| 平台 | 路径 |
| --- | --- |
| Android | `/data/data/com.tencent.mm/MicroMsg/<hash>/appbrand/pkg/*.wxapkg` |
| Windows | `%USERPROFILE%\Documents\WeChat Files\Applet\<appid>\` |
| macOS | `~/Library/Containers/com.tencent.xinWeChat/.../Applet/` |

需要 root 或微信 PC 版缓存。

### 4.2 解包

```bash
# 方案 1：wxappUnpacker（Node）
npm i -g wxappUnpacker
node wuWxapkg.js __APP__.wxapkg

# 方案 2：unveilr（Go，更稳）
unveilr wxapkg -o out ./__APP__.wxapkg

# 方案 3：手写（结构很简单）
python3 - <<'PY'
import struct, sys, os
p = sys.argv[1] if len(sys.argv)>1 else '__APP__.wxapkg'
d = open(p,'rb').read()
# 格式: 0xBE | u32 info1 | u32 indexInfoLength | u32 bodyInfoLength | 0xED | u32 fileCount | ...
off = 14
fileCount = struct.unpack_from('>I', d, 14)[0]
print('文件数:', fileCount)
off = 18
os.makedirs('out', exist_ok=True)
for i in range(fileCount):
    nameLen = struct.unpack_from('>I', d, off)[0]; off += 4
    name = d[off:off+nameLen].decode('utf-8', 'ignore'); off += nameLen
    size = struct.unpack_from('>I', d, off)[0]; off += 4
    body = d[off:off+size]; off += size
    path = os.path.join('out', name.lstrip('/'))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path,'wb').write(body)
    print(f'  {name}  {size} bytes')
PY
```

### 4.3 反编译 WXML / WXSS

```bash
# wxml → html
# wxss → css（基本语法相同）
# js 是混淆过的 ES5，可直接用 §1 的 AST 还原
```

### 4.4 抓小程序请求

小程序网络请求走 `wx.request`，用 Frida hook：

```javascript
// Frida: hook wx.request
Java.perform(() => {
  const WX = Java.use('com.tencent.mm.plugin.appbrand.jsapi.request.b');
  // 或直接 hook OkHttp
  const OkHttp = Java.use('okhttp3.Request$Builder');
  OkHttp.url.overload('java.lang.String').implementation = function (u) {
    console.log('[req]', u);
    return this.url(u);
  };
});
```

---

## 5. Electron asar

```bash
# 提取
npm i -g asar
asar extract app.asar app/
asar list app.asar | head -20

# 找主进程入口
cat app/package.json | grep main
```

**关键点**：
- `app/main.js` 是主进程（有 Node 权限，能读写文件）
- `app/renderer/` 是渲染进程（浏览器环境）
- 加密逻辑常在 preload 或主进程
- 若有 `app.asar.unpacked/`，说明有原生模块，进去看 `.node`

---

## 6. Node 原生模块 .node

`.node` 就是 `.dll`/`.so`：

```bash
file addon.node
# Linux: ELF  → 走 elf 链（re-dispatch → xigong-auto-reverse）
# Windows: PE → 走 pe 链
# macOS: Mach-O
```

`node-gyp` 编译的模块通常保留了 `napi_*` 符号，很容易定位导出函数。

---

## 7. 完整流程（前端签名一条龙）

```
1. 抓包          找带 sign 的请求
2. 网络拦截      §2.2 定位发起位置
3. 加密 Hook     §2.3 抓入参/返回值/调用栈
4. 静态还原      §1.2 AST 还原混淆
5. 抽纯模块      §2.4 闭包 + 环境外置
6. 对拍验证      §2.5 逐字节一致
7. 落盘交付      pure.mjs + env.mjs + verify.mjs
```

---

## 8. 常见坑

| 坑 | 原因 | 解 |
| --- | --- | --- |
| Hook 挂上但没日志 | 页面用的是 iframe 里的 window | 对所有 frame 注入 |
| CryptoJS 挂不住 | 被 webpack 打包成内部变量 | hook `Object.prototype` 或直接改源码 |
| 抽出来结果不对 | 少带了闭包里的常量 | 用 `toString()` 打印整个函数体检查 |
| WASM 实例化失败 | imports 缺项 | `wasm-objdump -x` 的 Import 段逐个补 |
| 小程序解包乱码 | 加密的 wxapkg（有 `V1MMWX` 头） | 需要先用 wxapkg 解密工具处理 |
| 结果每次不同 | 混入了时间戳/随机数 | hook `Date.now`/`Math.random` 冻结 |

---

## 9. 与二进制链的衔接

```
JS/WASM 层看不清 → 下沉到二进制
    ↓
.node / wasm 内嵌的 .so → re-dispatch → 二进制技能链
    ↓
结果回到 re-verify 对拍
```

