/**
 * 代码审查模块
 * 前端组件代码质量、性能、可访问性审查
 */

import { readFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { callMiMo } from './client.js';

const REVIEW_PROMPT = `你是一位资深前端工程师，专精代码审查。请对以下前端代码进行全面审查。

审查维度：
1. **代码质量** — 命名规范、结构清晰度、可维护性
2. **性能** — 渲染优化、不必要的重渲染、大列表处理
3. **TypeScript** — 类型安全、类型体操合理性
4. **可访问性 (a11y)** — ARIA 属性、键盘导航、屏幕阅读器兼容
5. **安全** — XSS 防护、输入校验、敏感信息泄露
6. **最佳实践** — React/Vue 模式、Hooks 使用、状态管理

输出格式：
- 🔴 严重问题（必须修复）
- 🟡 建议改进（推荐修复）
- 🟢 亮点（值得保持）
- 📝 重构建议（可选优化）

代码文件：{filename}
\`\`\`
{code}
\`\`\``;

export async function reviewCode(filePath, options = {}) {
  const { output } = options;

  process.stdout.write(`\n🔍 正在审查: ${filePath}\n\n`);

  const code = readFileSync(filePath, 'utf-8');
  const filename = basename(filePath);

  const prompt = REVIEW_PROMPT
    .replace('{filename}', filename)
    .replace('{code}', code);

  const result = await callMiMo([
    { role: 'system', content: '你是一位严格但友善的前端代码审查专家。' },
    { role: 'user', content: prompt },
  ]);

  console.log(result);

  if (output) {
    const { writeFileSync } = await import('node:fs');
    writeFileSync(output, `# Code Review: ${filename}\n\n${result}`, 'utf-8');
    console.log(`\n📄 审查报告已保存到: ${output}`);
  }

  return result;
}
