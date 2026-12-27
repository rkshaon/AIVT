// Checks the built site: internal links and anchors, headings and metadata.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const pages = readdirSync(dist, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => join(dist, file));
const errors = [];
const seen = new Map();

const resolve = (path) => {
  const target = join(dist, path);
  return existsSync(target) && statSync(target).isDirectory() ? join(target, 'index.html') : target;
};

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const name = relative(dist, page);
  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) errors.push(`${name}: expected one h1, found ${h1}`);

  // Campaign variants share copy on purpose and are not indexed.
  const noindex = html.includes('<meta name="robots" content="noindex"');

  for (const [label, pattern] of [
    ['title', /<title>([^<]+)<\/title>/],
    ['description', /<meta name="description" content="([^"]+)"/],
  ]) {
    const value = html.match(pattern)?.[1];
    if (!value) errors.push(`${name}: missing ${label}`);
    else if (noindex) continue;
    else if (seen.has(`${label}:${value}`)) errors.push(`${name}: same ${label} as ${seen.get(`${label}:${value}`)}`);
    else seen.set(`${label}:${value}`, name);
  }

  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (!url.startsWith('/') && !url.startsWith('#')) continue;
    const [path, hash] = url.split('#');
    const target = path ? resolve(path) : page;
    if (!existsSync(target)) errors.push(`${name}: broken link ${url}`);
    else if (hash && !readFileSync(target, 'utf8').includes(`id="${hash}"`)) errors.push(`${name}: missing anchor ${url}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages: no problems found.`);
