import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', heading: 'Jaromir Konupka' },
  { path: '/portfolio/', heading: 'Portfolio' },
  { path: '/portfolio/kardef-group/', heading: 'B2B Food Supply Website' },
  { path: '/contact/', heading: 'Get in Touch' },
  { path: '/gdpr/', heading: 'Privacy Policy' },
  { path: '/contact/success/', heading: 'Message sent!' },
];

for (const width of [320, 375, 1440]) {
  test(`pages fit a ${width}px viewport in both themes`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    for (const theme of ['light', 'dark']) {
      await page.evaluate((value) => localStorage.setItem('theme', value), theme);
      for (const route of pages) {
        const response = await page.goto(route.path);
        expect(response?.status(), route.path).toBe(200);
        await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
        await expect(page.locator('html')).toHaveClass(theme === 'dark' ? /\bdark\b/ : /^(?!.*\bdark\b).*$/);
        const overflow = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth,
        }));
        expect(overflow.content, `${route.path} (${theme}, ${width}px) overflows horizontally`).toBeLessThanOrEqual(overflow.viewport);
      }
    }
    expect(errors).toEqual([]);
  });
}

test('theme preference persists after navigation and reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Dark theme' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');
});

for (const theme of ['light', 'dark'] as const) {
  test(`client links remain readable in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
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
        const background = luminance(parseColor(getComputedStyle(element.closest('section')!).backgroundColor));
        return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
      });
      expect(contrast, `${await link.innerText()} contrast`).toBeGreaterThanOrEqual(4.5);
    }
  });
}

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

for (const theme of ['light', 'dark']) {
  test(`contact fields show keyboard focus in ${theme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme as 'light' | 'dark' });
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
}

test('reduced motion stops the continuous profile animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const animation = await page.locator('.profile-image').evaluate((element) => ({
    duration: getComputedStyle(element).animationDuration,
    iterations: getComputedStyle(element).animationIterationCount,
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
  }));
  expect(parseFloat(animation.duration)).toBeLessThanOrEqual(0.001);
  expect(animation.iterations).toBe('1');
  expect(animation.scroll).toBe('auto');
});
