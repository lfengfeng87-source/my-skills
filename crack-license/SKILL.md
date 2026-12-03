---
name: crack-license
description: 许可证校验定位与本地验证
---
# 许可证校验定位与本地验证

目标：定位授权判定分支，给出偏移、原字节、替换字节与回滚方式。

## 1. 判定授权形态

| 特征 | 形态 |
|---|---|
| `HKEY_LOCAL_MACHINE\SOFTWARE\...\License` | 注册表存储 |
| `license.dat` / `*.lic` + RSA 公钥常量 | 签名许可证 |
| 机器码 = `CPUID`/卷序列号/MAC 拼接 | 本地绑定 |
| 联网 `POST /activate` | 在线激活（先看响应结构） |

## 2. 定位

```bash
strings -el TARGET.exe | findstr /i "license serial trial expire activate"
capa TARGET.exe -r capa-rules | findstr /i "license"
```

x64dbg：

```
bp MessageBoxW              // 错误弹窗 → 回栈找分支
bp RegQueryValueExW         // 注册表读取 → 看返回值判断
hr 0x140012B07, 1           // 已知比较点
```

判定形态：`test al, al` / `cmp eax, 0` + 条件跳转；记录 RVA 与原始字节。

## 3. 补丁

```
原始: 0F 84 9C 00 00 00   je  skip
改后: 90 90 90 90 90 90   nop ×6
或:   E9 9B 00 00 00 90   jmp skip
```

写回前复制 `TARGET.exe.bak-YYYYMMDD-HHmm`；改后跑官方卸载/反安装流程验证无副作用。

## 4. 预期输出

```
模块基址 0x140000000
判定函数 RVA 0x12A40
比较点 0x12B07  cmp dword [rbp-0x18], 0
分支   0x12B0B  0F 84 9C 00 00 00
补丁   0x12B0B  90 90 90 90 90 90
回滚   原 6 字节写回
```

## 5. 机器码绑定

`CPUID`（`0F A2`）→ 返回值参与哈希；`GetVolumeInformationW` → 卷序列号；
`WMI Win32_BaseBoard` → 主板序列号。改绑定点不如改哈希输入，前者一处即可通吃。

