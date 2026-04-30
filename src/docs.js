/**
 * 文档生成模块
 * 为前端组件自动生成 JSDoc / README 文档
 */

import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { callMiMo } from './client.js';

const DOCS_PROMPT = `你是一位技术文档专家。请为以下前端组件生成完整的文档。

要求：
1. **组件概述** — 一句话说明组件用途
2. **Props/接口定义** — 完整的属性表格（名称、类型、默认值、说明）
3. **使用示例** — 至少 3 个不同场景的代码示例
4. **可访问性说明** — ARIA 支持和键盘交互
5. **注意事项** — 使用时需要关注的边界情况
6. **相关组件** — 推荐搭配使用的组件

输出 Markdown 格式，可以直接用作 README。

组件文件：{filename}
\`\`\`
{code}
\`\`\``;

export async function generateDocs(filePath, options = {}) {
  const { output } = options;

  process.stdout.write(`\n📝 正在生成文档: ${filePath}\n\n`);

  const code = readFileSync(filePath, 'utf-8');
  const filename = basename(filePath);

  const prompt = DOCS_PROMPT
    .replace('{filename}', filename)
    .replace('{code}', code);

  const result = await callMiMo([
    { role: 'system', content: '你是一位专业的技术文档撰写者，擅长为前端组件编写清晰、实用的文档。' },
    { role: 'user', content: prompt },
  ]);

  console.log(result);

  if (output) {
    const { writeFileSync } = await import('node:fs');
    writeFileSync(output, result, 'utf-8');
    console.log(`\n📄 文档已保存到: ${output}`);
  }

  return result;
}
