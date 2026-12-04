#!/usr/bin/env node

/**
 * Trae CN ui-design-system-2.1.1 技能
 * UI设计系统，用于管理设计令牌和组件
 */

const fs = require('fs');
const path = require('path');

/**
 * 设计令牌配置
 */
const DESIGN_TOKENS = {
  colors: {
    primary: '#007AFF',
    secondary: '#5856D6',
    success: '#34C759',
    warning: '#FF9500',
    danger: '#FF3B30',
    info: '#5AC8FA'
  },
  typography: {
    fontFamily: {
      sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      mono: 'Menlo, Monaco, "Courier New", monospace'
    },
    fontSize: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px'
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    }
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px'
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
  }
};

/**
 * 组件模板
 */
const COMPONENT_TEMPLATES = {
  button: {
    name: 'Button',
    props: ['variant', 'size', 'disabled', 'loading'],
    variants: ['primary', 'secondary', 'outline', 'ghost'],
    sizes: ['sm', 'md', 'lg']
  },
  input: {
    name: 'Input',
    props: ['type', 'placeholder', 'disabled', 'error'],
    types: ['text', 'email', 'password', 'number']
  },
  card: {
    name: 'Card',
    props: ['title', 'description', 'footer', 'elevation']
  },
  modal: {
    name: 'Modal',
    props: ['open', 'title', 'content', 'actions']
  }
};

/**
 * 生成CSS变量
 */
function generateCSSVariables(tokens) {
  let css = ':root {\n';
  
  Object.entries(tokens.colors).forEach(([name, value]) => {
    css += `  --color-${name}: ${value};\n`;
  });
  
  Object.entries(tokens.typography.fontSize).forEach(([name, value]) => {
    css += `  --font-size-${name}: ${value};\n`;
  });
  
  Object.entries(tokens.typography.fontWeight).forEach(([name, value]) => {
    css += `  --font-weight-${name}: ${value};\n`;
  });
  
  Object.entries(tokens.spacing).forEach(([name, value]) => {
    css += `  --spacing-${name}: ${value};\n`;
  });
  
  Object.entries(tokens.borderRadius).forEach(([name, value]) => {
    css += `  --border-radius-${name}: ${value};\n`;
  });
  
  Object.entries(tokens.shadows).forEach(([name, value]) => {
    css += `  --shadow-${name}: ${value};\n`;
  });
  
  css += '}\n';
  
  return css;
}

/**
 * 生成组件代码
 */
function generateComponentCode(componentName, framework = 'react') {
  const component = COMPONENT_TEMPLATES[componentName];
  
  if (!component) {
    return null;
  }
  
  let code = '';
  
  if (framework === 'react') {
    code = generateReactComponent(component);
  } else if (framework === 'vue') {
    code = generateVueComponent(component);
  } else {
    code = generateGenericComponent(component);
  }
  
  return code;
}

/**
 * 生成React组件
 */
function generateReactComponent(component) {
  const propsInterface = component.props.map(prop => {
    return `  ${prop}?: string | boolean;`;
  }).join('\n');
  
  const componentCode = `import React from 'react';

interface ${component.name}Props {
${propsInterface}
}

export const ${component.name}: React.FC<${component.name}Props> = ({
  ${component.props.join(', ')}
}) => {
  return (
    <div className="${component.name.toLowerCase()}">
      {/* ${component.name} component implementation */}
    </div>
  );
};

export default ${component.name};
`;
  
  return componentCode;
}

/**
 * 生成Vue组件
 */
function generateVueComponent(component) {
  const propsDefinition = component.props.map(prop => {
    return `    ${prop}: String || Boolean,`;
  }).join('\n');
  
  const componentCode = `<template>
  <div class="${component.name.toLowerCase()}">
    <!-- ${component.name} component implementation -->
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: '${component.name}',
  props: {
${propsDefinition}
  }
});
</script>

<style scoped>
.${component.name.toLowerCase()} {
  /* Component styles */
}
</style>
`;
  
  return componentCode;
}

/**
 * 生成通用组件
 */
function generateGenericComponent(component) {
  const componentCode = `// ${component.name} Component
// Props: ${component.props.join(', ')}

function ${component.name}(props) {
  return {
    render() {
      return {
        type: 'div',
        class: '${component.name.toLowerCase()}',
        children: [
          // ${component.name} component implementation
        ]
      };
    }
  };
}

module.exports = { ${component.name} };
`;
  
  return componentCode;
}

/**
 * 显示设计令牌
 */
function displayDesignTokens() {
  console.log('🎨 设计令牌\n');
  
  console.log('📦 颜色:');
  Object.entries(DESIGN_TOKENS.colors).forEach(([name, value]) => {
    console.log(`   ${name}: ${value}`);
  });
  console.log('');
  
  console.log('📝 字体大小:');
  Object.entries(DESIGN_TOKENS.typography.fontSize).forEach(([name, value]) => {
    console.log(`   ${name}: ${value}`);
  });
  console.log('');
  
  console.log('⚖️  字体粗细:');
  Object.entries(DESIGN_TOKENS.typography.fontWeight).forEach(([name, value]) => {
    console.log(`   ${name}: ${value}`);
  });
  console.log('');
  
  console.log('📏 间距:');
  Object.entries(DESIGN_TOKENS.spacing).forEach(([name, value]) => {
    console.log(`   ${name}: ${value}`);
  });
  console.log('');
  
  console.log('🔲 圆角:');
  Object.entries(DESIGN_TOKENS.borderRadius).forEach(([name, value]) => {
    console.log(`   ${name}: ${value}`);
  });
  console.log('');
  
  console.log('🌑 阴影:');
  Object.entries(DESIGN_TOKENS.shadows).forEach(([name, value]) => {
    console.log(`   ${name}: ${value}`);
  });
}

/**
 * 显示组件列表
 */
function displayComponents() {
  console.log('🧩 组件列表\n');
  
  Object.entries(COMPONENT_TEMPLATES).forEach(([key, component]) => {
    console.log(`${component.name}:`);
    console.log(`   Props: ${component.props.join(', ')}`);
    if (component.variants) {
      console.log(`   Variants: ${component.variants.join(', ')}`);
    }
    if (component.sizes) {
      console.log(`   Sizes: ${component.sizes.join(', ')}`);
    }
    console.log('');
  });
}

/**
 * 生成设计系统文件
 */
function generateDesignSystemFiles(outputDir) {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // 生成CSS变量文件
  const cssVariables = generateCSSVariables(DESIGN_TOKENS);
  fs.writeFileSync(path.join(outputDir, 'design-tokens.css'), cssVariables);
  
  // 生成TypeScript类型文件
  const tsTypes = generateTypeScriptTypes(DESIGN_TOKENS);
  fs.writeFileSync(path.join(outputDir, 'design-tokens.ts'), tsTypes);
  
  // 生成组件文件
  Object.keys(COMPONENT_TEMPLATES).forEach(componentKey => {
    const reactCode = generateComponentCode(componentKey, 'react');
    if (reactCode) {
      fs.writeFileSync(
        path.join(outputDir, `${componentKey}.tsx`),
        reactCode
      );
    }
  });
  
  console.log(`✅ 设计系统文件已生成到: ${outputDir}`);
}

/**
 * 生成TypeScript类型
 */
function generateTypeScriptTypes(tokens) {
  let types = `// Design Tokens TypeScript Types\n\n`;
  
  types += `export interface DesignTokens {\n`;
  types += `  colors: ColorTokens;\n`;
  types += `  typography: TypographyTokens;\n`;
  types += `  spacing: SpacingTokens;\n`;
  types += `  borderRadius: BorderRadiusTokens;\n`;
  types += `  shadows: ShadowTokens;\n`;
  types += `}\n\n`;
  
  types += `export interface ColorTokens {\n`;
  Object.keys(tokens.colors).forEach(key => {
    types += `  ${key}: string;\n`;
  });
  types += `}\n\n`;
  
  types += `export interface TypographyTokens {\n`;
  types += `  fontFamily: FontFamilyTokens;\n`;
  types += `  fontSize: FontSizeTokens;\n`;
  types += `  fontWeight: FontWeightTokens;\n`;
  types += `}\n\n`;
  
  types += `export const designTokens: DesignTokens = ${JSON.stringify(tokens, null, 2)};\n`;
  
  return types;
}

/**
 * 主函数
 */
function main() {
  console.log('🚀 Trae CN ui-design-system-2.1.1 技能');
  console.log('📅 当前时间:', new Date().toLocaleString());
  console.log('');
  
  const args = process.argv.slice(2);
  
  if (args.includes('--help') || args.includes('-h')) {
    showHelp();
  } else if (args.includes('--version') || args.includes('-v')) {
    showVersion();
  } else if (args.includes('--tokens')) {
    displayDesignTokens();
  } else if (args.includes('--components')) {
    displayComponents();
  } else if (args.includes('--generate') && args.length >= 2) {
    const outputDir = args[1];
    generateDesignSystemFiles(outputDir);
  } else if (args.includes('--component') && args.length >= 2) {
    const componentName = args[1];
    const framework = args[2] || 'react';
    const code = generateComponentCode(componentName, framework);
    if (code) {
      console.log('✅ 组件代码生成成功:\n');
      console.log(code);
    } else {
      console.log(`❌ 组件 ${componentName} 不存在`);
    }
  } else {
    showHelp();
  }
}

/**
 * 显示帮助信息
 */
function showHelp() {
  console.log('用法:');
  console.log('  ui-design-system [选项]');
  console.log('');
  console.log('选项:');
  console.log('  --help, -h              显示帮助信息');
  console.log('  --version, -v           显示版本信息');
  console.log('  --tokens                显示设计令牌');
  console.log('  --components            显示组件列表');
  console.log('  --generate <输出目录>    生成设计系统文件');
  console.log('  --component <组件名> [框架]  生成组件代码');
  console.log('');
  console.log('框架选项:');
  console.log('  react    React组件');
  console.log('  vue      Vue组件');
  console.log('  generic  通用组件');
  console.log('');
  console.log('示例:');
  console.log('  ui-design-system --tokens');
  console.log('  ui-design-system --components');
  console.log('  ui-design-system --generate ./src/design-system');
  console.log('  ui-design-system --component button react');
}

/**
 * 显示版本信息
 */
function showVersion() {
  console.log('ui-design-system v2.1.1');
  console.log('Trae CN UI设计系统');
}

/**
 * 命令行接口
 */
if (require.main === module) {
  main();
}

module.exports = { 
  generateCSSVariables, 
  generateComponentCode, 
  generateDesignSystemFiles, 
  displayDesignTokens, 
  displayComponents, 
  main 
};