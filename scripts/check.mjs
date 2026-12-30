import { readFileSync as read, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const html=read('out/index.html','utf8');
assert.equal((html.match(/href="\/resume.pdf"/g)||[]).length,3);
assert.equal(read('out/resume.pdf').subarray(0,4).toString(),'%PDF');
assert(read('out/resume.pdf').equals(read('public/resume.pdf')));
assert(html.includes("Atmaram Korgaonkar"));
assert.equal(JSON.parse(read('out/health.json','utf8')).status,'ok');
assert(read('out/sitemap.xml','utf8').includes('https://atmaram.live'));
assert(!html.includes('chatgpt.site'));
assert(!html.includes('/api/contact'));
for (const [,name] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
  assert(existsSync('out'+name.split('?')[0]), 'Missing local asset '+name);
}
const id=process.env.NEXT_PUBLIC_FORMSUBMIT_ID;
if(id)assert(/^[a-zA-Z0-9_-]{12,120}$/.test(id)&&html.includes('https://formsubmit.co/'+id),'Check the public form ID');
console.log('Passed portfolio, local asset, domain, health and PDF checks.');
