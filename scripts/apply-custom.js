// apply-custom.js
// 将 custom/ 目录下的定制文件覆盖到 node_modules/hexo-theme-aurora/ 对应位置。
// 用法：npm run apply-custom（本地预览前执行一次；CI 部署时自动执行）
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname; // scripts/
const CUSTOM_DIR = path.join(ROOT, '..', 'custom');
const THEME_DIR = path.join(ROOT, '..', 'node_modules', 'hexo-theme-aurora');

if (!fs.existsSync(THEME_DIR)) {
  console.error('[apply-custom] 未找到 node_modules/hexo-theme-aurora，请先执行 npm install');
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(CUSTOM_DIR);
let count = 0;

for (const src of files) {
  const rel = path.relative(CUSTOM_DIR, src);
  const dest = path.join(THEME_DIR, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  count++;
  console.log(`[apply-custom] 覆盖 ${rel}`);
}

console.log(`[apply-custom] 完成，共覆盖 ${count} 个文件。`);
