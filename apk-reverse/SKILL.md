---
name: apk-reverse
description: APK 逆向全流程主技能。从拿到 APK 到提取算法/绕过校验/还原协议的完整链路：环境自检、结构分析、反编译、动态 Hook、脱壳、重签名、验证。集成了 42 个开源工具的调用方式与 14 个常见加固方案的应对策略。任何 Android APK 相关的逆向、分析、修改、脱壳任务都从这里开始。
---
# apk-reverse · APK 逆向全流程

**这是主入口。先读这里，再按需跳子技能或工具。**

---

## 0. 三分钟决策

```
拿到 APK
│
├─ 只想看它干什么          → §2 静态分析
├─ 想看运行时行为          → §3 动态分析
├─ 有加固/壳，反编译不出    → §4 脱壳
├─ 要改代码/绕校验          → §5 改包重签
├─ 要提取签名算法           → §6 算法还原
└─ 卡住了                  → re-failure-cases
```

---

## 1. 环境自检（先跑这个）

```bash
python tools/apk-env-check.py
```

没跑通就先别往下走。它会检查：

| 工具 | 用途 | 缺失影响 |
| --- | --- | --- |
| java / jadx | 反编译 | 无法静态分析 |
| apktool | 拆包回包 | 无法改包 |
| python3 | 脚本 | 大部分工具跑不了 |
| adb | 真机调试 | 无法动态 |
| frida | Hook | 无法运行时 |
| unzip/7z | 解包 | 无法看结构 |

---

## 2. 静态分析

### 2.1 第一步：看结构（不用装任何东西）

```bash
python tools/apk-info.py target.apk
```

输出：包名、版本、权限、Activity、Service、Receiver、native 库、DEX 数量、签名信息、加固特征。

### 2.2 完整反编译

```bash
# 方案 A：jadx（Java 源码，看逻辑最快）
python tools/jadx/bin/jadx -d out/ --show-bad-code target.apk
# 输出 out/sources/ 是 .java，out/resources/ 是资源

# 方案 B：apktool（smali + 完整资源，要改包时用）
python tools/apk/apktool/apktool.jar d target.apk -o apk_out/
# 输出 apk_out/smali*/ 是字节码，apk_out/res/ 是资源

# 方案 C：androguard（Python API，批量处理）
python3 -c "
from androguard.core.apk import APK
a = APK('target.apk')
print('包名:', a.get_package())
print('权限:', a.get_permissions())
print('Activity:', a.get_activities())
"
```

### 2.3 找关键代码

```bash
# 找网络请求相关
grep -rn "OkHttp\|HttpURLConnection\|Retrofit\|okhttp3" apk_out/smali*/

# 找加密相关
grep -rn "MessageDigest\|Cipher\|SecretKey\|AES\|RSA\|MD5\|SHA" apk_out/smali*/

# 找 sign/签名参数
grep -rn "\"sign\"\|\"signature\"\|\"token\"\|\"secret\"" apk_out/smali*/

# 找校验/root检测
grep -rn "isRooted\|checkRoot\|su -c\|/system/xbin/su\|isDebug" apk_out/smali*/
```

### 2.4 恶意/风险扫描

```bash
# quark-engine（行为评分）
python tools/static/quark-engine/quark.py -a target.apk -s

# MobSF（全流程框架，需要 Web UI）
# 见 tools/allinone/Mobile-Security-Framework-MobSF/
```

---

## 3. 动态分析

### 3.1 Frida 基础

```bash
# 1) 推 frida-server 到设备
adb push frida-server /data/local/tmp/
adb shell "chmod 755 /data/local/tmp/frida-server"
adb shell "/data/local/tmp/frida-server &"

# 2) 验证连通
frida-ps -U

# 3) Hook 目标
frida -U -f com.target.app -l hook.js --no-pause
```

### 3.2 通用 Hook 模板

```javascript
// hook.js — 万能起点
Java.perform(function () {
    // 1) 抓所有 Activity
    var Activity = Java.use('android.app.Activity');
    Activity.onCreate.overload('android.os.Bundle').implementation = function (b) {
        console.log('[Activity]', this.getClass().getName());
        return this.onCreate(b);
    };

    // 2) 抓 SharedPreferences
    var SP = Java.use('android.app.SharedPreferencesImpl');
    SP.getString.implementation = function (k, d) {
        var v = this.getString(k, d);
        console.log('[SP]', k, '=', v);
        return v;
    };

    // 3) 抓网络请求
    var OkHttpClient = Java.use('okhttp3.OkHttpClient');
    var Builder = Java.use('okhttp3.Request$Builder');
    Builder.build.implementation = function () {
        var req = this.build();
        console.log('[HTTP]', req.method(), req.url().toString());
        var headers = req.headers();
        for (var i = 0; i < headers.size(); i++) {
            console.log('   ', headers.name(i), '=', headers.value(i));
        }
        return req;
    };
});
```

### 3.3 objection 一键搞定

```bash
pip install objection
objection -g com.target.app explore

# 进去之后
android hooking list activities
android hooking watch class_method com.target.MainActivity.sign --dump-args --dump-return
android sslpinning disable        # 一键绕过 pinning
android root disable              # 一键绕过 root 检测
android keystore list
```

### 3.4 抓包

```bash
# mitmproxy
python tools/network/mitmproxy/mitmproxy -p 8080 -w traffic.flow

# 手机设置代理到你电脑 IP:8080，装证书
# Android 7+ 需要把证书装到系统信任区（需 root）或改 network_security_config

# 普通 app（不 pinning）：装用户证书即可
# 有 pinning：用 objection sslpinning disable 或 JustTrustMe 模块
```

---

## 4. 脱壳

### 4.1 先判断有没有壳

```bash
python tools/apk-info.py target.apk | grep -A 20 '加固特征'
```

或手动看：

```bash
unzip -l target.apk | grep -E 'assets/|lib/'
```

**常见加固特征：**

| 特征 | 加固方案 | 脱壳工具 |
| --- | --- | --- |
| `libjiagu.so` | 360 加固 | BlackDex / youpk |
| `libshella.so`、`libshellx.so` | 腾讯乐固 | FRIDA-DEXDump |
| `libsecexe.so`、`libsecmain.so` | 梆梆 | BlackDex |
| `libDexHelper.so` | 阿里聚安全 | dumpDex |
| `libmobisec.so` | 阿里 | BlackDex |
| `libnesec.so` | 网易易盾 | FRIDA-DEXDump |
| `libexec.so`、`libexecmain.so` | 爱加密 | BlackDex |
| `libnqshield.so` | 网秦 | FRIDA-DEXDump |
| `classes.dex` < 10 KB | 通用壳 | 任意内存 dump |
| `assets/` 有大量加密文件 | 通用壳 | dumpDex |

### 4.2 脱壳方案选择

```
有 root？
├─ 是 → BlackDex（最简单，一个 APK 装上去点一下）
│       或 FRIDA-DEXDump（更灵活）
└─ 否 → youpk（需要刷机）
        或 用 Magisk + LSPosed 搭环境
```

### 4.3 FRIDA-DEXDump 用法

```bash
# 1) 装
pip install frida-dexdump

# 2) 跑（app 要已经启动过，让壳解密完）
frida-dexdump -U -f com.target.app

# 3) 输出在当前目录 dex/ 下
# 4) 修复合成的 dex
python tools/unpack/FRIDA-DEXDump/frida_dexdump/fix_dex.py dex/*.dex
```

### 4.4 BlackDex 用法

```bash
# 1) 从 tools/unpack/BlackDex/ 编译或用 release 版
# 2) 装到手机
adb install BlackDex.apk
# 3) 打开 app，选目标应用，点"脱壳"
# 4) 输出的 dex 在 /sdcard/BlackDex/<包名>/
adb pull /sdcard/BlackDex/
```

### 4.5 脱完壳之后

**必须验证**，否则后面全白做：

```bash
python skills/05-路由与验证/re-verify/re-check.py apk 脱壳后.apk
```

脱出来的 dex 要：
1. 能被 `dexdump` 解析
2. 类数量明显多于壳 dex
3. 能找到真实业务类（如 `com.target.MainActivity`）

---

## 5. 改包重签

### 5.1 apktool 流程

```bash
# 1) 拆
apktool d target.apk -o out/

# 2) 改（改 smali 或资源）
#    例：让校验函数永远返回 true
#    找到 out/smali/com/target/Check.smali 里的 check() 方法
#    把返回值改成 const/4 v0, 0x1 / return v0

# 3) 回包
apktool b out/ -o patched.apk

# 4) 重签（关键，不签装不上）
python tools/sign/uber-apk-signer/uber-apk-signer.jar --apks patched.apk
```

### 5.2 只改 smali 的快速法（不动资源）

```bash
# 用 baksmali/smali 只反编译 dex
java -jar tools/dex/smali/baksmali.jar d classes.dex -o smali_out/
# 改完
java -jar tools/dex/smali/smali.jar a smali_out/ -o classes.dex
# 塞回 apk（要重新对齐）
zip -j target.apk classes.dex
zipalign -f 4 target.apk aligned.apk
apksigner sign --ks my.keystore aligned.apk
```

### 5.3 签名注意事项

| 问题 | 原因 | 解决 |
| --- | --- | --- |
| INSTALL_PARSE_FAILED_NO_CERTIFICATES | 没签名 | uber-apk-signer 重签 |
| INSTALL_FAILED_UPDATE_INCOMPATIBLE | 签名不同 | 先卸载原应用 |
| INSTALL_FAILED_INVALID_APK | 未对齐 | `zipalign -f 4` |
| 装上了但闪退 | 签名校验失败 | 找校验函数 patch |
| Android 11+ 装不上 | v2 签名必需 | 用 apksigner 签 v2 |

---

## 6. 算法还原

### 6.1 三步定位

```
1) 抓包 → 找出带 sign 的请求
2) Hook 加密函数 → 抓调用栈
3) 反编译对应 smali → 还原逻辑
```

### 6.2 Hook 常见加密点

```javascript
Java.perform(function () {
    // MessageDigest（MD5/SHA）
    var MD = Java.use('java.security.MessageDigest');
    MD.digest.overload('[B').implementation = function (b) {
        var r = this.digest(b);
        console.log('[MD]', this.getAlgorithm(),
                    'in:', bytesToHex(b), 'out:', bytesToHex(r));
        return r;
    };

    // HmacSHA256
    var Mac = Java.use('javax.crypto.Mac');
    Mac.doFinal.overload('[B').implementation = function (b) {
        var r = this.doFinal(b);
        console.log('[Mac]', this.getAlgorithm(),
                    'in:', bytesToHex(b), 'out:', bytesToHex(r));
        return r;
    };

    // AES
    var Cipher = Java.use('javax.crypto.Cipher');
    Cipher.doFinal.overload('[B').implementation = function (b) {
        var r = this.doFinal(b);
        console.log('[Cipher]', this.getAlgorithm(),
                    'in:', bytesToHex(b), 'out:', bytesToHex(r));
        return r;
    };

    // 万能：hook 所有可能的 sign 方法（按名字猜）
    var classes = Java.enumerateLoadedClassesSync();
    classes.forEach(function (cn) {
        if (/sign|encrypt|digest|hash|token/i.test(cn)) {
            try {
                var C = Java.use(cn);
                Object.getOwnPropertyNames(C).forEach(function (m) {
                    if (/sign|encrypt|digest/i.test(m)) {
                        console.log('[候选]', cn + '.' + m);
                    }
                });
            } catch (e) {}
        }
    });

    function bytesToHex(b) {
        if (!b) return 'null';
        var s = '';
        for (var i = 0; i < Math.min(b.length, 64); i++) {
            s += ('0' + (b[i] & 0xff).toString(16)).slice(-2);
        }
        return s + (b.length > 64 ? '...' : '');
    }
});
```

### 6.3 还原成可跑的代码

```python
# 把 smali 的算法翻译成 Python，然后逐字节对拍
import hashlib, hmac

def sign(params: dict, secret: str) -> str:
    # 按原逻辑：参数按 key 排序 → 拼成 k=v&k=v → 追加 secret → md5
    s = '&'.join(f'{k}={v}' for k, v in sorted(params.items())) + secret
    return hashlib.md5(s.encode()).hexdigest()

# 对拍
assert sign({'a':1,'b':2}, 'xxx') == '<从 app 里抓到的值>'
```

---

## 7. 工具速查表

| 需求 | 工具 | 路径 |
| --- | --- | --- |
| 看结构 | apk-info.py | `tools/apk-info.py` |
| Java 反编译 | jadx | `tools/dex/jadx/` |
| smali 反编译 | apktool | `tools/apk/Apktool/` |
| smali 汇编 | smali/baksmali | `tools/dex/smali/` |
| 批量分析 | androguard | `tools/static/androguard/` |
| 行为评分 | quark-engine | `tools/static/quark-engine/` |
| 全流程 | MobSF | `tools/allinone/Mobile-Security-Framework-MobSF/` |
| 动态 Hook | frida | `tools/dynamic/frida/` |
| 一键探索 | objection | `tools/dynamic/objection/` |
| 脱壳（免root） | BlackDex | `tools/unpack/BlackDex/` |
| 脱壳（Frida） | FRIDA-DEXDump | `tools/unpack/FRIDA-DEXDump/` |
| 脱壳机 | youpk | `tools/unpack/youpk/` |
| 抓包 | mitmproxy | `tools/network/mitmproxy/` |
| 绕 Pinning | JustTrustMe | `tools/network/JustTrustMe/` |
| 重签名 | uber-apk-signer | `tools/sign/uber-apk-signer/` |
| 反混淆字符串 | flare-floss | `tools/static/flare-floss/` |
| 能力识别 | capa | `tools/static/capa/` |
| 文件类型 | Detect-It-Easy | `tools/helper/Detect-It-Easy/` |
| 十六进制 | ImHex | `tools/helper/ImHex/` |

---

## 8. 标准工作流（照抄）

```bash
# === 1. 环境 ===
python tools/apk-env-check.py

# === 2. 侦察 ===
python tools/apk-info.py target.apk | tee evidence/01-info.txt

# === 3. 反编译 ===
python tools/dex/jadx/bin/jadx -d decompiled/ target.apk

# === 4. 找关键点 ===
grep -rn "sign\|encrypt\|token" decompiled/sources/ | head -30

# === 5. 动态验证 ===
frida -U -f com.target.app -l hook.js

# === 6. 有壳先脱 ===
frida-dexdump -U -f com.target.app

# === 7. 改包（如需）===
apktool d target.apk -o out/
# 改 smali
apktool b out/ -o patched.apk
java -jar tools/sign/uber-apk-signer/uber-apk-signer.jar --apks patched.apk

# === 8. 验收 ===
python skills/05-路由与验证/re-verify/re-check.py apk patched.apk

# === 9. 归档 ===
# 见 re-evidence
```

---

## 9. 常见陷阱

| 陷阱 | 真相 |
| --- | --- |
| jadx 反编译出空代码 | 有壳，先脱 |
| 改了代码但行为没变 | 可能有第二层校验 / native 层 |
| Hook 挂上没反应 | 类名/方法名被混淆了，用 `enumerateLoadedClassesSync` 找 |
| Frida 一 attach 就退 | 反调试，用 HLuda 或 hook 检测函数 |
| 重签后闪退 | 应用自校验，找 `getPackageInfo` 的 signature 对比 |
| smali 改了编译不过 | 寄存器数不对，检查 `.registers` |
| 脱出的 dex 无法解析 | 只 dump 了第一段，需要 fix_dex |

---

## 10. 子技能索引

| 技能 | 什么时候用 |
| --- | --- |
| `re-dispatch` | 不确定是什么保护 |
| `re-verify` | 改完要验收 |
| `re-failure-cases` | 卡住了 |
| `re-evidence` | 要归档交付 |
| `re-js-wasm` | 里面有 H5/WASM |
| `yingan-tuoxiu` | 影安/影魄壳 |
| `xigong-auto-reverse` | 要下沉到 native |
| `elf-local-auth-patcher` | native 层授权校验 |

