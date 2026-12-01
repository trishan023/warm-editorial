import { test, expect } from '@playwright/test';
import { fileUrl } from './helpers';
// Visual regression for the reference page at 390 and 1280, light and dark.
// Baselines live in tests/__screenshots__/. Refresh them with: npm run test:update
for (const width of [390, 1280]) for (const theme of ['light', 'dark']) {
  test(`components.html ${width} ${theme}`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 800 }, deviceScaleFactor: 1, colorScheme: theme as 'light' | 'dark' });
    const page = await ctx.newPage();
    await page.goto(fileUrl(`docs/components.html?theme=${theme}`));
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`components-${width}-${theme}.png`, { fullPage: true });
    await ctx.close();
  });
}
