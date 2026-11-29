/**
 * Optional IndexNow submission CLI.
 * Usage:
 *   INDEXNOW_KEY=your_key node scripts/indexnow/submit.mjs https://tizifanqiang.online/
 * Note: Never commit your real INDEXNOW_KEY into the repository or frontend code.
 */
const key = process.env.INDEXNOW_KEY;
const host = 'tizifanqiang.online';
const urls = process.argv.slice(2);

if (!key) {
  console.error('Missing INDEXNOW_KEY environment variable.');
  process.exit(1);
}
if (urls.length === 0) {
  console.error('Please pass at least one URL to submit.');
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `https://${host}/${key}.txt`,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow HTTP status: ${res.status}`);
console.log('Note: HTTP 200/202 means submission accepted; crawling and indexing remain subject to search engine evaluation.');
