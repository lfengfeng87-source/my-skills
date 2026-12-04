---
name: re-ghidra-headless
description: Ghidra 无头分析
---
# Ghidra 无头分析

## 导入与自动分析

```bash
analyzeHeadless.bat C:\ghidra_proj TARGET_PROJ \
  -import TARGET.exe -overwrite \
  -postScript ExportDecomp.java -scriptPath C:\ghidra_scripts \
  -deleteProject
```

## 常用脚本（ghidra_scripts 仓库）

| 脚本 | 用途 |
|---|---|
| `ExportDecomp.java` | 导出全部函数伪代码到 `decomp/` |
| `FindCalls.java` | 列出对指定 API 的调用点 |
| `XrefsTo.java` | 交叉引用，定位校验函数调用链 |

## 工作流

1. `Search > Program Text` 搜 `license`、`expire`、`trial`。
2. 找到字符串后 `Ctrl+Shift+F` 查引用，落到比较函数。
3. 反编译器里看 `if` 条件，右键 `Patch Instruction` 直接改成永远成立。
4. `File > Export Program` 选 `Original File` 写回，偏移不变。

## 批量导出伪代码（Python）

```python
from ghidra.app.decompiler import DecompInterface
ifc = DecompInterface(); ifc.openProgram(currentProgram)
for f in currentProgram.getFunctionManager().getFunctions(True):
    res = ifc.decompileFunction(f, 60, None)
    print("//", f.getName(), "\n", res.getDecompiledFunction().getC())
```

