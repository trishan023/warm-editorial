import { defineConfig } from '@playwright/test';
// Locally you can point at an installed Chrome: CHROME_PATH=/usr/bin/google-chrome npm test
const executablePath = process.env.CHROME_PATH;
export default defineConfig({
  testDir: 'tests',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' } },
  // Until the CSS is final, missing visual baselines are written instead of failing (see README > Visual tests).
  updateSnapshots: process.env.WE_VISUAL_STRICT ? 'none' : 'missing',
  use: { launchOptions: { executablePath, args: ['--no-sandbox'] } },
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
});
