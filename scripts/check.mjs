
import {
  readFileSync as read,
  existsSync,
  readdirSync
} from 'node:fs';

import assert from 'node:assert/strict';

const html = read('out/index.html', 'utf8');

assert.equal(
  (html.match(/href="\/resume.pdf"/g) || []).length,
  3
);

assert.equal(
  read('out/resume.pdf').subarray(0, 4).toString(),
  '%PDF'
);

assert(
  read('out/resume.pdf').equals(read('public/resume.pdf'))
);

assert(html.includes('Atmaram Korgaonkar'));

assert.equal(
  JSON.parse(read('out/health.json', 'utf8')).status,
  'ok'
);

assert(
  read('out/sitemap.xml', 'utf8')
    .includes('https://atmaram.live')
);

assert(!html.includes('chatgpt.site'));
assert(!html.includes('/api/contact'));

for (const [, name] of html.matchAll(
  /(?:href|src)="(\/[^"]+)"/g
)) {
  assert(
    existsSync('out' + name.split('?')[0]),
    'Missing local asset ' + name
  );
}

const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const js = readdirSync('out/_next/static', {
  recursive: true
})
  .filter(name => name.endsWith('.js'))
  .map(name => read('out/_next/static/' + name, 'utf8'))
  .join('\n');

assert(
  js.includes('https://api.web3forms.com/submit'),
  'Web3Forms integration missing'
);

if (key) {
  assert(
    js.includes(key),
    'Web3Forms access key missing from build'
  );
}

console.log(
  'Passed portfolio, Web3Forms, local asset, domain, health and PDF checks.'
);
