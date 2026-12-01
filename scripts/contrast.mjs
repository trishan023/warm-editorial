#!/usr/bin/env node
// WCAG 2.x contrast check of the main text/control pairs, from packages/tokens/tokens.json. Exits 1 on a failure.
import fs from 'node:fs';
const tree = JSON.parse(fs.readFileSync(new URL('../packages/tokens/tokens.json', import.meta.url), 'utf8'));
const themes = { light: {}, dark: {} };
for (const [g, toks] of Object.entries(tree)) if (!g.startsWith('$')) for (const [n, t] of Object.entries(toks)) {
  themes.light[n] = t.$value; themes.dark[n] = t.$extensions?.['we.dark'] ?? t.$value; }
const L = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0); };
const cr = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const pairs = [ // [fg, bg, minimum]
  ...['ink', 'ink-2', 'ink-3', 'accent-ink', 'success', 'warning', 'error', 'info'].flatMap(f => ['bg', 'surface'].map(b => [f, b, 4.5])),
  ['on-primary', 'primary', 4.5], ['on-accent', 'accent-strong', 4.5], ['ink-inverse', 'ink', 4.5],
  ['line-field', 'bg', 3], ['line-field', 'surface', 3], ['focus', 'bg', 3], ['accent', 'bg', 3],
];
let fail = 0;
for (const [name, t] of Object.entries(themes)) { console.log(`## ${name}`);
  for (const [f, b, min] of pairs) { const r = cr(t[f], t[b]); const ok = r >= min; if (!ok) fail++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${f} on ${b}: ${r.toFixed(2)}:1 (min ${min})`); } }
process.exit(fail ? 1 : 0);
