/**
 * 示例：组件生成
 * 展示如何用自然语言描述生成前端组件
 */

import { generateComponent } from '../src/generate.js';

if (!process.env.MIMO_API_KEY) {
  console.error('请先设置 MIMO_API_KEY: export MIMO_API_KEY="your-key"');
  process.exit(1);
}

// 生成一个 React 组件
await generateComponent(
  '一个支持多选、搜索、分组的下拉选择器，支持键盘导航和屏幕阅读器',
  {
    lang: 'react',
    style: 'tailwind',
    output: './generated/MultiSelect.tsx',
  }
);
