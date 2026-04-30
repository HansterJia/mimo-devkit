/**
 * 设计稿分析模块
 * UI 截图 → 设计问题分析 + 改进建议
 */

import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { callMiMoVision } from './client.js';

const ANALYZE_PROMPT = `你是一位资深 UI/UX 设计师兼前端工程师。请分析这张 UI 设计截图，从以下维度给出专业评估：

1. **视觉层次** — 信息架构是否清晰，主次是否分明
2. **间距与布局** — 留白是否合理，对齐是否一致
3. **色彩运用** — 配色是否和谐，对比度是否达标 (WCAG AA)
4. **排版** — 字号层级、行高、字重是否合理
5. **交互暗示** — 按钮、链接等可交互元素是否明确
6. **响应式** — 当前设计在移动端可能的适配问题
7. **前端实现建议** — 推荐的 CSS 布局方案和组件结构

请用中文回答，给出具体的改进方案和代码建议。`;

export async function analyzeDesign(imagePath, options = {}) {
  const { output } = options;

  process.stdout.write(`\n🖼️  正在分析设计稿: ${imagePath}\n\n`);

  const ext = extname(imagePath).toLowerCase();
  const supportedFormats = ['.png', '.jpg', '.jpeg', '.webp', '.gif'];
  if (!supportedFormats.includes(ext)) {
    throw new Error(`不支持的图片格式: ${ext}，支持: ${supportedFormats.join(', ')}`);
  }

  const imageBuffer = readFileSync(imagePath);
  const imageBase64 = imageBuffer.toString('base64');

  const result = await callMiMoVision(imageBase64, ANALYZE_PROMPT);

  console.log(result);

  if (output) {
    const { writeFileSync } = await import('node:fs');
    writeFileSync(output, `# 设计分析报告\n\n> 来源: ${imagePath}\n\n${result}`, 'utf-8');
    console.log(`\n📄 分析报告已保存到: ${output}`);
  }

  return result;
}
