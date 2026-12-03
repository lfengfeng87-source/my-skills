---
name: apk-patch
description: APK 改包、重签名、回编译与安装验证。apktool 拆包回包、smali 修改（绕过校验/去广告/改逻辑）、资源替换、dex 直接修补、zipalign 对齐、uber-apk-signer 重签、多签名方案、安装失败排查。适用于需要修改 APK 行为的场景。
---
# apk-patch · 改包重签全流程

---

## 1. 决策：改哪里

```
要改什么
│
├─ 只改 smali 逻辑        → §3 smali 直接改（最快）
├─ 改 smali + 资源        → §2 apktool 全流程
├─ 只改资源（图/字符串）  → §4 直接替换 zip 内文件
├─ 只改 dex（不动资源）   → §5 baksmali/smali
└─ 只改 manifest          → §2 apktool（必须）
```

**经验：能少动就少动，改动越少成功率越高。**

---

## 2. apktool 全流程

### 2.1 拆包

```bash
java -jar tools/bin/apktool/apktool_2.11.1.jar d target.apk -o apk_out/

# 常用参数
-f              强制覆盖
-s              不反编译 dex（只改资源时用，快很多）
-r              不反编译资源（只改 smali 时用）
--frame-path    指定 framework 缓存目录
```

**输出结构：**

```
apk_out/
├── AndroidManifest.xml      二进制已解成明文
├── apktool.yml              元数据（版本、sdk 等）
├── res/                     资源
├── smali/                   classes.dex
├── smali_classes2/          classes2.dex
├── assets/
├── lib/
└── original/                原始 META-INF 和 manifest
```

### 2.2 修改

见 §3、§4。

### 2.3 回包

```bash
java -jar tools/bin/apktool/apktool_2.11.1.jar b apk_out/ -o patched.apk

# 报错 "resource not found" 时：
java -jar tools/bin/apktool/apktool_2.11.1.jar b apk_out/ -o patched.apk --use-aapt2
```

### 2.4 对齐 + 签名

```bash
# 对齐（4 字节）
zipalign -f 4 patched.apk aligned.apk

# 签名（uber-apk-signer 一步搞定，自动选 v1/v2/v3）
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar -a aligned.apk

# 输出 aligned-aligned-signed.apk
```

**或用 apksigner（更精细）：**

```bash
# 生成密钥（只要一次）
keytool -genkeypair -v \
  -keystore my.keystore -alias nachoneko \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass 123456 -keypass 123456 \
  -dname "CN=nachoneko, OU=dev, O=dev, L=city, S=state, C=CN"

# 签 v1+v2+v3
apksigner sign --ks my.keystore --ks-pass pass:123456 \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --out signed.apk aligned.apk

# 验证
apksigner verify --verbose --print-certs signed.apk
```

---

## 3. smali 修改（最常用）

### 3.1 smali 基础语法速查

```smali
# 寄存器
.registers 5          # 总共 5 个寄存器（v0-v4）
.locals 3             # 局部 3 个（v0-v2），参数用 p0-pN

# 方法定义
.method public check()Z          # ()Z = 无参返回 boolean
    .registers 2
    const/4 v0, 0x0              # v0 = 0 (false)
    return v0
.end method

# 常见类型签名
Z = boolean    B = byte      S = short     I = int
J = long       F = float     D = double    V = void
Ljava/lang/String;            = String
[I                            = int[]
```

### 3.2 让校验函数永远返回 true

**原代码：**

```smali
.method public isVip()Z
    .registers 2
    # ... 一堆判断
    return v0
.end method
```

**改法 A：直接返回常量**

```smali
.method public isVip()Z
    .registers 2
    const/4 v0, 0x1        # v0 = 1 (true)
    return v0
.end method
```

**改法 B：返回 int 1**

```smali
.method public getVipLevel()I
    .registers 2
    const/4 v0, 0x1
    return v0
.end method
```

**改法 C：返回 String**

```smali
.method public getToken()Ljava/lang/String;
    .registers 1
    const-string v0, "nachoneko"
    return-object v0
.end method
```

### 3.3 删除一段逻辑（绕过检查）

**原代码：**

```smali
    invoke-static {v1}, Lcom/target/Security;->checkRoot(Landroid/content/Context;)Z
    move-result v2

    if-eqz v2, :cond_0

    invoke-static {}, Lcom/target/App;->exit()V
    :cond_0
```

**改成跳过：**

```smali
    # 整段删掉，或改成永远不跳
    goto :cond_0
    :cond_0
```

### 3.4 改 if 条件（反转判断）

```smali
# 原：如果 v2 == 0 就跳走（即 false 时跳过）
if-eqz v2, :cond_0

# 改：永远不跳（强制执行下面的代码）
# 方法 A：加 nop 后 goto
goto :cond_1

# 方法 B：换成相反条件
if-nez v2, :cond_0     # 改成"如果不为0就跳"
```

### 3.5 常见修改目标

| 目标 | 找什么 | 怎么改 |
| --- | --- | --- |
| 去掉 VIP 限制 | `isVip` `isPremium` `isPro` `checkVip` | 返回 true |
| 去广告 | `showAd` `loadAd` `AdView` | 方法体清空或返回 void |
| 去启动页 | `SplashActivity` | manifest 里换 launcher |
| 绕过登录 | `isLogin` `checkLogin` `isAuth` | 返回 true |
| 改试用期 | 查找 `trial` `expire` `days` | 改常量 |
| 去升级提示 | `checkUpdate` `VersionCheck` | 返回 void |
| 去签名校验 | `signatures` `getPackageInfo` `checkSign` | 返回 true |

### 3.6 改完检查语法

```bash
# 用 smali 汇编器验证（能编过说明语法对）
java -jar tools/bin/smali/smali.jar a apk_out/smali/ -o /tmp/test.dex
```

---

## 4. 资源修改

### 4.1 字符串

```bash
# 明文在 res/values/strings.xml
grep -n "要改的文字" apk_out/res/values/strings.xml
# 直接改 XML
```

**注意：** 有些 app 从 `res/values/strings.xml` 之外的地方读（如 assets 里的 json），要全局搜。

### 4.2 图片

```bash
# 直接覆盖同名文件（保持格式和尺寸）
cp new_icon.png apk_out/res/mipmap-xxxhdpi/ic_launcher.png

# 查找所有图标
find apk_out/res -name 'ic_launcher*'
```

### 4.3 应用名

```xml
<!-- AndroidManifest.xml -->
<application android:label="新名字" ...>
```

或改 `res/values/strings.xml` 里的 `app_name`。

### 4.4 包名（极不推荐）

改包名会破坏很多东西（签名、推送、支付回调）。如果一定要：

```bash
# apktool 有参数，但不完美
java -jar apktool.jar d target.apk -o out/ -p newpkg
# 还要手动改 manifest 里的 package 和所有 R 引用
```

---

## 5. dex 直接修补（不动资源时最快）

```bash
# 1. 解出 dex
unzip target.apk classes*.dex -d dexwork/

# 2. 反汇编
java -jar tools/bin/smali/baksmali.jar d dexwork/classes.dex -o smali_out/

# 3. 改 smali
# ...

# 4. 汇编回去
java -jar tools/bin/smali/smali.jar a smali_out/ -o dexwork/classes.dex

# 5. 重新塞进 apk（保持不压缩，dex 必须 STORED）
cd dexwork
zip -0 ../target.apk classes.dex

# 6. 对齐 + 签名
cd ..
zipalign -f 4 target.apk aligned.apk
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar -a aligned.apk
```

**关键：** dex 在 zip 里必须是**不压缩**存储的（`zip -0`），否则某些设备加载失败。

---

## 6. 签名详解

### 6.1 三种签名方案

| 方案 | 引入版本 | 作用 | 必需性 |
| --- | --- | --- | --- |
| v1 (JAR) | 全部 | 老方案，覆盖 META-INF | Android 11+ 可省 |
| v2 (APK Signing Block) | Android 7 | 整包校验，更快 | **7+ 必需** |
| v3 (key rotation) | Android 9 | 支持换密钥 | 可选 |
| v4 | Android 11 | 增量安装 | 可选 |

**结论：至少 v1 + v2，推荐 v1+v2+v3。**

### 6.2 uber-apk-signer（最省事）

```bash
# 自动检测并签 v1/v2/v3
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar -a patched.apk

# 指定密钥
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar \
  -a patched.apk --ks my.keystore --ksAlias nachoneko \
  --ksPass 123456 --ksKeyPass 123456

# 批量
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar -a ./output/*.apk

# 只验证不签
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar --verify -a patched.apk
```

### 6.3 保留原签名（如果只是自己测试）

```bash
# apktool 回包时会保留原签名文件，但已失效
# 如果只是想装到自己的设备，可以先卸载原版再装新版（签名不同也能装）
adb uninstall com.target.app
adb install patched.apk
```

**注意：** 装到自己设备是一回事，如果目标 app 有服务端校验签名，改签会被服务器拒绝。

---

## 7. 安装失败排查表

| 错误 | 原因 | 修法 |
| --- | --- | --- |
| `INSTALL_PARSE_FAILED_NO_CERTIFICATES` | 没签名或签名文件损坏 | 重签 |
| `INSTALL_PARSE_FAILED_UNEXPECTED_EXCEPTION` | zip 结构坏 | 检查是否手工改过 zip |
| `INSTALL_FAILED_INVALID_APK` | 未对齐 / dex 被压缩 | `zipalign -f 4`，dex 用 `zip -0` |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | 签名与原版不同 | `adb uninstall` 原版 |
| `INSTALL_FAILED_VERSION_DOWNGRADE` | 版本号更低 | 改 manifest 的 `versionCode` |
| `INSTALL_FAILED_OLDER_SDK` | minSdk 太高 | 改 `minSdkVersion` |
| `INSTALL_FAILED_INSUFFICIENT_STORAGE` | 空间不够 | 清理 |
| `INSTALL_FAILED_DEXOPT` | dex 校验失败 | 重新汇编 dex |
| `INSTALL_PARSE_FAILED_MANIFEST_MALFORMED` | manifest 语法错 | 检查 XML |
| 装上了但闪退 | 自校验 / 缺依赖 | 见 §8 |

---

## 8. 装上了但闪退

### 8.1 抓崩溃日志

```bash
adb logcat -c
adb shell am start -n com.target.app/.MainActivity
adb logcat | grep -E "AndroidRuntime|FATAL|at com.target"
```

### 8.2 常见原因

| 日志特征 | 原因 | 对策 |
| --- | --- | --- |
| `Signature mismatch` | 自校验 | hook 或 patch `getPackageInfo` |
| `ClassNotFoundException: com.target.X` | 多 dex 没处理全 | 检查所有 classes*.dex |
| `UnsatisfiedLinkError` | so 缺失或架构不匹配 | 检查 `lib/` 目录 |
| `VerifyError` | smali 改错了 | 检查寄存器数、返回类型 |
| `NullPointerException` 在启动处 | 依赖注入失败 | 可能是加固残留 |
| `SecurityException` | 权限缺失 | 检查 manifest |

### 8.3 定位自校验

```bash
# 搜签名校验相关
grep -rn "getPackageInfo\|signatures\|GET_SIGNATURES\|checkSign" apk_out/smali*/
```

**典型自校验代码：**

```smali
# 拿到自己的签名
invoke-virtual {p0}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;
move-result-object v0
invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
move-result-object v1
const/16 v2, 0x40              # GET_SIGNATURES
invoke-virtual {v0, v1, v2}, Landroid/content/pm/PackageManager;->getPackageInfo(Ljava/lang/String;I)Landroid/content/pm/PackageInfo;
move-result-object v0

# 对比签名
iget-object v0, v0, Landroid/content/pm/PackageInfo;->signatures:[Landroid/content/pm/Signature;
const/4 v1, 0x0
aget-object v0, v0, v1
invoke-virtual {v0}, Landroid/content/pm/Signature;->toCharsString()Ljava/lang/String;
move-result-object v0

# 后面会与硬编码的进行比较
```

**patch 方式：** 找到那个比较的方法，让它永远返回 true。

---

## 9. 完整性检查项（交付前）

```bash
# 1. zip 完整
unzip -t patched.apk

# 2. 有签名
unzip -l patched.apk | grep META-INF

# 3. 对齐
zipalign -c -v 4 patched.apk

# 4. 签名验证
apksigner verify --verbose patched.apk

# 5. dex 能解析
unzip -p patched.apk classes.dex > /tmp/t.dex
dexdump -f /tmp/t.dex | head -5

# 6. manifest 能读
aapt dump badging patched.apk | head -5

# 7. 真机装
adb install -r patched.apk
```

**这七项全过才算改包成功。**

---

## 10. 实战脚本：一键改包

```bash
#!/bin/bash
# repack.sh <源apk> <输出名>
set -e
SRC="$1"
OUT="${2:-patched}"

echo "[1/6] 拆包"
java -jar tools/bin/apktool/apktool_2.11.1.jar d "$SRC" -o "./_work_$$/" -f -s

echo "[2/6] 等待修改..."
echo "     改完 _work_$$/ 里的内容后按回车"
read

echo "[3/6] 回包"
java -jar tools/bin/apktool/apktool_2.11.1.jar b "./_work_$$/" -o "${OUT}_raw.apk"

echo "[4/6] 对齐"
zipalign -f 4 "${OUT}_raw.apk" "${OUT}_aligned.apk"

echo "[5/6] 签名"
java -jar tools/bin/uber-apk-signer/uber-apk-signer-1.3.0.jar \
    -a "${OUT}_aligned.apk" --allowResign -o ./out/

echo "[6/6] 验证"
ls -lh ./out/

echo "完成，检查 ./out/ 目录"
```

---

## 11. 与本包其他技能的衔接

```
apk-unpack（有壳先脱）
    ↓
apk-patch（本技能，改包）
    ↓ 失败
apk-dynamic（动态找校验点）
    ↓ 逻辑在 native
xigong-auto-reverse / elf-local-auth-patcher
    ↓
re-verify 验收
```

