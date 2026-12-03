---
name: re-mcp-bridge
description: 逆向 MCP 桥接（Ghidra / IDA）
---
# 逆向 MCP 桥接（Ghidra / IDA）

把反编译器接到 AI 侧，省掉手工复制伪代码。

## GhidraMCP

```bash
git clone https://github.com/LaurieWired/GhidraMCP
# Ghidra: File > Install Extensions > 选择 GhidraMCP 的 zip
# 或把 plugin 放到 %GHIDRA_HOME%\Extensions\Ghidra\*
python -m pip install -r requirements.txt
python bridge_mcp_ghidra.py            # 默认 8080
```

可用能力：`list_methods`、`decompile_function`、`search_functions`、
`rename_function`、`list_imports`、`xrefs_to`。

## ida-pro-mcp

```bash
git clone https://github.com/mrexodia/ida-pro-mcp
pip install ida-pro-mcp
ida-pro-mcp --install                 # 写入 IDA 插件目录
# IDA 内: Edit > Plugins > MCP 启动
```

可用能力：`get_function`、`decompile`、`xrefs`、`rename`、`list_strings`。

## 用法约定

1. 先在 GUI 里完成加载与自动分析，再开 MCP。
2. 只让 AI 做「定位 + 读伪代码 + 生成补丁建议」，写回仍走 Ghidra/IDA 原生导出。
3. 批量导出前先 `list_functions` 过滤，避免一次拉全量。

