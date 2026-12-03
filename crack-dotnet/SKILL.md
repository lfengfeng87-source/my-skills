---
name: crack-dotnet
description: .NET 程序破解
---
# .NET 程序破解

## 判定

```powershell
Get-ChildItem TARGET.exe | ForEach-Object { $_.VersionInfo }
```
或看目录有无 `*.dll` + `TARGET.runtimeconfig.json`；`dnSpy` 打开能直接出 C# 即 .NET。

## 工具

| 工具 | 用途 |
|---|---|
| dnSpy / dnSpyEx | 反编译 + 直接改 IL + 保存模块 |
| ILSpy | 只读反编译，看结构 |
| de4dot | 反混淆（ConfuserEx / .NET Reactor） |

## 定位

1. 搜 `License`、`Trial`、`Expired`、`Validate`。
2. 方法体里找 `return false` / `return true` 的分支。
3. 右键 `Edit Method (C#)` 把 `return false;` 改成 `return true;`。
4. `File > Save Module` 写回（强名称程序需先 `Edit Module Runtime` 去掉强名称，或用 dnSpy 的 `Bypass` 选项）。

## 反混淆

```bash
de4dot TARGET.exe -o TARGET.clean.exe
```

## 授权签名校验

常见 `RSACryptoServiceProvider.VerifyData` 返回布尔；把调用结果强制为 `true`，
或替换公钥常量为自有密钥（需同时替换签名生成端）。

## 回滚

改前复制 `TARGET.exe.bak-YYYYMMDD-HHmm`；dnSpy 保存后立即启动验证一次。

