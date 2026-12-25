import test from 'node:test';
import assert from 'node:assert/strict';
import { renderPolicy } from '../public/service-ui.js';
test('signed-out privacy includes Motion recording, providers and direct deletion options', () => {
  const main = {};
  renderPolicy('/privacy', {main});
  for (const item of ['NextPlay Motion', 'Live', 'Supabase', 'Vercel', 'Cloudflare', 'retention', 'id="motion-delete"', 'mailto:', 'href="/delete"', 'Mercury event']) {
    assert.ok(main.innerHTML.includes(item), item);
  }
  renderPolicy('/terms', {main});
  assert.doesNotMatch(main.innerHTML, /motion-delete/);
});
