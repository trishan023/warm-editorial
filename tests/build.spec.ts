import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, fileUrl } from './helpers';

test('components.css rebuilt from src/ is byte-identical to the source file', () => {
  const built = fs.readFileSync(path.join(ROOT, 'packages/css/components.css'), 'utf8');
  const source = fs.readFileSync(path.join(ROOT, 'tests/fixtures/source-components.css'), 'utf8');
  expect(built).toBe(source);
});

// Generated tokens.css must resolve every --we-* variable to the same value as the source tokens.css,
// in light, dark, OS-dark (no attribute) and reduced-motion.
const cases: { name: string; theme?: string; colorScheme: 'light' | 'dark'; reducedMotion?: 'reduce'; contrast?: 'more'; dpr?: number }[] = [
  { name: 'more contrast, dark', theme: 'dark', colorScheme: 'dark', contrast: 'more' },
  { name: 'retina hairline', colorScheme: 'light', dpr: 2 },
  { name: 'light attr', theme: 'light', colorScheme: 'dark' },
  { name: 'dark attr', theme: 'dark', colorScheme: 'light' },
  { name: 'os light', colorScheme: 'light' },
  { name: 'os dark', colorScheme: 'dark' },
  { name: 'reduced motion', colorScheme: 'light', reducedMotion: 'reduce' },
];
for (const c of cases) test(`generated tokens match source: ${c.name}`, async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: c.colorScheme, reducedMotion: c.reducedMotion ?? 'no-preference', contrast: c.contrast ?? 'no-preference', deviceScaleFactor: c.dpr ?? 1 });
  const page = await ctx.newPage();
  const read = async (cssFile: string) => {
    const css = fs.readFileSync(path.join(ROOT, cssFile), 'utf8');
    await page.setContent(`<html${c.theme ? ` data-theme="${c.theme}"` : ''}><head><style>${css}</style></head><body></body></html>`);
    return page.evaluate(() => {
      const names = new Set<string>();
      for (const sheet of Array.from(document.styleSheets)) {
        const walk = (rules: CSSRuleList) => { for (const r of Array.from(rules)) {
          if ('cssRules' in r && (r as CSSGroupingRule).cssRules) walk((r as CSSGroupingRule).cssRules);
          if ('style' in r) for (const p of Array.from((r as CSSStyleRule).style)) if (p.startsWith('--we-')) names.add(p);
        } };
        walk(sheet.cssRules);
      }
      const cs = getComputedStyle(document.documentElement);
      return Object.fromEntries([...names].sort().map(n => [n, cs.getPropertyValue(n).trim().replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ').replace(/(^|[\s(,\/])\.(\d)/g, '$10.$2')]).concat([['color-scheme', cs.colorScheme]]));
    });
  };
  const source = await read('tests/fixtures/source-tokens.css');
  const generated = await read('packages/css/tokens.css');
  expect(Object.keys(source).length).toBeGreaterThan(80);
  expect(generated).toEqual(source);
  await ctx.close();
});

for (const pageName of ['components', 'sample']) test(`docs/${pageName}.html loads fonts and CSS with no errors`, async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) errors.push(`${r.status()} ${r.url()}`); });
  page.on('requestfailed', r => errors.push('failed: ' + r.url()));
  await page.goto((`/docs/${pageName}.html`));
  await page.evaluate(() => document.fonts.ready);
  const families = await page.evaluate(() => [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/"/g, '')))].sort());
  // sample.html never uses mono text, so the browser never fetches that font there
  expect(families).toEqual(pageName === 'sample' ? ['DM Sans', 'Source Serif 4'] : ['DM Sans', 'JetBrains Mono', 'Source Serif 4']);
  const bg = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--we-bg').trim());
  expect(bg).not.toBe('');
  expect(errors).toEqual([]);
});
