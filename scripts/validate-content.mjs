import fs from 'node:fs';
import path from 'node:path';

const articlesDir = path.resolve('src/content/articles');
const brandsDir = path.resolve('src/content/brands');
const clientsDir = path.resolve('src/content/clients');

let errors = 0;

const articleFiles = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.md'));
let totalChars = 0;
for (const file of articleFiles) {
  const content = fs.readFileSync(path.join(articlesDir, file), 'utf-8');
  if (!content.includes('title:') || !content.includes('description:') || !content.includes('summary:')) {
    console.error(`[ERROR] Article missing required frontmatter: ${file}`);
    errors++;
  }
  const body = content.replace(/^---[\s\S]*?---/, '').trim();
  const zhChars = (body.match(/[\u4e00-\u9fa5]/g) || []).length;
  totalChars += zhChars;
}

const brandFiles = fs.readdirSync(brandsDir).filter((f) => f.endsWith('.json'));
let publishedBrands = 0;
let draftBrands = 0;
for (const file of brandFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(brandsDir, file), 'utf-8'));
  if (!data.name || !data.slug) {
    console.error(`[ERROR] Brand missing name/slug: ${file}`);
    errors++;
  }
  if (data.status === 'published') publishedBrands++;
  if (data.status === 'draft') draftBrands++;
}

const clientFiles = fs.readdirSync(clientsDir).filter((f) => f.endsWith('.json'));
for (const file of clientFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(clientsDir, file), 'utf-8'));
  if (!data.name || !data.slug || !data.maintenanceStatus) {
    console.error(`[ERROR] Client missing required fields: ${file}`);
    errors++;
  }
}

console.log(`Content Validation Summary:`);
console.log(`- Articles: ${articleFiles.length} files (total Chinese chars: ${totalChars})`);
console.log(`- Brands: ${brandFiles.length} total (${publishedBrands} published, ${draftBrands} draft)`);
console.log(`- Clients: ${clientFiles.length} entries`);

if (errors > 0) {
  process.exit(1);
}
console.log('All content checks passed.');
