import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const registry = JSON.parse(readFileSync(new URL('../docs/product-excellence/screen-registry.json', import.meta.url), 'utf8'));
const paths = registry.entries.map(entry => entry.route);
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const roots = new Set(paths.filter(path => path.startsWith('/')).map(path => path.split('/')[1].split('?')[0]));
const quoted = text => [...text.matchAll(/['"]([a-z][a-z-]*)['"]/g)].map(match => match[1]);

test('registry includes explicit client route families and standalone Next pages', () => {
  const live = read('public/live.js');
  const client = read('public/app.js');
  const handled = live.match(/const handled = \[([^\]]+)\]\.includes\(route\)/);
  assert.ok(handled, 'Router structure changed: update route discovery before release');
  const candidates = new Set(quoted(handled[1]));
  for (const [source, name] of [[live, 'route'], [client, 'page']]) {
    for (const match of source.matchAll(new RegExp(name + '\\s*===\\s*[\'" ]*([a-z][a-z-]*)[\'"]', 'g'))) candidates.add(match[1]);
  }
  for (const name of candidates) assert.ok(roots.has(name), 'Missing client route family: /' + name);
  const walk = (dir, segments = []) => {
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      if (item.isDirectory()) walk(join(dir, item.name), [...segments, item.name]);
      else if (/^page\.(?:js|jsx|ts|tsx|mdx)$/.test(item.name) && !segments.some(x => x.startsWith('['))) {
        const route = '/' + segments.join('/');
        assert.ok(paths.includes(route), 'Missing Next page: ' + route);
      }
    }
  };
  walk(new URL('../app/', import.meta.url).pathname);
  assert.ok(paths.includes('/'), 'Home not registered');
});

test('registry has unique IDs and explicit evidence fields; pending is not verified', () => {
  const ids = new Set();
  for (const row of registry.entries) {
    assert.ok(row.id && !ids.has(row.id), 'Duplicate or missing ID: ' + row.id);
    ids.add(row.id);
    for (const field of ['route','source','roles','applicableStates','visual','functional','responsive','accessibility','beforeScreenshot','afterScreenshot','testCoverage','verification']) assert.ok(Object.hasOwn(row, field), row.id + ': ' + field);
    if (row.verification === 'verified') {
      assert.ok(row.beforeScreenshot && row.afterScreenshot && row.testCoverage.length, row.id + ': missing evidence');
    }
  }
});
