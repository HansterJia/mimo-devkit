# 🎨 mimo-frontend-ai

> 前端开发者的 MiMo AI 工具箱 — 一个命令行工具，用 AI 帮你审查代码、生成组件、分析设计稿、写文档。

基于 [Xiaomi MiMo-V2.5](https://mimo.xiaomi.com) 大模型构建，专为前端工程师设计。

## ✨ 功能

| 命令 | 功能 | 底层模型 |
|------|------|----------|
| `mimo-fe review` | 组件代码审查（质量/性能/a11y/安全） | MiMo-V2.5-Pro |
| `mimo-fe generate` | 自然语言 → 前端组件代码 | MiMo-V2.5-Pro |
| `mimo-fe analyze` | UI 设计稿分析 + 改进建议 | MiMo-V2.5-Omni |
| `mimo-fe docs` | 自动生成组件文档 / README | MiMo-V2.5-Pro |

## 🚀 快速开始

### 1. 获取 API Key

前往 [platform.xiaomimimo.com](https://platform.xiaomimimo.com) 注册并获取 API Key。

### 2. 配置环境变量

```bash
export MIMO_API_KEY="your-api-key"
```

### 3. 运行

```bash
# 克隆项目
git clone https://github.com/HansterJia/mimo-frontend-ai.git
cd mimo-frontend-ai

# 直接使用 CLI
node src/cli.js review ./examples/SampleComponent.tsx
node src/cli.js generate "一个响应式导航栏组件" --lang react
node src/cli.js analyze ./design.png
node src/cli.js docs ./src/MyComponent.tsx
```

## 📖 使用指南

### 代码审查

对现有组件进行全方位审查，覆盖性能、可访问性、安全等维度：

```bash
mimo-fe review src/components/Button.tsx

# 输出报告到文件
mimo-fe review src/components/Button.tsx --output review.md
```

**审查维度：**
- 🔴 严重问题（XSS 风险、内存泄漏、类型错误）
- 🟡 建议改进（性能优化、命名规范、缺失 a11y）
- 🟢 亮点（好的模式、值得保持的实践）

### 组件生成

用自然语言描述你需要的组件，AI 直接生成可用代码：

```bash
# React + Tailwind
mimo-fe generate "一个带搜索和分组的下拉选择器" --lang react --style tailwind

# Vue 3
mimo-fe generate "可拖拽排序的看板组件" --lang vue

# 输出到文件
mimo-fe generate "数据表格，支持排序、筛选、分页" --output DataTable.tsx
```

**支持的框架：** React (默认)、Vue 3、Svelte 5
**支持的样式方案：** Tailwind (默认)、CSS Modules、styled-components

### 设计稿分析

丢一张 UI 截图进去，AI 会从设计和前端实现两个角度给出建议：

```bash
mimo-fe analyze ./homepage.png
mimo-fe analyze ./mobile-screen.jpg --output analysis.md
```

**分析内容：**
- 视觉层次与信息架构
- 间距、对齐、排版
- 色彩对比度 (WCAG)
- 响应式适配建议
- 推荐的 CSS 布局方案

### 文档生成

为现有组件自动生成标准文档：

```bash
mimo-fe docs src/components/DatePicker.tsx
mimo-fe docs src/components/DatePicker.tsx --output docs/DatePicker.md
```

**生成内容：**
- 组件概述
- Props 接口表格
- 多场景使用示例
- 可访问性说明
- 注意事项与边界情况

## 🏗️ 项目结构

```
mimo-frontend-ai/
├── README.md
├── LICENSE                 # MIT 协议
├── package.json
├── src/
│   ├── cli.js              # CLI 入口
│   ├── client.js           # MiMo API 客户端
│   ├── review.js           # 代码审查模块
│   ├── generate.js         # 组件生成模块
│   ├── analyze.js          # 设计稿分析模块
│   ├── docs.js             # 文档生成模块
│   └── index.js            # 模块导出
├── examples/
│   ├── SampleComponent.tsx # 示例组件（含故意的问题）
│   ├── review-example.js   # 审查示例
│   └── generate-example.js # 生成示例
└── docs/
    └── ...
```

## 🔧 作为库使用

除了 CLI，也可以在代码中直接调用：

```js
import { reviewCode, generateComponent, analyzeDesign } from 'mimo-frontend-ai';

// 审查代码
const report = await reviewCode('./src/Button.tsx');

// 生成组件
const code = await generateComponent('一个 Toast 通知组件', {
  lang: 'react',
  style: 'tailwind',
});

// 分析设计稿
const analysis = await analyzeDesign('./mockup.png');
```

## 🤝 贡献

欢迎提交 Issue 和 PR！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的改动 (`git commit -m 'feat: add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开一个 Pull Request

## 📄 许可证

[MIT License](LICENSE) © 2026

---

> 本项目使用 [Xiaomi MiMo](https://mimo.xiaomi.com) 大模型 API 构建
