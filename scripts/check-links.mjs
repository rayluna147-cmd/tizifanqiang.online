import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else if (entry.name.endsWith('.html')) results.push(full);
  }
  return results;
}

const htmlFiles = walk(distDir);
const broken = [];
const hrefRegex = /href="(\/[^"#?]*)"/g;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf-8');
  let match;
  while ((match = hrefRegex.exec(html)) !== null) {
    const href = match[1];
    if (href.startsWith('/_astro/') || href.startsWith('/pagefind/')) continue;
    const targetPath = path.join(distDir, href);
    const exists =
      fs.existsSync(targetPath) ||
      fs.existsSync(path.join(targetPath, 'index.html')) ||
      fs.existsSync(`${targetPath}.html`);
    if (!exists) {
      broken.push({ from: path.relative(distDir, file), href });
    }
  }
}

console.log(`Checked ${htmlFiles.length} HTML pages.`);
if (broken.length > 0) {
  console.error(`Found ${broken.length} broken internal links:`);
  for (const b of broken.slice(0, 20)) {
    console.error(`  - ${b.from} -> ${b.href}`);
  }
  process.exit(1);
}
console.log('All internal links resolved cleanly.');
