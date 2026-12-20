import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const output = new URL('../dist/', import.meta.url);
const readOutput = (path) => readFileSync(new URL(path, output), 'utf8');

function htmlPages(directory, prefix = '') {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = join(prefix, entry.name);
    if (entry.isDirectory()) return htmlPages(join(directory, entry.name), relative);
    return entry.name === 'index.html' ? [relative] : [];
  });
}

const pages = htmlPages(fileURLToPath(output));
const count = (html, pattern) => [...html.matchAll(pattern)].length;

test('prerendered pages have one heading, main landmark and canonical URL', () => {
  assert.ok(pages.length > 0, 'Run npm run build before testing the output');
  for (const page of pages) {
    const html = readOutput(page);
    const route = `/${page.replace(/index\.html$/, '')}`;
    assert.equal(count(html, /<h1(?:\s|>)/gi), 1, `${page}: expected one h1`);
    assert.equal(count(html, /<main(?:\s|>)/gi), 1, `${page}: expected one main`);
    assert.match(html, /<title>[^<]+<\/title>/i, `${page}: missing title`);
    assert.match(html, /<meta name="description" content="[^"]+"/i, `${page}: missing description`);
    assert.ok(html.includes(`rel="canonical" href="https://konupka.dev${route}"`), `${page}: incorrect canonical`);
    assert.ok(html.includes('property="og:image" content="https://konupka.dev/social-card.png"'), `${page}: missing social image`);
  }
});

test('local links in prerendered pages resolve to published files or routes', () => {
  for (const page of pages) {
    const html = readOutput(page);
    for (const [, href] of html.matchAll(/\bhref="(\/(?!\/)[^"]*)"/gi)) {
      const path = href.split(/[?#]/, 1)[0];
      if (path === '/') continue; // Homepage is server-rendered, not a dist HTML file.
      const file = new URL(`.${path}`, output);
      const isPublishedFile = existsSync(file) && statSync(file).isFile();
      assert.ok(isPublishedFile || existsSync(new URL(`.${path.replace(/\/$/, '')}/index.html`, output)), `${page}: missing ${href}`);
    }
  }
});

test('prerendered pages share a published stylesheet', () => {
  const stylesheets = pages.map((page) => {
    const html = readOutput(page);
    return new Set([...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="(\/_astro\/[^"]+\.css)"/gi)].map((match) => match[1]));
  });
  const shared = [...stylesheets[0]].filter((path) => stylesheets.every((set) => set.has(path)));
  assert.ok(shared.length > 0, 'Expected a common stylesheet across prerendered pages');
  for (const path of shared) {
    assert.ok(existsSync(new URL(`.${path}`, output)), `Missing shared stylesheet ${path}`);
  }
});

test('sitemap lists public pages but not the contact confirmation', () => {
  const sitemap = readOutput('sitemap-0.xml');
  assert.ok(sitemap.includes('<loc>https://konupka.dev/</loc>'), 'homepage missing');
  for (const page of pages) {
    const route = `/${page.replace(/index\.html$/, '')}`;
    if (route === '/contact/success/') continue;
    assert.ok(sitemap.includes(`<loc>https://konupka.dev${route}</loc>`), `${route} missing`);
  }
  assert.ok(!sitemap.includes('/contact/success/'), 'confirmation is in sitemap');
  assert.match(readOutput('contact/success/index.html'), /<meta name="robots" content="noindex, follow"/);
});

test('contact form retains Netlify discovery and required fields', () => {
  const html = readOutput('contact/index.html');
  assert.match(html, /<form\b[^>]*name="contact"[^>]*method="POST"[^>]*data-netlify="true"/i);
  assert.match(html, /<form\b[^>]*action="\/contact\/success\/"/i);
  assert.match(html, /<input\b[^>]*name="form-name"[^>]*value="contact"/i);
  assert.match(html, /<form\b[^>]*netlify-honeypot="bot-field"/i);
  assert.match(html, /<input\b[^>]*name="bot-field"/i);
  for (const name of ['name', 'email', 'message', 'gdpr']) {
    assert.match(html, new RegExp(`<(?:(?:input)|(?:textarea))\\b[^>]*name="${name}"[^>]*required`, 'i'), `${name} must be required`);
  }
});
