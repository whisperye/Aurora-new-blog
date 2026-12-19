const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const output = path.resolve(__dirname, '../public');

test('the generated homepage can load Aurora and its local customizations', () => {
  const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
  assert.match(html, /<div id="app">/);
  assert.match(html, /<script\b[^>]*\btype="module"[^>]*\bsrc="\/static\/js\/[^"/]+\.js"/);
  assert.match(html, /<link\b[^>]*\brel="stylesheet"[^>]*\bhref="\/static\/css\/[^"/]+\.css"/);
  assert.match(html, /<template id="home-learning-routes-template">/);

  for (const [, url] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"?#]+\.(?:css|js))(?:[?#][^"]*)?"/g)) {
    assert.ok(fs.statSync(path.join(output, decodeURIComponent(url.slice(1))), { throwIfNoEntry: false })?.isFile(),
      `Homepage references an asset that was not generated: ${url}`);
  }
});
