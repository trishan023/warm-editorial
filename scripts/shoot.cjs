// Copied from the design source by sync-from-source.mjs (paths adjusted). Do not edit here.
// Screenshots + automated checks for Warm Editorial.
// Usage: node shoot.js            (all)    node shoot.js sample   (one page)
const fs = require('fs');
const pw = require('@playwright/test');
const path = require('path');
const D = path.join(__dirname, '../docs/');
const OUT = process.env.WE_SHOTS || path.join(__dirname, '../shots/');
fs.mkdirSync(OUT, { recursive: true });

// 1. Token parity: the explicit dark block and the OS-follow dark block must match.
const t = fs.readFileSync(path.join(__dirname, '../packages/css/tokens.css'), 'utf8');
const block = re => Object.fromEntries([...(t.match(re)[1].matchAll(/(--we-[\w-]+):\s*([^;]+);/g))].map(m => [m[1], m[2].trim()]));
const a = block(/\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/), b = block(/:root:not\(\[data-theme="light"\]\)\s*\{([\s\S]*?)\n  \}/);
const diff = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => a[k] !== b[k]);
console.log(diff.length ? 'TOKEN PARITY FAIL ' + diff.join(',') : 'token parity ok (' + Object.keys(a).length + ' dark tokens)');

const shots = [
  // [page, query, width, height, fullPage, file]
  ['sample', '', 390, 844, false, 'sample-390'],
  ['sample', '&state=saved', 390, 844, false, 'sample-390-saved', true],
  ['sample', '', 1280, 800, false, 'sample-1280'],
  ['sample', '&state=saved', 1280, 800, false, 'sample-1280-saved'],
  ['components', '', 390, 844, true, 'components-390'],
  ['components', '', 1280, 800, true, 'components-1280'],
];
const only = process.argv[2];
(async () => {
  const br = await pw.chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  for (const [page, q, w, h, full, name, scrollEnd] of shots) {
    if (only && page !== only) continue;
    for (const theme of ['light', 'dark']) {
      const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: w < 500, hasTouch: w < 500, colorScheme: theme });
      const p = await ctx.newPage(); const errs = [];
      p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { const x = m.text(); if (m.type() === 'error' && !/CORS policy|ERR_FAILED/.test(x)) errs.push(x); }); // file:// blocks font preloads; fine over http
      await p.goto((process.env.WE_BASE_URL ? `${process.env.WE_BASE_URL}docs/${page}.html?theme=${theme}${q}` : `file://${D}${page}.html?theme=${theme}${q}`));
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
      if (scrollEnd) { await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(300); }
      // Checks run BEFORE the screenshot: a full-page capture resizes the page and can reset touch emulation.
      const coarse = await p.evaluate(() => matchMedia('(pointer: coarse)').matches);
      const chk = await p.evaluate(() => {
        const vw = innerWidth, out = { overflow: [], small: [] };
        for (const e of document.querySelectorAll('body *')) {
          const r = e.getBoundingClientRect(); if (!r.width) continue;
          if (r.right > vw + 1 && !e.closest('.we-frame')) out.overflow.push(e.className || e.tagName);
          if (e.matches('a,button,input,select,textarea,[role=tab]') && !e.closest('.we-frame') && innerWidth < 500) {
            // effective hit area includes ::before/::after expansion
            let hw = r.width, hh = r.height;
            for (const ps of ['::after', '::before']) { const s = getComputedStyle(e, ps); if (s.content !== 'none' && s.position === 'absolute') { const it = parseFloat(s.top), il = parseFloat(s.left); if (!isNaN(it) && it < 0) hh = Math.max(hh, r.height - 2 * it); if (!isNaN(il) && il < 0) hw = Math.max(hw, r.width - 2 * il); } }
            const lbl = e.closest('label'); if (lbl) { const lr = lbl.getBoundingClientRect(); hw = Math.max(hw, lr.width); hh = Math.max(hh, lr.height); }
            if (e.matches('.is-active') || e.closest('.we-prose,.we-alert,.we-link') || e.classList.contains('we-link')) continue;
            if (hh < 43.5 || hw < 43.5) out.small.push(`${e.tagName}.${e.className}:${Math.round(hw)}x${Math.round(hh)}`);
          }
        }
        out.overflow = [...new Set(out.overflow)].slice(0, 6); out.small = [...new Set(out.small)].slice(0, 10);
        return out;
      });
      const file = `${name}-${theme}.png`;
      await p.screenshot({ path: OUT + file, fullPage: full });
      console.log(file, JSON.stringify(chk), w < 500 ? 'coarse:' + coarse : '', errs.length ? 'ERR ' + errs.join(';') : '');
      await ctx.close();
    }
  }
  // 2. 200% text: no horizontal overflow at 390
  for (const page of ['sample', 'components']) {
    if (only && page !== only) continue;
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    await p.goto((process.env.WE_BASE_URL ? `${process.env.WE_BASE_URL}docs/${page}.html?theme=light` : `file://${D}${page}.html?theme=light`));
    await p.addStyleTag({ content: 'html{font-size:200%!important}' });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    const ov = await p.evaluate(() => [...new Set([...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.we-frame'); }).map(e => e.className || e.tagName))].slice(0, 8));
    await p.screenshot({ path: `${OUT}text-200-${page}-390.png` });
    console.log(`200% text ${page}:`, ov.length ? 'OVERFLOW ' + JSON.stringify(ov) : 'ok');
    await ctx.close();
  }
  await br.close();
})();
