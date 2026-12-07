const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
assert.doesNotMatch(html, /btn-menu-ranking|planking\.vercel\.app|순위 추적/);
for (const id of ['btn-menu-new-client', 'btn-menu-tools', 'btn-menu-moneyon']) {
  assert.ok(html.includes('id="' + id + '"'), 'Retain the ' + id + ' menu item');
}
console.log('ranking shortcut removed, neighboring menu items kept: ok');
