// Nimbus lints MDX. Check the rendered links from Markdown pages as well.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const origin = 'https://docs.miso.fm';
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const files = new Set(readdirSync(dist, { recursive: true }));
const targets = new Map();
const links = new Map();

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = readFileSync(join(dist, file), 'utf8');
  const route = '/' + file.replace(/index\.html$/, '');
  targets.set(file, new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), m => m[1])));
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
    const url = new URL(href, origin + route);
    if (url.origin === origin) links.set(url.href, route);
  }
}

const failures = [];
for (const [href, source] of links) {
  const { pathname, hash } = new URL(href);
  const file = decodeURIComponent(pathname.slice(1)) + (pathname.endsWith('/') ? 'index.html' : '');
  if (!files.has(file) || (hash && !targets.get(file)?.has(decodeURIComponent(hash.slice(1))))) {
    failures.push(source + ' → ' + pathname + hash);
  }
}
if (failures.length) throw new Error('Broken links in built docs\n' + failures.join('\n'));
console.log('Verified ' + links.size + ' internal link destinations and anchors.');
