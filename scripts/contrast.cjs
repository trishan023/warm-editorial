// Copied from the design source by sync-from-source.mjs (paths adjusted). Do not edit here.
// Reads tokens.css and prints WCAG 2.x contrast for every text/UI pair, both themes.
// Usage: npm run contrast   (exit code 1 if any pair is below its minimum)
const fs = require('fs');
const css = fs.readFileSync(__dirname + '/../packages/css/tokens.css', 'utf8');
const grab = re => { const o = {}; for (const m of css.match(re)[1].matchAll(/--we-([\w-]+):\s*(#[0-9A-Fa-f]{6})\b/g)) o[m[1]] = m[2]; return o; };
const themes = { light: grab(/:root, \[data-theme="light"\] \{([\s\S]*?)\n\}/), dark: grab(/\[data-theme="dark"\] \{([\s\S]*?)\n\}/) };
const L = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const cr = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const pairs = [ // [fg, bg, min]
  ...['ink', 'ink-2', 'ink-3', 'accent-ink', 'success', 'warning', 'error', 'info'].flatMap(f => ['bg', 'surface', 'sunken', 'raised'].map(b => [f, b, 4.5])),
  ['on-primary', 'primary', 4.5], ['on-accent', 'accent-strong', 4.5], ['toast-fg', 'toast-bg', 4.5],
  ['accent-ink', 'accent-soft', 4.5], ['ink', 'accent-soft', 4.5], ['success', 'success-soft', 4.5], ['warning', 'warning-soft', 4.5], ['error', 'error-soft', 4.5], ['info', 'info-soft', 4.5],
  ['avatar-fg', 'avatar-bg', 4.5],
  ['line-field', 'bg', 3], ['line-field', 'surface', 3], ['accent', 'bg', 3], ['accent', 'sunken', 3], ['focus', 'bg', 3], ['toast-ok', 'toast-bg', 3], ['toast-err', 'toast-bg', 3],
];
let fail = 0;
for (const [n, t] of Object.entries(themes)) {
  console.log(`\n## ${n}`);
  for (const [f, b, min] of pairs) { if (!t[f] || !t[b]) continue; const r = cr(t[f], t[b]); const ok = r >= min; if (!ok) fail++;
    console.log(`${ok ? ' ' : '✗'} ${f.padEnd(12)} on ${b.padEnd(14)} ${r.toFixed(2)}:1  (min ${min})`); }
}
console.log(fail ? `\n${fail} pair(s) below minimum` : '\nall pairs pass'); process.exit(fail ? 1 : 0);
