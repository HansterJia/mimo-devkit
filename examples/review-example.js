/**
 * 示例：代码审查
 * 展示如何用 mimo-frontend-ai 审查一个 React 组件
 */

import { reviewCode } from '../src/review.js';

// 确保设置了环境变量
if (!process.env.MIMO_API_KEY) {
  console.error('请先设置 MIMO_API_KEY: export MIMO_API_KEY="your-key"');
  process.exit(1);
}

// 审查当前目录下的示例组件
await reviewCode('./examples/SampleComponent.tsx', {
  output: './review-report.md',
});
