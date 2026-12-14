// Tell Bing, Yandex, Seznam and other IndexNow engines that pages changed.
// Run AFTER a deploy is live on https://dummydetail.com:   node scripts/indexnow.mjs
// Optional: pass specific URLs to submit only those:      node scripts/indexnow.mjs https://dummydetail.com/guides/
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HOST = 'dummydetail.com';
const key = readFileSync(join(ROOT, 'seo', 'indexnow-key.txt'), 'utf8').trim();
const urls = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [...readFileSync(join(ROOT, 'site', 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const keyUrl = `https://${HOST}/${key}.txt`;
const check = await fetch(keyUrl);
if (!check.ok || (await check.text()).trim() !== key) {
  console.error(`Key file not live at ${keyUrl}; deploy first.`);
  process.exit(1);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: keyUrl, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
