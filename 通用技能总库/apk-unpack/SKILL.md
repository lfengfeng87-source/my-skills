---
name: apk-unpack
description: Android APK 脱壳与加固对抗。识别 20+ 种加固方案（360/腾讯乐固/梆梆/阿里/网易易盾/爱加密/娜迦/几维/百度等），按有无 root 选择 BlackDex / FRIDA-DEXDump / youpk / dumpDex 等方案，脱壳后修复与验证。适用于 classes.dex 异常小、反编译不出真实代码、assets 有加密载荷等场景。
---
# apk-unpack · APK 脱壳与加固对抗

---

## 1. 先判断有没有壳

```bash
python tools/apk-info.py target.apk
```

看三项：
- `加固` 字段有没有报出方案名
- `DEX 数量` 和 `类总数约`（真实应用通常 > 5000 个类）
- `assets` 文件数（> 50 要警惕）

**手动确认：**

```bash
# 看 so 库名（最准）
unzip -l target.apk | grep '\.so$'

# 看 dex 大小
unzip -l target.apk | grep '\.dex$'
```

**判定表：**

| 现象 | 结论 |
| --- | --- |
| `classes.dex` < 10 KB | 几乎肯定有壳 |
| 有 `libjiagu.so` 等已知壳库 | 对应加固 |
| `assets/` 有 `.bin`/`.dat`/无扩展名大文件 | 载荷分离 |
| `lib/` 下有奇怪命名的 so（如 `libmobisec.so`） | 加固 |
| 反编译后 `MainActivity` 只有一行 `attachBaseContext` | 壳的入口 |

---

## 2. 加固方案 → 脱壳工具对照

| 加固 | 特征库 | 难度 | 首选工具 |
| --- | --- | --- | --- |
| **360 加固** | `libjiagu.so` `libjiagu_a64.so` | 中 | BlackDex / FRIDA-DEXDump |
| **腾讯乐固** | `libshella.so` `libshellx.so` | 中 | FRIDA-DEXDump |
| **梆梆** | `libsecexe.so` `libsecmain.so` | 高 | BlackDex（部分版本需 dumpDex） |
| **阿里聚安全** | `libDexHelper.so` | 中 | BlackDex |
| **阿里加固** | `libmobisec.so` | 中 | BlackDex |
| **网易易盾** | `libnesec.so` | 高 | FRIDA-DEXDump + 手动 |
| **爱加密** | `libexec.so` `libexecmain.so` | 中 | BlackDex |
| **娜迦** | `libchaosvmp.so` `libddog.so` `libfdog.so` | **极高**（VMP） | youpk / 定制 |
| **几维安全** | `libkwscmm.so` `libkwscr.so` | 高 | BlackDex |
| **百度加固** | `libbaiduprotect.so` | 中 | BlackDex |
| **网秦** | `libnqshield.so` | 中 | FRIDA-DEXDump |
| **腾讯御安全** | `libtup.so` `libshell.so` | 高 | FRIDA-DEXDump |
| **通付盾** | `libegis.so` | 高 | dumpDex |
| **盛大加固** | `libsproc.so` | 低 | BlackDex |
| **珊瑚灵御** | `libpreverify.so` | 中 | BlackDex |
| **未知** | — | — | 从 FRIDA-DEXDump 开始 |

---

## 3. 方案选择

```
设备情况
│
├─ 有 root
│   ├─ 想最快           → BlackDex（装 APK，点一下）
│   ├─ 要通用/可脚本化   → FRIDA-DEXDump
│   └─ 要处理 VMP/强壳   → youpk（需刷机）
│
└─ 无 root
    ├─ 有 Magisk        → 装 LSPosed + 相应模块
    ├─ 有虚拟空间        → VirtualApp 类方案（兼容性差）
    └─ 都没有            → 只能静态硬啃，成功率低
```

---

## 4. BlackDex 流程（推荐首选）

### 4.1 准备

```bash
# BlackDex 源码在 tools/unpack/BlackDex/
# 用 Android Studio 打开编译，或从 release 拿已编译 APK

# 装到设备
adb install BlackDex.apk

# 确认 root 可用
adb shell su -c id
```

### 4.2 脱壳

1. 打开 BlackDex
2. 授权 root
3. 列表里找到目标应用（先手动启动目标 app 一次，让壳解完密）
4. 点击 → 选择脱壳模式：
   - `Dump DEX` — 常规
   - `Deep Dump` — 更强，慢
   - `Dump All` — 全量
5. 等进度条完成

### 4.3 取回

```bash
adb pull /sdcard/BlackDex/<包名>/ ./dex_out/
```

---

## 5. FRIDA-DEXDump 流程

### 5.1 环境

```bash
pip install frida-dexdump
# 确认 frida-server 已在设备运行且版本匹配
frida-ps -U
```

### 5.2 脱壳

```bash
# 关键：先手动启动 app，等 UI 出来，让它把 dex 都解密到内存
# 然后 attach 上去 dump
frida-dexdump -U -n "目标应用名"

# 或 spawn 模式（如果 app 有反调试，spawn 更好）
frida-dexdump -U -f com.target.app

# 指定输出
frida-dexdump -U -f com.target.app -o ./dex_out/
```

### 5.3 修复

dump 出来的 dex 往往是**不完整的**（只 dump 到部分内存），直接打开会报错。必须修复：

```bash
# 用 FRIDA-DEXDump 自带的修复脚本
python tools/unpack/FRIDA-DEXDump/frida_dexdump/fix_dex.py ./dex_out/*.dex

# 或用 dex2jar 试着转，能转说明结构基本完整
sh tools/bin/dex2jar/dex-tools-v2.4/d2j-dex2jar.sh ./dex_out/classes.dex
```

### 5.4 自定义 dump 脚本（特殊壳）

```javascript
// custom-dump.js — 主动搜内存里的 dex 魔数
Java.perform(function () {
    var ranges = Process.enumerateRanges('r--');
    var dexMagic = '64 65 78 0a 30 33 35 00';  // dex\n035

    ranges.forEach(function (range) {
        try {
            var found = Memory.scanSync(range.base, range.size, dexMagic);
            if (found.length > 0) {
                console.log('[+] ' + found.length + ' dex @ ' + range.base);
                found.forEach(function (m, i) {
                    var size = m.address.add(0x20).readU32();  // file_size
                    if (size > 0x1000 && size < 0x4000000) {
                        var buf = Memory.readByteArray(m.address, size);
                        var f = new File('/sdcard/dex_' + range.base + '_' + i + '.dex', 'wb');
                        f.write(buf);
                        f.flush();
                        f.close();
                        console.log('    saved ' + size + ' bytes');
                    }
                });
            }
        } catch (e) {}
    });
});
```

---

## 6. youpk 流程（强壳 / VMP）

youpk 是一个**基于 AOSP 的脱壳机**，需要刷入定制 ROM。

```bash
# tools/unpack/youpk/ 里只有 README，实际需要：
# 1. 下载 AOSP 源码
# 2. 应用 youpk 补丁
# 3. 编译刷入设备（Pixel 系列最稳）

# 优点：能对付娜迦 VMP 这类极端壳
# 缺点：门槛高，需要专门设备
```

**何时值得上 youpk：**
- BlackDex 和 FRIDA-DEXDump 都失败
- 目标用 VMP 保护关键方法
- 需要长期批量处理

---

## 7. 脱壳后必做验证

```bash
# 1. dex 能否解析
python skills/05-路由与验证/re-verify/re-check.py js  # 不适用
# 用 dexdump
dexdump -f classes.dex | head -20

# 2. 类数量对比
python -c "
import struct
d = open('classes.dex','rb').read()
if d[:4]==b'dex\n':
    print('string_ids:', struct.unpack_from('<I', d, 0x38)[0])
    print('class_defs:', struct.unpack_from('<I', d, 0x60)[0])
"

# 3. 能否反编译
java -jar tools/bin/apktool/apktool_2.11.1.jar d target.apk -o verify_out/
ls verify_out/smali*/ | head

# 4. 找得到真实入口吗
grep -rn "extends android.app.Application" verify_out/smali*/
```

**通过标准：**
- `class_defs` 数量 > 500（真实应用通常几千）
- 能反编译出有实际逻辑的代码（不是全 `nop`）
- 能找到 `Application` 子类且不是壳的类

---

## 8. 回包装配

脱出来的 dex 要放回 APK 才能用：

```bash
# 1. 处理旧的
cd target_apk_dir
rm -f classes*.dex

# 2. 放进新的（重命名成 classes.dex / classes2.dex ...）
cp dex_out/dex_0001.dex classes.dex
cp dex_out/dex_0002.dex classes2.dex

# 3. 回包
cd ..
java -jar tools/bin/apktool/apktool_2.11.1.jar b target_apk_dir -o rebuilt.apk

# 4. 对齐 + 签名
zipalign -f 4 rebuilt.apk aligned.apk
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar --apks aligned.apk

# 5. 装
adb install -r aligned-aligned-signed.apk
```

---

## 9. 常见脱壳失败原因

| 现象 | 原因 | 对策 |
| --- | --- | --- |
| dump 出的 dex 只有壳自身 | 时机太早，还没解密 | 等 UI 完全加载后再 dump |
| dex 解析报 "invalid header" | 只 dump 到部分内存 | fix_dex 修复，或分块拼 |
| dex 能开但方法全是 nop | 指令抽取壳 | 需要方法级 dump（hook `ArtMethod::Invoke`）|
| 脱出来 class 数量正常但找不到目标类 | 多 dex 只拿了第一个 | Dump All 模式 |
| 一 attach 就崩 | 反调试 | 用 HLuda-server 或 hook 检测点 |
| 脱出来的 dex 运行时报 ClassNotFound | 有依赖缺失 | 确认所有 classes*.dex 都拿到 |
| 回包后闪退 | 有自校验 | 找 `getPackageInfo().signatures` 对比并 patch |

---

## 10. 反调试对抗

**先看有没有反调试：**

```bash
adb shell cat /proc/$(adb shell pidof com.target.app)/status | grep TracerPid
# 非 0 说明有进程在跟踪
```

**常见反调试点及 hook：**

```javascript
Java.perform(function () {
    // 1. Debug.isDebuggerConnected
    var Debug = Java.use('android.os.Debug');
    Debug.isDebuggerConnected.implementation = function () {
        console.log('[*] isDebuggerConnected called → false');
        return false;
    };

    // 2. 文件检测 /proc/self/status
    var File = Java.use('java.io.File');
    File.exists.implementation = function () {
        var p = this.getAbsolutePath();
        if (p.indexOf('frida') >= 0 || p.indexOf('xposed') >= 0 || p.indexOf('magisk') >= 0) {
            console.log('[*] 隐藏 ' + p);
            return false;
        }
        return this.exists();
    };

    // 3. ptrace 检测（native 层）
    var ptrace = Module.findExportByName('libc.so', 'ptrace');
    if (ptrace) {
        Interceptor.replace(ptrace, new NativeCallback(function () {
            return 0;   // 假装成功
        }, 'long', ['int', 'int', 'pointer', 'pointer']));
    }
});
```

**更彻底：** 用 `tools/unpack/HLuda-server`（如果拉到了）或自行编译魔改 frida-server。

---

## 11. 与本包其他技能的衔接

```
apk-info 报出加固
    ↓
本技能（apk-unpack）脱壳
    ↓ 得到干净 dex
apk-reverse §2 静态分析
    ↓ 找到 native 关键逻辑
xigong-auto-reverse / elf-local-auth-patcher（如果 so 也有壳）
    ↓
re-verify 验收
```

**提示：** 很多 APK 是「Java 层壳 + native 层壳」双保险。dex 脱完发现关键逻辑在 `.so` 里，那就转到 ELF 技能链。

