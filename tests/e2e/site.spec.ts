import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', heading: 'Senior Frontend Developer' },
  { path: '/portfolio/', heading: 'Portfolio' },
  { path: '/portfolio/kardef-group/', heading: 'B2B Food Supply Website' },
  { path: '/portfolio/czub/', heading: 'B2B E-commerce Platform' },
  { path: '/portfolio/siko/', heading: 'E-commerce Platform' },
  { path: '/portfolio/cohora/', heading: 'Customer Engagement Platform' },
  { path: '/portfolio/nedbank/', heading: 'Internet Banking Application' },
  { path: '/portfolio/booktickets/', heading: 'Event Ticketing Platform' },
  { path: '/portfolio/atos/', heading: 'Enterprise Solutions' },
  { path: '/contact/', heading: 'Get in Touch' },
  { path: '/gdpr/', heading: 'Privacy Policy' },
  { path: '/contact/success/', heading: 'Message sent!' },
];

for (const width of [320, 375, 390, 768, 1024, 1440]) {
  test(`pages fit a ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    for (const route of pages) {
      const response = await page.goto(route.path);
      expect(response?.status(), route.path).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
      const overflow = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(overflow.content, `${route.path} at ${width}px`).toBeLessThanOrEqual(overflow.viewport);
    }
    expect(errors).toEqual([]);
  });
}

for (const preference of ['light', 'dark'] as const) {
  test(`dark styling works with ${preference} system preference and JavaScript disabled`, async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: preference, javaScriptEnabled: false });
    const page = await context.newPage();
    for (const route of pages) {
      await page.goto(route.path);
      await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
      await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(9, 24, 39)');
      await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveCount(0);
    }
    await context.close();
  });
}

test('client links have sufficient contrast against their section', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('.client-list a');
  expect(await links.count()).toBeGreaterThan(0);
  for (const link of await links.all()) {
    await expect(link).toBeVisible();
    const contrast = await link.evaluate((element) => {
      const parseColor = (color: string) => color.match(/[\d.]+/g)!.slice(0, 3).map(Number);
      const luminance = (channels: number[]) => channels
        .map((channel) => channel / 255)
        .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
        .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
      const foreground = luminance(parseColor(getComputedStyle(element).color));
      const background = luminance(parseColor(getComputedStyle(document.documentElement).backgroundColor));
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    });
    expect(contrast, `${await link.innerText()} contrast`).toBeGreaterThanOrEqual(4.5);
  }
});

test('homepage and portfolio images load', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const route of ['/', '/portfolio/', '/portfolio/kardef-group/']) {
    await page.goto(route);
    const images = page.locator('main img');
    const count = await images.count();
    expect(count, `${route} has no images`).toBeGreaterThan(0);
    for (let index = 0; index < count; index++) {
      const image = images.nth(index);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0), {
        message: `${route}: image ${index + 1} failed to load`,
      }).toBe(true);
    }
  }
});

test('keyboard users can skip navigation and reach the contact form', async ({ page }) => {
  await page.goto('/contact/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
});

test('contact fields show keyboard focus', async ({ page }) => {
  await page.goto('/contact/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');

  for (const name of ['Name', 'Email', 'Message']) {
    await page.keyboard.press('Tab');
    const field = page.getByRole('textbox', { name, exact: true });
    await expect(field).toBeFocused();
    const outline = await field.evaluate((element) => ({
      style: getComputedStyle(element).outlineStyle,
      width: parseFloat(getComputedStyle(element).outlineWidth),
    }));
    expect(outline.style).not.toBe('none');
    expect(outline.width).toBeGreaterThanOrEqual(2);
  }
  await page.keyboard.press('Tab');
  await expect(page.getByRole('checkbox')).toBeFocused();
});


test('reduced motion avoids continuous homepage animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const motion = await page.locator('.hero-art img').evaluate((element) => ({
    duration: getComputedStyle(element).animationDuration,
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
  }));
  expect(parseFloat(motion.duration)).toBeLessThanOrEqual(0.001);
  expect(motion.scroll).toBe('auto');
});

test('homepage features requested projects and working calls to action', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('img', { name: 'Portrait of Jaromír Konůpka outdoors' })).toHaveAttribute('src', '/hero-portrait.webp');
  const work = page.getByRole('region', { name: 'Selected Work' });
  await expect(work.locator('h3')).toHaveText(['CZUB →', 'Siko →', 'KARDEF Group →']);
  for (const [name, path] of [['CZUB', '/portfolio/czub/'], ['Siko', '/portfolio/siko/'], ['KARDEF Group', '/portfolio/kardef-group/']]) {
    await expect(work.getByRole('link', { name })).toHaveAttribute('href', path);
  }
  await expect(page.getByRole('link', { name: 'View my work' })).toHaveAttribute('href', '/portfolio/');
  await expect(page.getByRole('link', { name: 'Get in touch' })).toHaveCount(2);
  await expect(page.getByRole('heading', { name: 'Expertise' })).toBeVisible();
});

test('portfolio cards link to all project details', async ({ page }) => {
  await page.goto('/portfolio/');
  const cards = page.locator('.projects-grid article');
  await expect(cards).toHaveCount(7);
  for (const card of await cards.all()) {
    const link = card.getByRole('heading', { level: 2 }).getByRole('link');
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^\/portfolio\/[^/]+\/$/);
    const response = await page.request.get(href!);
    expect(response.status(), href!).toBe(200);
  }
});

test('contact form requires its fields and consent', async ({ page }) => {
  await page.goto('/contact/');
  const form = page.locator('form[name="contact"]');
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
  await page.getByRole('textbox', { name: 'Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Email' }).fill('test@example.com');
  await page.getByRole('textbox', { name: 'Message' }).fill('Test message');
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(false);
  await page.getByRole('checkbox').check();
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(true);
});

test('long project website links remain visible on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/portfolio/nedbank/');
  const link = page.getByRole('link', { name: /secured\.nedbank\.com\.na/ });
  await link.focus();
  const bounds = await link.evaluate((element) => [...element.getClientRects()].map(({ left, right }) => ({ left, right })));
  expect(bounds.length).toBeGreaterThan(0);
  for (const { left, right } of bounds) {
    expect(left).toBeGreaterThanOrEqual(0);
    expect(right).toBeLessThanOrEqual(320);
  }
});

test('homepage client marks retain accessible project links and project tags align', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  for (const [name, path] of [['CZUB', '/portfolio/czub/'], ['Cohora', '/portfolio/cohora/'], ['Atos', '/portfolio/atos/'], ['Siko', '/portfolio/siko/']]) {
    await expect(page.getByRole('link', { name, exact: true }).first()).toHaveAttribute('href', path);
  }
  await expect(page.locator('.client-list img')).toHaveCount(3);
  const bottoms = await page.locator('.work-grid .project-tags').evaluateAll((tags) => tags.map((tag) => tag.getBoundingClientRect().bottom));
  expect(Math.max(...bottoms) - Math.min(...bottoms)).toBeLessThanOrEqual(1);
});

test('portfolio leads with featured commercial projects and the CV stays hidden', async ({ page }) => {
  await page.goto('/portfolio/');
  await expect(page.locator('.projects-grid article h2').allTextContents()).resolves.toEqual([
    'CZUB →', 'Siko →', 'KARDEF Group →', 'Cohora →', 'Nedbank →', 'BookTickets →', 'Atos →',
  ]);
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Download CV/ })).toHaveCount(0);
  const availability = 'Available immediately for freelance projects and B2B contracts.';
  await expect(page.getByText(availability, { exact: true }).first()).toBeVisible();
  await page.goto('/contact/');
  await expect(page.getByText(availability, { exact: false })).toBeVisible();
});
