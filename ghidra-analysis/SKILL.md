---
name: ghidra-analysis
description: 逆向分析专家。当用户需要分析二进制/APK/SO/ELF文件，或提到静态分析/反编译/逆向时激活。通过proot环境中的Ghidra 12.1提供专业逆向分析能力。
---
# Ghidra 逆向分析 Skill

## 触发条件

用户提到以下内容时激活本 Skill：
- "分析XX文件"、"逆向"、"反编译"、"静态分析"
- 提到 ELF/SO/DEX/APK/二进制/固件/mount/inotify/提权等逆向相关关键词
- 询问文件/二进制/程序的功能、逻辑、行为

## 环境路径

Ghidra 安装目录:  /opt/ghidra_12.1.2_PUBLIC
分析脚本:        /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py
Java:            /usr/lib/jvm/java-21-openjdk-arm64

## 操作流程

### 1. 激活工具

调用 use_package("super_admin")

### 2. 执行分析

在 terminal 中执行以下命令：

**基本信息：**
```bash
export JAVA_HOME=/usr/lib/jvm/java-21-openjdk-arm64
python3 /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py <文件路径> info
```

**函数列表：**
```bash
python3 /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py <文件路径> functions [--filter 关键词]
```

**反编译（指定函数或自动选核心函数）：**
```bash
python3 /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py <文件路径> decompile [--func 函数名]
```

**搜索字符串：**
```bash
python3 /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py <文件路径> strings [--min_len 4]
```

**深度分析（入口+可疑API+核心函数反编译）：**
```bash
python3 /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py <文件路径> deep
```

**交叉引用：**
```bash
python3 /opt/ghidra_12.1.2_PUBLIC/analyzers/ghidra_analyzer.py <文件路径> xrefs --func 函数名
```

### 3. 超时设置

Ghidra 首次启动加载较慢（约 30-60 秒），terminal 命令的 timeout 建议设置 180000ms~300000ms。

## 分析能力

- 文件识别：ELF / DEX / APK / PE / 固件
- 架构分析：ARM64 / ARM / x86 / x64
- 函数枚举：列出所有函数及地址、大小
- 反编译：汇编转可读 C 伪代码
- 字符串提取：二进制中硬编码字符串
- 交叉引用：追踪函数调用关系
- 可疑API检测：mount/fork/popen/inotify/execve 等敏感调用
- 入口分析：从 entry 追踪主调用链

## 局限

- 不支持 GUI 交互式调试
- 不支持动态分析/运行时行为监控
- 超大函数（>5000条指令）可能超时
- 首次分析一个文件约需 1-3 分钟

## 输出格式

1. 文件基础信息（格式/架构/函数数）
2. 可疑API/行为标记
3. 核心函数反编译结果
4. 行为推断
5. 进一步分析建议
