---
name: re-frida
description: Frida 动态插桩
---
# Frida 动态插桩

## 安装

```bash
python -m pip install frida-tools
frida-ps -U            # 列进程
```

## Native hook 模板

```javascript
const base = Module.findBaseAddress("TARGET.exe");
const fn = base.add(0x12A40);
Interceptor.attach(fn, {
  onEnter(args) { console.log("enter", args[0].toInt32()); },
  onLeave(ret) { console.log("ret", ret.toInt32()); ret.replace(ptr(1)); }
});
```

## Java hook（Android）

```javascript
Java.perform(() => {
  const C = Java.use("com.target.License");
  C.check.implementation = function (s) { console.log("arg", s); return true; };
});
```

## 启动与脚本

```bash
frida -U -f com.target.app -l hook.js --no-pause
frida -p PID -l hook.js
```

## 证书校验绕行

```javascript
Java.perform(() => {
  const X509 = Java.use("javax.net.ssl.X509TrustManager");
  const TM = Java.registerClass({ name: "Tm", implements: [X509], methods: {
    checkClientTrusted() {}, checkServerTrusted() {}, getAcceptedIssuers() { return []; }
  }});
});
```

