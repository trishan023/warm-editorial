import { defineConfig } from '@playwright/test';
// Locally you can point at an installed Chrome: CHROME_PATH=/usr/bin/google-chrome npm test
const executablePath = process.env.CHROME_PATH;
export default defineConfig({
  testDir: 'tests',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' } },
  webServer: { command: 'node scripts/serve.mjs', url: 'http://localhost:4173/', reuseExistingServer: !process.env.CI },
  use: { baseURL: 'http://localhost:4173/', launchOptions: { executablePath, args: ['--no-sandbox'] } },
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
});
