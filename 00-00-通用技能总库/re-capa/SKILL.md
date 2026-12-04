---
name: re-capa
description: capa 能力识别
---
# capa 能力识别

## 安装

```bash
python -m pip install flare-capa
capa --version
```

## 用法

```bash
capa TARGET.exe                      # 默认规则
capa TARGET.exe -r capa-rules -j     # 指定规则库，输出 JSON
capa TARGET.exe -v TARGET.sig        # 带函数名
capa -d TARGET.exe                   # 细节模式
```

## 解读

| 规则类别 | 含义 |
|---|---|
| `anti-analysis/*` | 反调试、反虚拟机、加壳 |
| `collection/*` | 键盘记录、截屏、剪贴板 |
| `communication/*` | HTTP/DNS/自定义 C2 |
| `persistence/*` | 注册表、计划任务、服务 |
| `execution/*` | shellcode、注入、反射加载 |

## 与本机工作流配合

1. `capa` 出候选能力 → 取 `address` 字段回 Ghidra/x64dbg 定位。
2. 规则命中函数名可直接作为断点候选。
3. 规则库按 ATT&CK 映射，报告里引用 technique id。

