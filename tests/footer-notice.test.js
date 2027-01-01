// The financial statement notice: once in the footer of every page, word for word.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const NOTICE = 'A financial statement is available upon written request from the Virginia Office of Charitable and Regulatory Programs.';
const pages = ['', 'news'].flatMap((d) => fs.readdirSync(path.join(ROOT, d))
  .filter((f) => f.endsWith('.html')).map((f) => path.join(d, f)));

test('the notice is in every footer exactly once', () => {
  assert.ok(pages.length >= 18);
  for (const p of pages) {
    const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
    assert.strictEqual(html.split(NOTICE).length - 1, 1, p);
    assert.ok(html.indexOf(NOTICE) > html.indexOf('<footer'), p + ': in the footer');
  }
});
