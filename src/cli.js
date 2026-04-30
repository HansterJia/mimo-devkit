#!/usr/bin/env node

/**
 * mimo-frontend-ai CLI
 * 前端开发者的 MiMo AI 工具箱
 */

import { parseArgs } from 'node:util';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { reviewCode } from '../src/review.js';
import { generateComponent } from '../src/generate.js';
import { analyzeDesign } from '../src/analyze.js';
import { generateDocs } from '../src/docs.js';

const HELP = `
┌─────────────────────────────────────────────┐
│  🎨 mimo-frontend-ai                        │
│  前端开发者的 MiMo AI 工具箱                 │
└─────────────────────────────────────────────┘

用法:
  mimo-fe <command> [options]

命令:
  review <file>       AI 代码审查 — 检查组件质量、性能、可访问性
  generate <prompt>   组件生成 — 自然语言描述生成前端组件
  analyze <image>     设计稿分析 — 分析 UI 截图并给出改进建议
  docs <file>         文档生成 — 为组件自动生成 JSDoc / README

选项:
  --lang <lang>       目标语言/框架 (vue|react|svelte)，默认 react
  --style <style>     代码风格 (tailwind|css-modules|styled)，默认 tailwind
  --output <file>     输出文件路径
  --help              显示帮助

示例:
  mimo-fe review src/components/Button.tsx
  mimo-fe generate "一个带搜索和分组的下拉选择器" --lang vue
  mimo-fe analyze ./design.png
  mimo-fe docs src/components/DataTable.tsx --output docs/DataTable.md

环境变量:
  MIMO_API_KEY        MiMo API 密钥 (必须)
  MIMO_MODEL          模型名称，默认 mimo-v2.5-pro
`;

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(HELP);
    process.exit(0);
  }

  const command = args[0];
  const rest = args.slice(1);

  // 解析选项
  const options = {};
  const positional = [];

  for (let i = 0; i < rest.length; i++) {
    if (rest[i].startsWith('--')) {
      const key = rest[i].slice(2);
      options[key] = rest[i + 1] || true;
      i++;
    } else {
      positional.push(rest[i]);
    }
  }

  if (!process.env.MIMO_API_KEY) {
    console.error('❌ 缺少 MIMO_API_KEY 环境变量');
    console.error('   请前往 platform.xiaomimimo.com 获取 API Key');
    console.error('   然后执行: export MIMO_API_KEY="your-key"');
    process.exit(1);
  }

  try {
    switch (command) {
      case 'review':
        if (!positional[0]) { console.error('❌ 请指定要审查的文件'); process.exit(1); }
        await reviewCode(positional[0], options);
        break;

      case 'generate':
        if (!positional[0]) { console.error('❌ 请描述你要生成的组件'); process.exit(1); }
        await generateComponent(positional[0], options);
        break;

      case 'analyze':
        if (!positional[0]) { console.error('❌ 请指定设计稿图片路径'); process.exit(1); }
        await analyzeDesign(positional[0], options);
        break;

      case 'docs':
        if (!positional[0]) { console.error('❌ 请指定要生成文档的文件'); process.exit(1); }
        await generateDocs(positional[0], options);
        break;

      default:
        console.error(`❌ 未知命令: ${command}`);
        console.log(HELP);
        process.exit(1);
    }
  } catch (err) {
    console.error(`\n❌ 执行出错: ${err.message}`);
    process.exit(1);
  }
}

main();
