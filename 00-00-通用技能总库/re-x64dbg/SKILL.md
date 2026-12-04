---
name: re-x64dbg
description: x64dbg 脚本化调试
---
# x64dbg 脚本化调试

## 断点

```
bp GetWindowTextW
bp MessageBoxW
hr 0x140012B07, 1        // 硬件执行断点
bpcond 0x140012B07, "eax==0"
```

## 内存与补丁

```
db 0x140012B07            // 看原始字节
pat 0x140012B07, 909090909090
// 写回文件：右键补丁 → Patch file
```

## 自动化脚本（.x64dbg 命令文件）

```
log "start"
bp 0x140012B07
run
wait
log "hit"
pat 0x140012B07, 909090909090
run
```

启动：`x64dbg.exe -a "script.x64dbg" TARGET.exe`

## 反调试绕行

- `IsDebuggerPresent` → 返回 0：`ret 0`
- `NtQueryInformationProcess` → 改 `ProcessDebugPort` 判断分支
- 时钟检测 → 在 `QueryPerformanceCounter` 返回值上做线性化
- TLS 回调 → 在 `EP` 之前下断，跳过 `DllMain` 里的检测

## 转储

```
dump 0x140000000, 0x200000, "dump.bin"
```
配合 Scylla 修复 IAT：`Scylla.exe` → `IAT Autosearch` → `Get Imports` → `Dump`。

