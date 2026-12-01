import { test, expect, Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
import { ROOT } from './helpers';

const css = ['tokens.css', 'components.css'].map(f => fs.readFileSync(path.join(ROOT, 'packages/css', f), 'utf8')).join('\n');
const vanilla = fs.readFileSync(path.join(ROOT, 'packages/css/toast.js'), 'utf8');

async function behaviour(page: Page, show: (opts: object) => Promise<void>) {
  const count = () => page.locator('.we-toast').count();
  // neutral: gone after 4s
  await show({ message: 'Saved to your library', variant: 'success' });
  expect(await count()).toBe(1);
  await expect(page.locator('body')).toHaveClass(/has-toast/);
  await page.clock.runFor(3900); expect(await count()).toBe(1);
  await page.clock.runFor(200); expect(await count()).toBe(0);
  await expect(page.locator('body')).not.toHaveClass(/has-toast/);
  // error: never auto-dismisses
  await show({ message: 'Couldn’t save.', variant: 'error' });
  await page.clock.runFor(60_000); expect(await count()).toBe(1);
  await expect(page.locator('.we-toast')).toHaveAttribute('role', 'alert');
  await page.locator('.we-toast__action').click(); expect(await count()).toBe(0);
  await page.mouse.move(0, 0); // a new toast appearing under the cursor would count as hovered
  // focused: stays while focused, then resumes
  await show({ message: 'Saved', variant: 'success' });
  await page.clock.runFor(1000);
  await page.locator('.we-toast__action').focus();
  await page.clock.runFor(10_000); expect(await count()).toBe(1);
  await page.locator('#outside').focus();
  await page.clock.runFor(2900); expect(await count()).toBe(1);
  await page.clock.runFor(200); expect(await count()).toBe(0);
}

test('vanilla toast.js follows the auto-dismiss rules', async ({ page }) => {
  await page.clock.install();
  await page.setContent(`<style>${css}</style><button id="outside">x</button>`);
  await page.addScriptTag({ content: vanilla });
  await behaviour(page, async o => { await page.evaluate(o => (window as any).weToast({ ...o, action: { label: 'Retry' } }), o); });
});

test('React <ToastProvider>/useToast follows the auto-dismiss rules', async ({ page }) => {
  const out = await build({
    stdin: { contents: `
      import * as React from 'react'; import { createRoot } from 'react-dom/client'; import { flushSync } from 'react-dom';
      import { ToastProvider, useToast } from './packages/react/dist/index.js';
      function Bridge() { const t = useToast(); (window as any).show = (o: any) => t.show({ ...o, action: { label: 'Retry', onClick() {} } }); return null; }
      const root = createRoot(document.getElementById('app')!);
      flushSync(() => root.render(<ToastProvider><Bridge /></ToastProvider>));`, loader: 'tsx', resolveDir: ROOT },
    bundle: true, write: false, format: 'iife', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  });
  await page.clock.install();
  await page.setContent(`<style>${css}</style><button id="outside">x</button><div id="app"></div><script>${out.outputFiles[0].text}</script>`);
  await page.waitForFunction(() => typeof (window as any).show === 'function');
  await behaviour(page, async o => { await page.evaluate(o => (window as any).show(o), o); await page.locator('.we-toast').last().waitFor(); });
});
