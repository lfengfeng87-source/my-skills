---
name: re-apk
description: APK 逆向
---
# APK 逆向

## 反编译

```bash
apktool d TARGET.apk -o out
jadx -d jadx_out TARGET.apk
```

## 关键点

1. `AndroidManifest.xml`：`android:debuggable`、导出组件、`usesCleartextTraffic`。
2. `jadx` 搜 `license`、`vip`、`isPro`、`sign`、`token`。
3. 校验常落在 `LoginActivity`、`PayManager`、`native` 方法。

## Smali 补丁

```smali
# 原： iget-boolean v0, p0, Lx/y;->isVip:Z
# 改： const/4 v0, 0x1
```

```bash
apktool b out -o patched.apk
apksigner sign --ks debug.keystore patched.apk
```

## 加固与脱壳

- 查 `lib/*/libjiagu.so`、`libDexHelper.so` → 360/梆梆/腾讯壳
- Frida spawn 后 `Java.perform` 枚举 `DexFile`，`dump` 到 `/data/local/tmp`
- 或 `frida-dexdump -U -f com.target.app`

## Native 层

```bash
ghidra → lib/arm64-v8a/libtarget.so
```
符号剥离时用 `frida-trace -U -f com.app -i "Java_*"` 先抓 JNI 入口。

