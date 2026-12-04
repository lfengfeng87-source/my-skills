---
name: ui-design-system-2.1.1 - UI设计系统
description: UI设计系统，用于管理设计令牌和组件，支持多种框架的代码生成
---
# ui-design-system-2.1.1 技能

技能描述：UI设计系统，用于管理设计令牌和组件，支持多种框架的代码生成。

## 功能
- ✅ **设计令牌管理**：管理颜色、字体、间距等设计令牌
- ✅ **组件代码生成**：生成React、Vue等框架的组件代码
- ✅ **CSS变量生成**：生成CSS变量文件
- ✅ **TypeScript类型**：生成TypeScript类型定义
- ✅ **设计系统导出**：导出完整的设计系统文件
- ✅ **Trae CN优化**：专为Trae CN环境设计
- ✅ **用户友好**：清晰的输出格式和状态提示

## 技术架构

```
ui-design-system-2.1.1/
├── ui-design-system.js  # 核心功能脚本
└── SKILL.md            # 技能文档
```

## 使用方法

### 基础用法
```bash
# 查看帮助
ui-design-system --help

# 查看版本
ui-design-system --version

# 显示设计令牌
ui-design-system --tokens
```

### 高级用法
```bash
# 显示组件列表
ui-design-system --components

# 生成设计系统文件
ui-design-system --generate ./src/design-system

# 生成组件代码
ui-design-system --component button react
ui-design-system --component input vue
```

## 示例输出

### 显示设计令牌
```
🚀 Trae CN ui-design-system-2.1.1 技能
📅 当前时间: 2026/3/11 19:30:00

🎨 设计令牌

📦 颜色:
   primary: #007AFF
   secondary: #5856D6
   success: #34C759
   warning: #FF9500
   danger: #FF3B30
   info: #5AC8FA

📝 字体大小:
   xs: 12px
   sm: 14px
   md: 16px
   lg: 18px
   xl: 20px
   2xl: 24px
   3xl: 30px

⚖️  字体粗细:
   normal: 400
   medium: 500
   semibold: 600
   bold: 700

📏 间距:
   xs: 4px
   sm: 8px
   md: 16px
   lg: 24px
   xl: 32px
   2xl: 48px

🔲 圆角:
   sm: 4px
   md: 8px
   lg: 12px
   xl: 16px
   full: 9999px

🌑 阴影:
   sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
   md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
   lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
   xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

### 显示组件列表
```
🚀 Trae CN ui-design-system-2.1.1 技能
📅 当前时间: 2026/3/11 19:30:00

🧩 组件列表

Button:
   Props: variant, size, disabled, loading
   Variants: primary, secondary, outline, ghost
   Sizes: sm, md, lg

Input:
   Props: type, placeholder, disabled, error
   Types: text, email, password, number

Card:
   Props: title, description, footer, elevation

Modal:
   Props: open, title, content, actions
```

### 生成组件代码
```
🚀 Trae CN ui-design-system-2.1.1 技能
📅 当前时间: 2026/3/11 19:30:00

✅ 组件代码生成成功:

import React from 'react';

interface ButtonProps {
  variant?: string | boolean;
  size?: string | boolean;
  disabled?: string | boolean;
  loading?: string | boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant, size, disabled, loading
}) => {
  return (
    <div className="button">
      {/* Button component implementation */}
    </div>
  );
};

export default Button;
```

## 技术实现

### 核心功能
1. **设计令牌管理**：管理颜色、字体、间距等设计令牌
2. **组件代码生成**：生成React、Vue等框架的组件代码
3. **CSS变量生成**：生成CSS变量文件
4. **TypeScript类型**：生成TypeScript类型定义
5. **设计系统导出**：导出完整的设计系统文件

### 支持的组件
- Button（按钮）
- Input（输入框）
- Card（卡片）
- Modal（模态框）

### 支持的框架
- React
- Vue
- 通用（Generic）

### 技术特点
- **跨平台**：支持Windows、macOS和Linux
- **模块化**：清晰的功能分离
- **用户友好**：美观的输出格式
- **响应式**：快速的代码生成
- **多框架支持**：支持多种前端框架

## 配置选项

| 选项 | 描述 | 默认值 |
|------|------|--------|
| outputDir | 输出目录 | ./src/design-system |
| framework | 生成框架 | react |
| includeTypes | 包含类型定义 | true |

## 扩展指南

### 1. 添加更多组件
- **Form组件**：表单相关组件
- **Navigation组件**：导航相关组件
- **Feedback组件**：反馈相关组件
- **Layout组件**：布局相关组件

### 2. 技术集成
```javascript
// 示例：添加新组件
const COMPONENT_TEMPLATES = {
  // ...existing components
  form: {
    name: 'Form',
    props: ['onSubmit', 'initialValues', 'validation']
  }
};
```

## 故障排除

### 常见问题
1. **组件不存在**：检查组件名称是否正确
2. **输出目录权限**：确保有写入权限
3. **框架不支持**：检查框架名称是否正确

### 调试方法
```bash
# 开启详细模式
NODE_DEBUG=ui-design-system ui-design-system

# 检查输出目录
ls -la ./src/design-system
```

## 部署指南

### 1. 本地部署
```bash
# 复制文件到技能目录
cp ui-design-system.js "C:\Users\Administrator\.openclaw\workspace\skills\ui-design-system-2.1.1\"
cp SKILL.md "C:\Users\Administrator\.openclaw\workspace\skills\ui-design-system-2.1.1\"

# 赋予执行权限
chmod +x "C:\Users\Administrator\.openclaw\workspace\skills\ui-design-system-2.1.1\ui-design-system.js"
```

### 2. 环境要求
- Node.js 12.0+ 
- 文件系统权限（用于生成文件）

## 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 发起Pull Request

## 许可证

MIT License - 详见LICENSE文件

## 更新日志

### v2.1.1 (2026-03-11)
- 初始版本
- 支持设计令牌管理
- 支持组件代码生成
- 支持CSS变量生成
- 支持TypeScript类型定义
- 为Trae CN环境优化
- 清晰的用户界面

---

*Trae CN ui-design-system-2.1.1 Skill - 为Trae CN环境量身打造的UI设计系统*
