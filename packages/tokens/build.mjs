#!/usr/bin/env node
// tokens.json (DTCG) -> dist/tokens.css, dist/tokens.js, dist/tokens.d.ts, dist/tailwind-preset.cjs, dist/shadcn.css
// Zero-dependency on purpose (a Style Dictionary drop-in can replace it later; outputs are the contract).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const tree = JSON.parse(fs.readFileSync(path.join(HERE, 'tokens.json'), 'utf8'));
const DIST = path.join(HERE, 'dist'); fs.mkdirSync(DIST, { recursive: true });

const base = [], themed = [];
for (const [group, toks] of Object.entries(tree)) { if (group.startsWith('$')) continue;
  for (const [name, t] of Object.entries(toks)) (t.$extensions?.['we.dark'] !== undefined ? themed : base).push({ group, name, ...t }); }
const line = (t, v = t.$value, desc = t.$description) => `  --we-${t.name}: ${v};${desc ? ` /* ${desc} */` : ''}`;
const dark = t => t.$extensions['we.dark'];
const banner = '/* Warm Editorial tokens. GENERATED from packages/tokens/tokens.json by build.mjs. Do not edit. */\n';

// Extra @media overrides from tokens.json $extensions["we.media"] (hairline, reduced motion/transparency, more contrast).
// Emitted after the theme blocks so they win over them.
const byQuery = [];
for (const m of tree.$extensions?.['we.media'] ?? []) {
  let q = byQuery.find(x => x.query === m.query); if (!q) byQuery.push(q = { query: m.query, rules: [] });
  q.rules.push(`  ${m.selector} { ${Object.entries(m.tokens).map(([k, v]) => `--we-${k}: ${v};`).join(' ')} }`);
}
const media = byQuery.map(q => `@media ${q.query} {\n${q.rules.join('\n')}\n}`).join('\n');

const css = banner + `
:root {
${base.map(t => line(t)).join('\n')}
}

/* Light (default) */
:root, [data-theme="light"] {
  color-scheme: light;
${themed.map(t => line(t)).join('\n')}
}

/* Dark */
[data-theme="dark"] {
  color-scheme: dark;
${themed.map(t => line(t, dark(t), null)).join('\n')}
}

/* Follow the OS when no explicit theme is set */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${themed.map(t => '  ' + line(t, dark(t), null)).join('\n')}
  }
}

${media}
`;
fs.writeFileSync(path.join(DIST, 'tokens.css'), css);

// JS / TS: raw values plus var() references
const obj = { base: {}, light: {}, dark: {} };
for (const t of base) obj.base[t.name] = t.$value;
for (const t of themed) { obj.light[t.name] = t.$value; obj.dark[t.name] = dark(t); }
const vars = Object.fromEntries([...base, ...themed].map(t => [t.name, `var(--we-${t.name})`]));
fs.writeFileSync(path.join(DIST, 'tokens.js'), `// GENERATED. Do not edit.\nexport const tokens = ${JSON.stringify(obj, null, 2)};\nexport const vars = ${JSON.stringify(vars, null, 2)};\nexport default tokens;\n`);
fs.writeFileSync(path.join(DIST, 'tokens.cjs'), `// GENERATED. Do not edit.\nconst tokens = ${JSON.stringify(obj)};\nconst vars = ${JSON.stringify(vars)};\nmodule.exports = { tokens, vars, default: tokens };\n`);
const keys = a => a.map(t => JSON.stringify(t.name)).join(' | ');
fs.writeFileSync(path.join(DIST, 'tokens.d.ts'), `// GENERATED. Do not edit.
export type BaseToken = ${keys(base)};
export type ThemedToken = ${keys(themed)};
export type TokenName = BaseToken | ThemedToken;
export declare const tokens: { base: Record<BaseToken, string>; light: Record<ThemedToken, string>; dark: Record<ThemedToken, string> };
export declare const vars: Record<TokenName, string>;
export default tokens;
`);

// Tailwind preset (v3 config; v4 users import shadcn.css instead). Reads CSS variables so data-theme still switches themes.
const v = n => `var(--we-${n})`;
const preset = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: { extend: {
    colors: {
      background: v('bg'), foreground: v('ink'),
      card: { DEFAULT: v('surface'), foreground: v('ink') },
      popover: { DEFAULT: v('raised'), foreground: v('ink') },
      muted: { DEFAULT: v('sunken'), foreground: v('ink-3') },
      primary: { DEFAULT: v('primary'), foreground: v('on-primary') },
      secondary: { DEFAULT: v('sunken'), foreground: v('ink') },
      accent: { DEFAULT: v('accent-soft'), foreground: v('accent-ink') },
      destructive: { DEFAULT: v('error'), foreground: v('surface') },
      border: v('line'), input: v('line-field'), ring: v('focus'),
      clay: { DEFAULT: v('accent'), strong: v('accent-strong'), ink: v('accent-ink'), soft: v('accent-soft') },
      ink: { DEFAULT: v('ink'), 2: v('ink-2'), 3: v('ink-3') },
      success: { DEFAULT: v('success'), soft: v('success-soft') },
      warning: { DEFAULT: v('warning'), soft: v('warning-soft') },
      info: { DEFAULT: v('info'), soft: v('info-soft') },
      hue: Object.fromEntries(base.filter(t => t.group === 'palette').map(t => [t.name.replace('hue-', ''), v(t.name)])),
    },
    fontFamily: { serif: v('font-serif'), sans: v('font-sans'), mono: v('font-mono') },
    borderRadius: { xs: v('radius-xs'), sm: v('radius-sm'), md: v('radius-md'), lg: v('radius-lg'), xl: v('radius-xl') },
    boxShadow: { sm: v('shadow-sm'), md: v('shadow-md'), lg: v('shadow-lg') },
    transitionTimingFunction: { out: v('ease-out'), rise: v('ease-rise'), 'in-out': v('ease-in-out') },
    transitionDuration: { fast: v('dur-fast'), base: v('dur-base'), slow: v('dur-slow') },
  } },
};
fs.writeFileSync(path.join(DIST, 'tailwind-preset.cjs'), `// GENERATED from tokens.json. Do not edit.\n// Usage (tailwind.config.js): presets: [require('warm-editorial/tailwind-preset')]\nmodule.exports = ${JSON.stringify(preset, null, 2)};\n`);

// shadcn CSS variables + Tailwind v4 @theme mapping
const shadcn = { background: 'bg', foreground: 'ink', card: 'surface', 'card-foreground': 'ink', popover: 'raised', 'popover-foreground': 'ink',
  primary: 'primary', 'primary-foreground': 'on-primary', secondary: 'sunken', 'secondary-foreground': 'ink', muted: 'sunken', 'muted-foreground': 'ink-3',
  accent: 'accent-soft', 'accent-foreground': 'accent-ink', destructive: 'error', 'destructive-foreground': 'surface', border: 'line', input: 'line-field', ring: 'focus' };
const shadcnCss = `/* Warm Editorial -> shadcn/ui variables. GENERATED. Import after tokens.css (or warm-editorial/css).
   shadcn components read these; they point at --we-* so data-theme="dark" switches them too. */
:root {
${Object.entries(shadcn).map(([k, t]) => `  --${k}: var(--we-${t});`).join('\n')}
  --radius: var(--we-radius-sm);
}

/* Tailwind v4: expose them as utilities (bg-background, text-clay-ink, font-serif, rounded-lg ...) */
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
@theme inline {
${Object.keys(shadcn).map(k => `  --color-${k}: var(--${k});`).join('\n')}
  --color-clay: var(--we-accent);
  --color-clay-strong: var(--we-accent-strong);
  --color-clay-ink: var(--we-accent-ink);
  --color-clay-soft: var(--we-accent-soft);
  --font-serif: var(--we-font-serif);
  --font-sans: var(--we-font-sans);
  --font-mono: var(--we-font-mono);
  --radius-xs: var(--we-radius-xs);
  --radius-sm: var(--we-radius-sm);
  --radius-md: var(--we-radius-md);
  --radius-lg: var(--we-radius-lg);
  --radius-xl: var(--we-radius-xl);
}
`;
fs.writeFileSync(path.join(DIST, 'shadcn.css'), shadcnCss);
console.log(`tokens: ${base.length} base + ${themed.length} themed -> ${path.relative(process.cwd(), DIST)}`);
