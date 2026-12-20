import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = ['/', '/portfolio/', '/portfolio/kardef-group/', '/contact/', '/gdpr/', '/contact/success/'];

for (const theme of ['light', 'dark'] as const) {
  for (const width of [320, 1440]) {
    for (const route of routes) {
      test(`automated accessibility: ${route} (${theme}, ${width}px)`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        const { violations, incomplete } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();
        const needsReview = incomplete.filter((result) => result.id === 'color-contrast');
        if (needsReview.length) {
          await testInfo.attach('contrast-needs-manual-review', {
            body: JSON.stringify(needsReview, null, 2),
            contentType: 'application/json',
          });
        }
        const findings = violations.map((violation) => ({
          rule: violation.id,
          impact: violation.impact,
          targets: violation.nodes.map((node) => node.target),
        }));
        expect(findings).toEqual([]);
      });
    }
  }
}
