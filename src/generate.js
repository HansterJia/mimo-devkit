/**
 * 组件生成模块
 * 自然语言描述 → 前端组件代码
 */

import { writeFileSync } from 'node:fs';
import { callMiMo } from './client.js';

const FRAMEWORKS = {
  react: {
    name: 'React',
    prompt: '使用 React 18 + TypeScript + Hooks，函数式组件',
    ext: '.tsx',
  },
  vue: {
    name: 'Vue',
    prompt: '使用 Vue 3 Composition API + TypeScript + <script setup>',
    ext: '.vue',
  },
  svelte: {
    name: 'Svelte',
    prompt: '使用 Svelte 5 + TypeScript',
    ext: '.svelte',
  },
};

const STYLES = {
  tailwind: 'Tailwind CSS 工具类',
  'css-modules': 'CSS Modules',
  styled: 'CSS-in-JS (styled-components / emotion)',
};

export async function generateComponent(prompt, options = {}) {
  const framework = FRAMEWORKS[options.lang || 'react'] || FRAMEWORKS.react;
  const style = STYLES[options.style || 'tailwind'] || STYLES.tailwind;
  const { output } = options;

  process.stdout.write(`\n🎨 正在生成组件: ${prompt}\n`);
  process.stdout.write(`   框架: ${framework.name} | 样式: ${style}\n\n`);

  const systemPrompt = `你是一位顶级前端工程师，擅长编写高质量、可复用的 UI 组件。

要求：
- ${framework.prompt}
- 样式方案: ${style}
- 完整的 TypeScript 类型定义
- 良好的可访问性 (a11y) 支持
- 包含 JSDoc 注释
- 代码简洁、易读、生产可用
- 只输出代码，不要多余解释`;

  const result = await callMiMo([
    { role: 'system', content: systemPrompt },
    { role: 'user', content: prompt },
  ]);

  // 提取代码块
  const codeMatch = result.match(/```(?:tsx?|vue|svelte|html)?\n([\s\S]*?)```/);
  const code = codeMatch ? codeMatch[1].trim() : result;

  console.log(code);

  if (output) {
    writeFileSync(output, code, 'utf-8');
    console.log(`\n📄 组件已保存到: ${output}`);
  }

  return code;
}
