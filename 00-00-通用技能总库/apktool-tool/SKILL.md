---
name: apktool-tool
description: apktool 拆包回包基础流程。用于 APK 反编译获取 smali 与资源、修改后回编译重签。适用于 APK 结构改动、资源替换、manifest 修改等场景。
---
# ApkTool 工具

集成 Apktool，支持 APK 反编译与回编译操作。

## 功能

| 命令 | 说明 |
|------|------|
| 反编译 APK | `apktool d <APK文件> -o <输出目录>` |
| 回编译 APK | `apktool b <反编译目录>` |

## 前置要求

- 需要 Termux 环境中安装 apktool
- 安装命令: `pkg install apktool` 或从 https://ibotpeaches.github.io/Apktool/ 获取

## 使用方法

### 反编译 APK
1. 准备好目标 APK 文件
2. 运行: `apktool d input.apk -o output_dir/`
3. 在输出目录查看反编译后的 smali 代码和资源文件

### 回编译 APK
1. 修改完反编译目录中的内容后
2. 运行: `apktool b input_dir/`
3. 生成的 APK 在 `input_dir/dist/` 目录下

## 版本

1.0.0

