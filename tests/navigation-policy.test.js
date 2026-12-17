import test from 'node:test';
import assert from 'node:assert/strict';
import { isClientNavigation } from '../public/navigation-policy.js';

test('standalone Next pages, endpoints, assets and external URLs stay native', () => {
  for (const href of ['/signin?return_to=%2Fmy-games','/signout','/auth/callback?code=x','/community-rules','/account/delete?from=account','/api/session','/_next/static/chunk.js','/robots.txt','/sitemap.xml','/opengraph-image','/assets/logo.png','//example.org/path','/\\example.org','https://example.org','mailto:help@example.org','#main','/x/../community-rules','']) {
    assert.equal(isClientNavigation(href), false, href);
  }
});
test('Mercury client routes preserve SPA navigation', () => {
  for (const href of ['/','/explore?sport=Tennis','/account','/my-games','/host/event/e1?tab=promote','/listing/example','#/explore']) {
    assert.equal(isClientNavigation(href), true, href);
  }
});
