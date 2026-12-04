---
name: apk-dynamic
description: Android 动态分析与 Hook。Frida 环境搭建、objection 一键探索、通用 Hook 模板、SSL Pinning 绕过、root 检测绕过、网络抓包（mitmproxy/JustTrustMe）、算法参数提取。适用于需要看运行时行为、抓加密前的明文、绕校验的场景。
---
# apk-dynamic · Android 动态分析与 Hook

**静态看不到的东西，都在这里。**

---

## 1. 环境搭建（按顺序）

### 1.1 设备侧

```bash
# 1) 确认设备连接
adb devices
adb shell getprop ro.product.cpu.abi    # arm64-v8a / armeabi-v7a / x86_64

# 2) 拿 root
adb shell su -c id
# 输出 uid=0 才算

# 3) 关掉 SELinux（部分机型必需）
adb shell su -c setenforce 0
```

### 1.2 frida-server

**版本必须与本地 frida 完全一致**，这是最常见的失败原因。

```bash
# 本地版本
pip show frida | grep Version
frida --version

# 下载对应版本的 frida-server（从 GitHub releases）
# 文件名形如 frida-server-16.5.2-android-arm64.xz

# 推上去
adb push frida-server /data/local/tmp/
adb shell su -c "chmod 755 /data/local/tmp/frida-server"
adb shell su -c "/data/local/tmp/frida-server &"

# 验证
frida-ps -U
```

### 1.3 版本不匹配的报错

```
Failed to load... unable to connect
Failed to spawn: unable to connect to remote frida-server
```

→ 99% 是版本不一致。`pip install frida==16.5.2 frida-tools` 对齐。

---

## 2. objection（最快上手）

```bash
pip install objection
objection -g com.target.app explore
```

### 2.1 常用命令

```bash
# 列出所有 Activity / Service / Receiver
android hooking list activities
android hooking list services
android hooking list receivers

# 列出已加载的类
android hooking list classes
android hooking search classes target

# 监视方法（重点）
android hooking watch class_method com.target.MainActivity.sign --dump-args --dump-return
android hooking watch class com.target.Crypto

# 一键绕过
android sslpinning disable      # SSL Pinning
android root disable            # root 检测
android clipboard monitor       # 剪贴板

# 文件操作
android filesystem ls /data/data/com.target.app/
android filesystem download /data/data/com.target.app/shared_prefs/x.xml

# 内存
android memory list modules
android memory search "secret"
```

### 2.2 与 frida 的关系

objection 底层就是 frida，是它的**开箱即用命令集**。复杂场景还是要写 frida 脚本。

---

## 3. 通用 Hook 模板

### 3.1 框架起步（先验证通不通）

```javascript
// 0-check.js — 第一件事：验证 frida 能不能工作
Java.perform(function () {
    console.log('[+] Java runtime OK');
    console.log('    版本:', Java.androidVersion);

    var open = Module.findExportByName('libc.so', 'open');
    console.log('[+] libc.open =', open);
    if (!open) {
        console.log('[X] 连 libc 都拿不到，frida 没注入成功');
        return;
    }

    Interceptor.attach(open, {
        onEnter: function (args) {
            try {
                var p = args[0].readCString();
                if (p) console.log('[open]', p);
            } catch (e) {}
        }
    });
    console.log('[+] Hook 已生效');
});
```

跑：

```bash
frida -U -f com.target.app -l 0-check.js --no-pause
```

**有 `[+]` 输出才算环境 OK**，再往下进行。

### 3.2 组件生命周期

```javascript
Java.perform(function () {
    var Activity = Java.use('android.app.Activity');
    Activity.onCreate.overload('android.os.Bundle').implementation = function (b) {
        console.log('[Activity] onCreate:', this.getClass().getName());
        return this.onCreate(b);
    };

    var Application = Java.use('android.app.Application');
    Application.attachBaseContext.implementation = function (c) {
        console.log('[Application] attachBaseContext:', this.getClass().getName());
        return this.attachBaseContext(c);
    };
});
```

### 3.3 SharedPreferences / 文件

```javascript
Java.perform(function () {
    var SPImpl = Java.use('android.app.SharedPreferencesImpl');
    SPImpl.getString.implementation = function (k, d) {
        var v = this.getString(k, d);
        console.log('[SP-String]', k, '=', v);
        return v;
    };
    SPImpl.getInt.implementation = function (k, d) {
        var v = this.getInt(k, d);
        console.log('[SP-Int]', k, '=', v);
        return v;
    };
});
```

### 3.4 网络请求（OkHttp）

```javascript
Java.perform(function () {
    try {
        var Builder = Java.use('okhttp3.Request$Builder');
        Builder.build.implementation = function () {
            var req = this.build();
            console.log('\n[HTTP] ' + req.method() + ' ' + req.url().toString());

            var h = req.headers();
            for (var i = 0; i < h.size(); i++) {
                console.log('   ' + h.name(i) + ': ' + h.value(i));
            }

            var body = req.body();
            if (body) {
                try {
                    var Buf = Java.use('okio.Buffer');
                    var buf = Buf.$new();
                    body.writeTo(buf);
                    console.log('   body: ' + buf.readUtf8());
                } catch (e) {}
            }
            return req;
        };
    } catch (e) {
        console.log('[!] 没有 OkHttp:', e.message);
    }
});
```

### 3.5 HttpURLConnection

```javascript
Java.perform(function () {
    var URL = Java.use('java.net.URL');
    URL.openConnection.overload().implementation = function () {
        var c = this.openConnection();
        console.log('[URL]', this.toString());
        return c;
    };
});
```

---

## 4. 加密算法提取（最有价值）

### 4.1 全覆盖 Hook

```javascript
// crypto.js
Java.perform(function () {
    function hex(b) {
        if (!b) return 'null';
        var s = '';
        var n = Math.min(b.length, 128);
        for (var i = 0; i < n; i++) {
            s += ('0' + (b[i] & 0xff).toString(16)).slice(-2);
        }
        return s + (b.length > 128 ? '...(' + b.length + ')' : '');
    }

    // --- MessageDigest: MD5 / SHA ---
    var MD = Java.use('java.security.MessageDigest');
    MD.digest.overload('[B').implementation = function (b) {
        var r = this.digest(b);
        console.log('[DIGEST]', this.getAlgorithm());
        console.log('   in :', hex(b));
        console.log('   out:', hex(r));
        console.log('   stack:', Java.use('android.util.Log').getStackTraceString(
            Java.use('java.lang.Exception').$new()));
        return r;
    };

    // --- Mac: HMAC ---
    var Mac = Java.use('javax.crypto.Mac');
    Mac.doFinal.overload('[B').implementation = function (b) {
        var r = this.doFinal(b);
        console.log('[HMAC]', this.getAlgorithm());
        console.log('   in :', hex(b));
        console.log('   out:', hex(r));
        return r;
    };

    // --- Cipher: AES / RSA / DES ---
    var Cipher = Java.use('javax.crypto.Cipher');
    Cipher.doFinal.overload('[B').implementation = function (b) {
        var r = this.doFinal(b);
        var mode = this.getOpmode ? this.getOpmode() : '?';
        console.log('[CIPHER]', this.getAlgorithm(), 'mode=' + mode);
        console.log('   in :', hex(b));
        console.log('   out:', hex(r));
        return r;
    };

    // --- SecretKeySpec: 抓密钥 ---
    var SKS = Java.use('javax.crypto.spec.SecretKeySpec');
    SKS.$init.overload('[B', 'java.lang.String').implementation = function (k, alg) {
        console.log('[KEY] ' + alg + ' = ' + hex(k));
        return this.$init(k, alg);
    };

    // --- IvParameterSpec: 抓 IV ---
    var IVS = Java.use('javax.crypto.spec.IvParameterSpec');
    IVS.$init.overload('[B').implementation = function (iv) {
        console.log('[IV] = ' + hex(iv));
        return this.$init(iv);
    };

    // --- Base64 ---
    var B64 = Java.use('android.util.Base64');
    B64.encodeToString.overload('[B', 'int').implementation = function (b, f) {
        var r = this.encodeToString(b, f);
        console.log('[B64-enc] in:', hex(b).substring(0, 64), '→', r.substring(0, 64));
        return r;
    };

    console.log('[+] 加密 Hook 全部就位');
});
```

**拿到密钥、IV、算法、明文、密文 → 算法就还原了 80%。**

### 4.2 按名字猜 sign 方法

```javascript
Java.perform(function () {
    var KEYWORDS = /sign|encrypt|digest|hash|token|auth|verify|checksum/i;

    Java.enumerateLoadedClasses({
        onMatch: function (cn) {
            if (!KEYWORDS.test(cn)) return;
            try {
                var C = Java.use(cn);
                var ms = C.class.getDeclaredMethods();
                for (var i = 0; i < ms.length; i++) {
                    var mn = ms[i].getName();
                    if (KEYWORDS.test(mn)) {
                        console.log('[候选] ' + cn + '.' + mn);
                    }
                }
            } catch (e) {}
        },
        onComplete: function () {
            console.log('[+] 扫描完毕，用上面的类名精确 hook');
        }
    });
});
```

---

## 5. SSL Pinning 绕过

### 5.1 分层判断

```
App 的 pinning 级别
│
├─ 无 pinning           → 装 mitmproxy 用户证书就能抓
├─ 基础 pinning          → objection sslpinning disable
├─ OkHttp CertificatePinner → 单独 hook
├─ 自定义 TrustManager   → hook X509TrustManager
└─ native 层校验         → 需要改 so 或 hook 底层
```

### 5.2 分场景 Hook

```javascript
// pinning-bypass.js
Java.perform(function () {
    // === 1. 通用 TrustManager（覆盖大部分）===
    try {
        var TM = Java.use('javax.net.ssl.X509TrustManager');
        var SSLContext = Java.use('javax.net.ssl.SSLContext');
        var TrustManager = Java.registerClass({
            name: 'com.nachoneko.TrustAll',
            implements: [TM],
            methods: {
                checkClientTrusted: function (chain, authType) {},
                checkServerTrusted: function (chain, authType) {},
                getAcceptedIssuers: function () { return []; }
            }
        });
        var ctx = SSLContext.getInstance('TLS');
        ctx.init(null, [TrustManager.$new()], null);
        SSLContext.getDefault.implementation = function () { return ctx; };
        console.log('[+] TrustManager 绕过');
    } catch (e) { console.log('[-] TrustManager:', e.message); }

    // === 2. OkHttp CertificatePinner ===
    try {
        var CP = Java.use('okhttp3.CertificatePinner');
        CP.check.overload('java.lang.String', 'java.util.List').implementation = function () {
            console.log('[+] OkHttp pinner 绕过');
        };
        CP.check$okhttp.overload('java.lang.String', 'kotlin.jvm.functions.Function0')
            .implementation = function () {
            console.log('[+] OkHttp pinner (okhttp) 绕过');
        };
    } catch (e) {}

    // === 3. HostnameVerifier ===
    try {
        var HV = Java.use('javax.net.ssl.HostnameVerifier');
        var HVC = Java.registerClass({
            name: 'com.nachoneko.HV',
            implements: [HV],
            methods: { verify: function (h, s) { return true; } }
        });
        var OkHttpClient = Java.use('okhttp3.OkHttpClient');
        OkHttpClient.hostnameVerifier.implementation = function () { return HVC.$new(); };
    } catch (e) {}

    // === 4. 常见第三方 pinner ===
    var targets = [
        ['com.squareup.okhttp3.internal.tls.OkHostnameVerifier', 'verify'],
        ['org.apache.http.conn.ssl.StrictHostnameVerifier', 'verify'],
    ];
    targets.forEach(function (t) {
        try {
            var C = Java.use(t[0]);
            C[t[1]].implementation = function () { return true; };
            console.log('[+] ' + t[0]);
        } catch (e) {}
    });
});
```

### 5.3 JustTrustMe（Xposed 模块）

```bash
# 需要 LSPosed
# tools/network/JustTrustMe/ 里有源码和编译说明
# 装 APK → LSPosed 里启用 → 勾选目标应用 → 重启应用
```

### 5.4 Android 7+ 证书信任问题

从 Android 7 开始，app 默认不信任用户证书。

**方案 A：装到系统证书（需 root）**

```bash
# 1. 导出 mitmproxy 证书（DER 格式）
#    浏览器访问 mitm.it 下载 android 版
# 2. 转 PEM + 改名
openssl x509 -inform DER -in mitmproxy-ca-cert.cer -out mitm.pem
HASH=$(openssl x509 -inform PEM -subject_hash_old -in mitm.pem | head -1)
cp mitm.pem ${HASH}.0

# 3. 推到系统证书目录
adb root
adb remount
adb push ${HASH}.0 /system/etc/security/cacerts/
adb shell chmod 644 /system/etc/security/cacerts/${HASH}.0
adb reboot
```

**方案 B：改 network_security_config（要改包）**

```xml
<!-- res/xml/network_security_config.xml -->
<network-security-config>
    <base-config cleartextTrafficPermitted="true">
        <trust-anchors>
            <certificates src="system" />
            <certificates src="user" />   <!-- 加这行 -->
        </trust-anchors>
    </base-config>
</network-security-config>
```

```xml
<!-- AndroidManifest.xml 的 application 标签 -->
android:networkSecurityConfig="@xml/network_security_config"
```

**方案 C：完全不改，只在有 pinning 绕过的情况下抓**

---

## 6. root 检测绕过

```javascript
Java.perform(function () {
    // 1. File.exists 过滤
    var patterns = /su$|^\/su|magisk|superuser|busybox|xposed|frida|substrate|root/i;
    var File = Java.use('java.io.File');
    File.exists.implementation = function () {
        var p = this.getAbsolutePath();
        if (patterns.test(p)) {
            console.log('[hide] ' + p);
            return false;
        }
        return this.exists();
    };

    // 2. Runtime.exec 过滤
    var Runtime = Java.use('java.lang.Runtime');
    Runtime.exec.overload('java.lang.String').implementation = function (cmd) {
        if (patterns.test(cmd)) {
            console.log('[hide-exec] ' + cmd);
            throw Java.use('java.io.IOException').$new('not found');
        }
        return this.exec(cmd);
    };

    // 3. Build.TAGS 检查
    var Build = Java.use('android.os.Build');
    // 这个字段是静态的，hook 比较麻烦，通常用改 ROM 或 hook 系统属性
    var SystemProperties = Java.use('android.os.SystemProperties');
    SystemProperties.get.overload('java.lang.String').implementation = function (k) {
        if (k === 'ro.build.tags') return 'release-keys';
        if (k === 'ro.debuggable') return '0';
        if (k === 'ro.secure') return '1';
        return this.get(k);
    };

    // 4. PackageManager 检测
    var PM = Java.use('android.app.ApplicationPackageManager');
    PM.getPackageInfo.overload('java.lang.String', 'int').implementation = function (n, f) {
        if (/magisk|supersu|superuser|xposed|lsposed/i.test(n)) {
            console.log('[hide-pkg] ' + n);
            throw Java.use('android.content.pm.PackageManager$NameNotFoundException').$new(n);
        }
        return this.getPackageInfo(n, f);
    };
});
```

---

## 7. 抓包实操

### 7.1 mitmproxy

```bash
# 启动（可视化界面）
python tools/network/mitmproxy/mitmproxy -p 8080

# 或纯命令行记录
python tools/network/mitmproxy/mitmproxy -p 8080 --set confdir=./mitm_conf -w traffic.flow

# 回放
python tools/network/mitmproxy/mitmproxy -p 8080 -r traffic.flow
```

### 7.2 手机配置

```bash
# 1. 手机和电脑同一个 WiFi
# 2. 查电脑 IP
ipconfig   # Windows
ifconfig   # Linux/macOS

# 3. 手机 WiFi 设置 → 手动代理 → 电脑IP:8080
# 4. 手机浏览器访问 mitm.it 装证书
# 5. 验证：随便开个 https 网站，mitmproxy 里能看到
```

### 7.3 抓不到怎么办

| 现象 | 原因 | 对策 |
| --- | --- | --- |
| 完全没流量 | 没设代理 / app 用了 VPN | 检查代理；app 用 raw socket 的很少见 |
| 只有 http 没有 https | 证书没装或没信任 | 按 §5.4 处理 |
| 部分 https 失败 | pinning | 按 §5 绕过 |
| app 直接报网络错误 | 检测到代理 | hook 代理检测，或用 VPN 模式抓 |
| Flutter 应用抓不到 | Flutter 用自己的 BoringSSL | 用 `tools/network/disable-flutter-tls-verification` |
| 用了 QUIC/HTTP3 | 绕过了代理 | 在 app 里禁用 QUIC，或 iptables 屏蔽 UDP 443 |

---

## 8. native 层 Hook

```javascript
// native.js — 当逻辑在 .so 里
Java.perform(function () {
    var lib = Process.findModuleByName('libtarget.so');
    if (!lib) {
        console.log('[!] 没找到 libtarget.so');
        console.log(Process.enumerateModules().map(function (m) { return m.name; }).join('\n'));
        return;
    }
    console.log('[+] libtarget.so @ ' + lib.base);

    // 方式 A：导出函数
    var fn = Module.findExportByName('libtarget.so', 'native_sign');
    if (fn) {
        Interceptor.attach(fn, {
            onEnter: function (args) {
                console.log('[native_sign] arg0 =', args[0]);
                try { console.log('    str:', args[0].readCString()); } catch (e) {}
            },
            onLeave: function (ret) {
                console.log('    ret:', ret);
                try { console.log('    retstr:', ret.readCString()); } catch (e) {}
            }
        });
    }

    // 方式 B：内部函数（用偏移）
    var internal = lib.base.add(0x4a1c);
    Interceptor.attach(internal, {
        onEnter: function () { console.log('[internal] called'); }
    });
});
```

**找偏移：** 从 `ida-reverse` 或 `ghidra-analysis` 拿到函数地址，减去 imagebase（通常 0）。

---

## 9. 反调试对抗

### 9.1 识别

```javascript
// 看是谁在检查
Java.perform(function () {
    var Debug = Java.use('android.os.Debug');
    Debug.isDebuggerConnected.implementation = function () {
        var st = Java.use('android.util.Log').getStackTraceString(
            Java.use('java.lang.Exception').$new());
        console.log('[反调试] isDebuggerConnected 被调用:');
        console.log(st);
        return false;
    };
});
```

### 9.2 常见检查点

| 检查 | hook 方式 |
| --- | --- |
| `Debug.isDebuggerConnected()` | 直接 return false |
| `/proc/self/status` 的 `TracerPid` | hook `File.exists` 或 native open |
| `ptrace` | `Interceptor.replace` 返回 0 |
| 检测 27042 端口（frida 默认） | 改 frida-server 端口 |
| 检测 frida 线程名 `gum-js-loop` | 用魔改 frida |
| 检测 `/data/local/tmp/frida-server` | 换路径 + 改名 |
| 时间差检测（单步执行变慢） | 冻结时间 |

### 9.3 魔改 frida（彻底方案）

```bash
# tools/unpack/HLuda-server（如已有）
# 或自己改 frida 源码里的特征字符串后编译
```

---

## 10. 完整实战流程

```bash
# === 1. 环境 ===
adb devices
frida --version && adb shell su -c "/data/local/tmp/frida-server --version"

# === 2. 验证注入 ===
frida -U -f com.target.app -l 0-check.js --no-pause

# === 3. 一键探索 ===
objection -g com.target.app explore
> android hooking list activities
> android sslpinning disable
> android root disable

# === 4. 抓包 ===
python tools/network/mitmproxy/mitmproxy -p 8080

# === 5. 抓加密 ===
frida -U -f com.target.app -l crypto.js --no-pause

# === 6. 定位具体方法 ===
# 从加密日志看到调用了 XXX.encrypt()，精确 hook
frida -U -f com.target.app -l hook-specific.js

# === 7. 还原算法 ===
# 用拿到的 key/iv/算法，写成 Python 逐字节对拍
```

---

## 11. 常见错误

| 报错 | 原因 | 修法 |
| --- | --- | --- |
| `Failed to spawn: unable to connect` | frida-server 没起 / 版本不匹配 | 检查版本一致性 |
| `java.lang.ClassNotFoundException` | 类还没加载 | 用 `enumerateLoadedClasses` 或延后 hook |
| `TypeError: not a function` | 方法重载不唯一 | 用 `.overload('具体签名')` |
| `Error: expected a pointer` | 参数类型不对 | 检查 `args[n]` 是不是指针 |
| hook 上了但没触发 | 方法名被混淆 / 走的是 native 实现 | 换思路：hook 底层 API |
| app 一 hook 就崩 | 反调试 / hook 了关键方法 | 换更早的注入点，或先过反调试 |

