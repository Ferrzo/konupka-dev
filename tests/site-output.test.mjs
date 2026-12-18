import assert from 'node:assert/strict';
import test from 'node:test';

// Run against an already-running local dev server, preview, or deployed site.
const site = new URL(process.env.TEST_SITE_URL || 'http://127.0.0.1:4321/');

test('homepage serves accessible structure, stable metadata and project links', async () => {
  const url = new URL('/', site);
  url.searchParams.set('utm_source', 'homepage-check');
  const response = await fetch(url);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  const html = await response.text();
  assert.equal([...html.matchAll(/<h1(?:\s|>)/gi)].length, 1, 'expected one h1');
  assert.equal([...html.matchAll(/<main(?:\s|>)/gi)].length, 1, 'expected one main landmark');
  assert.match(html, /rel="canonical" href="https:\/\/konupka\.dev\/"/i);
  assert.match(html, /property="og:url" content="https:\/\/konupka\.dev\/"/i);
  assert.match(html, /href="\/contact\/"[^>]*>Get in touch/i);
  assert.match(html, /href="\/portfolio\/"[^>]*>View all projects/i);
  assert.match(html, /href="\/portfolio\/[a-z0-9-]+\/"/i);
});

test('homepage portfolio links lead to project pages', async () => {
  const response = await fetch(new URL('/', site));
  assert.equal(response.status, 200);
  const html = await response.text();
  const routes = [...new Set([...html.matchAll(/href="(\/portfolio\/[a-z0-9-]+\/)"/gi)].map((match) => match[1]))];
  assert.ok(routes.length > 0, 'no project links found');
  for (const route of routes) {
    const project = await fetch(new URL(route, site));
    assert.equal(project.status, 200, `${route} returned ${project.status}`);
  }
});

test('homepage skill icons are served locally', async () => {
  const response = await fetch(new URL('/', site));
  assert.equal(response.status, 200);
  const html = await response.text();
  const icons = [...new Set([...html.matchAll(/src="(\/skills\/[a-z0-9-]+\.svg)"/gi)].map((match) => match[1]))];
  assert.equal(icons.length, 7, 'expected seven local skill icons');
  for (const icon of icons) {
    const result = await fetch(new URL(icon, site));
    assert.equal(result.status, 200, `${icon} returned ${result.status}`);
    assert.match(result.headers.get('content-type') || '', /image\/svg\+xml/i, `${icon} has an unexpected content type`);
  }
});
