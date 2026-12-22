import { expect, test } from '@playwright/test';

test('social cards use the canonical page URL and a published landscape image', async ({ page }) => {
  for (const path of ['/', '/portfolio/', '/portfolio/kardef-group/', '/contact/', '/gdpr/']) {
    await page.goto(`${path}?utm_source=preview`);
    const canonical = `https://konupka.dev${path}`;
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title());
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', await page.title());
    expect(await page.locator('meta[property="og:description"]').getAttribute('content')).toBe(description);
    expect(await page.locator('meta[name="twitter:description"]').getAttribute('content')).toBe(description);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      await expect(page.locator(selector)).toHaveAttribute('content', 'https://konupka.dev/social-card.png');
    }
  }

  const image = await page.request.get('/social-card.png');
  expect(image.ok()).toBe(true);
  expect(image.headers()['content-type']).toMatch(/^image\/png\b/);
  const bytes = await image.body();
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200, 630]);
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', String(bytes.readUInt32BE(16)));
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', String(bytes.readUInt32BE(20)));
});

test('structured data describes the page and links the homepage to its person profile', async ({ page }) => {
  for (const [path, pageType] of [
    ['/', 'ProfilePage'],
    ['/portfolio/', 'CollectionPage'],
    ['/portfolio/kardef-group/', 'WebPage'],
    ['/contact/', 'ContactPage'],
  ]) {
    await page.goto(path);
    const markup = await page.locator('script[type="application/ld+json"]').textContent();
    const { '@graph': graph } = JSON.parse(markup ?? '');
    const canonical = `https://konupka.dev${path}`;
    expect(graph).toContainEqual(expect.objectContaining({
      '@type': pageType,
      url: canonical,
      isPartOf: { '@id': 'https://konupka.dev/#website' },
    }));

    if (path === '/') {
      expect(graph).toContainEqual(expect.objectContaining({
        '@type': 'WebSite',
        '@id': 'https://konupka.dev/#website',
      }));
      const profile = graph.find((entry: { '@type': string }) => entry['@type'] === 'ProfilePage');
      expect(graph).toContainEqual(expect.objectContaining({
        '@type': 'Person',
        '@id': profile.mainEntity['@id'],
        name: 'Jaromír Konůpka',
        jobTitle: 'Senior Angular Frontend Developer',
      }));
    } else {
      expect(graph).toHaveLength(1);
    }
  }

  await page.goto('/contact/success/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
});
