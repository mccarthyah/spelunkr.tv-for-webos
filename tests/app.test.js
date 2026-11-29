const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const app = path.join(__dirname, '..', 'app');

test('webOS metadata points to packaged files', () => {
  const info = JSON.parse(fs.readFileSync(path.join(app, 'appinfo.json'), 'utf8'));
  assert.equal(info.type, 'web');
  for (const key of ['main', 'icon', 'largeIcon']) {
    assert.ok(fs.existsSync(path.join(app, info[key])), `${key} is missing`);
  }
  assert.match(fs.readFileSync(path.join(app, info.main), 'utf8'), /src="launch\.js"/);
});

test('launch opens only the upstream TV-mode URL', () => {
  let destination;
  vm.runInNewContext(fs.readFileSync(path.join(app, 'launch.js'), 'utf8'), {
    window: { location: { replace(url) { destination = url; } } }
  });
  assert.equal(destination, 'https://spelunkr.tv/?tv');
});
