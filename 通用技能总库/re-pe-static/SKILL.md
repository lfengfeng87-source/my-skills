---
name: re-pe-static
description: PE 静态分析
---
# PE 静态分析

目标：拿到 exe/dll 后 10 分钟内给出「保护方式 → 关键函数 → 补丁点」。

## 1. 指纹

```powershell
Get-FileHash .\TARGET.exe -Algorithm SHA256
(Get-Item .\TARGET.exe).VersionInfo | Format-List *
```

```bash
file TARGET.exe
rabin2 -I TARGET.exe        # arch / bits / canary / nx / pic
pestudio TARGET.exe         # 区段、熵、导入表
```

- 区段熵 > 7.2 且 `.text` 很小 → 先按壳处理（UPX/VMProtect/Themida）
- 导入表只有 `LoadLibrary/GetProcAddress` → 动态解析，重点看字符串

## 2. 字符串与导入

```bash
strings -n 6 -el TARGET.exe | findstr /i "license serial expire trial"
capa TARGET.exe -r capa-rules --json > capa.json
```

关注：`RegOpenKey`、`GetVolumeInformation`、`Crypt*`、`CreateFile` 附近的比较。

## 3. 定位校验点

1. x64dbg 载入，`Ctrl+G` 到 `GetWindowTextW` / `MessageBoxW`，回栈找调用者。
2. 在输入读取后下硬件断点（`hr <addr>, 1`），单步到比较指令。
3. 比较形态：`cmp eax, ebx` / `test al, al` + `jz/jnz`，记下 RVA 与原始字节。
4. 判定分支改写：`jz` → `jmp`（0F 84 → E9 + 4 字节相对偏移），或把 `test al,al` 后的条件跳转改成 `nop`。

## 4. 输出格式

```
模块基址:     0x140000000
校验函数 RVA: 0x00012A40  (sub_140012A40)
比较指令:     0x00012B07  cmp dword ptr [rbp-0x18], 0
分支:         0x00012B0B  0F 84 9C 00 00 00 (je)
补丁:         0x00012B0B  90 90 90 90 90 90
回滚:         原字节写回即可
```

补丁前先复制副本：`copy TARGET.exe TARGET.exe.bak-YYYYMMDD-HHmm`。

