#!/usr/bin/env node
// Re-copy the design-system source files into this repo.
// Usage: node scripts/sync-from-source.mjs [sourceDir]
// Default sourceDir: $WE_SOURCE or /workspace/design-systems/warm-editorial
// Safe to re-run any time: it overwrites the copied files and regenerates tokens.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.resolve(process.argv[2] || process.env.WE_SOURCE || '/workspace/design-systems/warm-editorial');
const need = ['tokens.css', 'components.css', 'fonts.css', 'icons.js', 'components.html', 'sample.html', 'DESIGN-SYSTEM.md'];
for (const f of need) if (!fs.existsSync(path.join(SRC, f))) { console.error(`missing ${f} in ${SRC}`); process.exit(1); }
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const write = (rel, data) => { const p = path.join(ROOT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); console.log('  wrote', rel); };
// Optional local-only text replacements (scripts/local/ is gitignored), for wording that must not ship.
const scrubFile = path.join(ROOT, 'scripts/local/scrub.json');
const scrub = fs.existsSync(scrubFile) ? JSON.parse(fs.readFileSync(scrubFile, 'utf8')) : {};
const applyScrub = (file, text) => { for (const [from, to] of scrub[file] || []) text = text.split(from).join(to); return text; };

// 1. Fonts: woff2 files + fonts.css (unchanged)
// (licence files OFL-*.txt in packages/css/fonts are kept; only woff2 files are replaced)
fs.mkdirSync(path.join(ROOT, 'packages/css/fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'packages/css/fonts')).filter(f => f.endsWith('.woff2'))) fs.rmSync(path.join(ROOT, 'packages/css/fonts', f));
for (const f of fs.readdirSync(path.join(SRC, 'fonts')).filter(f => f.endsWith('.woff2')))
  write(`packages/css/fonts/${f}`, fs.readFileSync(path.join(SRC, 'fonts', f)));
write('packages/css/fonts.css', read('fonts.css'));
write('packages/css/icons.js', read('icons.js'));

// 2. Tokens: tokens.css -> DTCG tokens.json (source of truth from here on).
//    The original is kept as a fixture so the tests can prove the generated CSS matches it.
const tokCss = read('tokens.css');
write('tests/fixtures/source-tokens.css', tokCss);
write('packages/tokens/tokens.json', JSON.stringify(cssToDtcg(tokCss), null, 2) + '\n');

// 3. Components: split per component into packages/css/src/ (build.mjs concatenates them back).
const comp = read('components.css');
write('tests/fixtures/source-components.css', comp);
fs.rmSync(path.join(ROOT, 'packages/css/src'), { recursive: true, force: true });
const parts = comp.split(/(?=^\/\* ---- )/m);
parts.forEach((chunk, i) => {
  const m = chunk.match(/^\/\* ---- ([^-*]+?)\s*[-(\/*]/);
  const slug = i === 0 ? 'header' : (m ? m[1] : `part${i}`).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  write(`packages/css/src/${String(i).padStart(2, '0')}-${slug}.css`, chunk);
});

// 3b. Checks from the design source: contrast.js and shoot.js, re-pointed at the packaged files.
if (fs.existsSync(path.join(SRC, 'research/contrast.js')))
  write('scripts/contrast.cjs', '// Copied from the design source by sync-from-source.mjs (paths adjusted). Do not edit here.\n' +
    read('research/contrast.js').replace("__dirname + '/../tokens.css'", "__dirname + '/../packages/css/tokens.css'").replace('node research/contrast.js', 'npm run contrast'));
if (fs.existsSync(path.join(SRC, 'shoot.js')))
  write('scripts/shoot.cjs', '// Copied from the design source by sync-from-source.mjs (paths adjusted). Do not edit here.\n' +
    read('shoot.js')
      .replace(/require\('[^']*playwright-core[^']*'\)/, "require('@playwright/test')")
      .replace("const D = __dirname + '/';", "const path = require('path');\nconst D = path.join(__dirname, '../docs/');\nconst OUT = process.env.WE_SHOTS || path.join(__dirname, '../shots/');\nfs.mkdirSync(OUT, { recursive: true });")
      .replace("fs.readFileSync(D + 'tokens.css', 'utf8')", "fs.readFileSync(path.join(__dirname, '../packages/css/tokens.css'), 'utf8')")
      .replace("executablePath: '/usr/bin/google-chrome', ", "executablePath: process.env.CHROME_PATH || undefined, ")
      .replace("`file://${D}${page}.html?theme=${theme}${q}`", "(process.env.WE_BASE_URL ? `${process.env.WE_BASE_URL}docs/${page}.html?theme=${theme}${q}` : `file://${D}${page}.html?theme=${theme}${q}`)")
      .replace("`file://${D}${page}.html?theme=light`", "(process.env.WE_BASE_URL ? `${process.env.WE_BASE_URL}docs/${page}.html?theme=light` : `file://${D}${page}.html?theme=light`)")
      .replace(/const file = `screenshots\//, 'const file = `')
      // Run the checks before the full-page screenshot: a mobile fullPage capture resets touch/pointer emulation,
      // which made (pointer: coarse) rules look unapplied.
      .replace("      await p.screenshot({ path: D + file, fullPage: full });\n", "")
      .replace("      console.log(file, JSON.stringify(chk)", "      await p.screenshot({ path: OUT + file, fullPage: full });\n      console.log(file, JSON.stringify(chk)")
      .replace("path: `${D}screenshots/text-200-", "path: `${OUT}text-200-"));

// 4. Docs: reference + sample page, pointed at the packaged CSS.
const fixPaths = html => html
  .replace(/href="(fonts|tokens|components)\.css"/g, (_, n) => `href="../packages/css/${n === 'tokens' ? 'tokens' : n}.css"`)
  .replace(/href="fonts\//g, 'href="../packages/css/fonts/')
  .replace(/src="icons\.js"/g, 'src="../packages/css/icons.js"')
  .replace(/<\/body>/, '<script src="../packages/css/toast.js"></script>\n</body>');
write('docs/components.html', fixPaths(applyScrub('components.html', read('components.html'))));
write('docs/sample.html', fixPaths(applyScrub('sample.html', read('sample.html'))));
const repoNote = '\n> **In this repo:** the file table below describes the design source folder. Here, `tokens.css` is generated from `packages/tokens/tokens.json`, the CSS lives in `packages/css/`, `shoot.js` runs as `npm run shoot` and `research/contrast.js` as `npm run contrast`. See the [README](../README.md) for install and usage.\n';
write('docs/DESIGN-SYSTEM.md', applyScrub('DESIGN-SYSTEM.md', read('DESIGN-SYSTEM.md')).replace(/^(# .*\n)/, `$1${repoNote}`));
// Optional local-only banned-word guard (one word per line in scripts/local/banned.txt).
const bannedFile = path.join(ROOT, 'scripts/local/banned.txt');
if (fs.existsSync(bannedFile)) {
  const words = fs.readFileSync(bannedFile, 'utf8').split('\n').map(w => w.trim()).filter(Boolean);
  const hits = [];
  for (const rel of ['docs', 'packages', 'tests/fixtures']) walk(path.join(ROOT, rel), f => {
    if (/\.(woff2|png)$/.test(f) || f.includes('node_modules')) return;
    const t = fs.readFileSync(f, 'utf8').toLowerCase();
    for (const w of words) if (t.includes(w.toLowerCase())) hits.push(`${path.relative(ROOT, f)}: ${w}`);
  });
  if (hits.length) { console.error('Banned words found:\n  ' + hits.join('\n  ')); process.exit(2); }
}
console.log(`synced from ${SRC}. Next: npm run build && npm test`);

function walk(dir, fn) { if (!fs.existsSync(dir)) return; for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); e.isDirectory() ? walk(p, fn) : fn(p); } }

function cssToDtcg(css) {
  const block = sel => { const i = css.indexOf(sel + ' {'); if (i < 0) throw new Error('no block ' + sel); return css.slice(i, css.indexOf('\n}', i)); };
  const parse = b => { const out = []; for (const line of b.split('\n')) {
      const r = /--we-([a-z0-9-]+):\s*([^;]+);/g; let mm; const toks = []; while ((mm = r.exec(line))) toks.push([mm[1], mm[2].trim()]);
      const cm = line.match(/\/\*\s*(.*?)\s*\*\//);
      toks.forEach((t, k) => out.push({ name: t[0], value: t[1], desc: k === toks.length - 1 && cm ? cm[1] : undefined })); }
    return out; };
  const base = parse(block(':root').split(/\/\* ---- Light/)[0]);
  const light = parse(block(':root, [data-theme="light"]'));
  const dark = Object.fromEntries(parse(block('[data-theme="dark"]')).map(t => [t.name, t.value]));
  const cat = n => /^font-/.test(n) ? 'font' : /^(text|leading|track|weight)-/.test(n) ? 'type' : /^(space-|gutter|reading|container)/.test(n) ? 'space'
    : /^radius/.test(n) ? 'radius' : /^(ease|dur)-/.test(n) ? 'motion' : /^hue-/.test(n) ? 'palette' : /^(shadow|focus-ring)/.test(n) ? 'elevation' : 'color';
  const type = (n, v) => /^#|^rgb/.test(v) ? 'color' : /^font-/.test(n) ? 'fontFamily' : /^weight/.test(n) ? 'fontWeight' : /^cubic/.test(v) ? 'cubicBezier'
    : /ms$/.test(v) ? 'duration' : /^(shadow|focus-ring)/.test(n) ? 'shadow' : /^leading/.test(n) ? 'number' : 'dimension';
  const tree = { $description: 'Warm Editorial design tokens (DTCG format). Each token becomes the CSS variable --we-{name}. Themed tokens carry their dark-theme value in $extensions["we.dark"]. Generated by scripts/sync-from-source.mjs; after that, edit here.' };
  for (const t of [...base, ...light]) { const c = cat(t.name); tree[c] ??= {};
    const tok = { $type: type(t.name, t.value), $value: t.value }; if (t.desc) tok.$description = t.desc;
    if (light.includes(t)) { if (dark[t.name] === undefined) throw new Error('no dark value for ' + t.name); tok.$extensions = { 'we.dark': dark[t.name] }; }
    tree[c][t.name] = tok; }
  const extra = Object.keys(dark).filter(k => !light.some(t => t.name === k));
  if (extra.length) throw new Error('dark-only tokens: ' + extra);
  // Other top-level @media overrides (hairline on retina, reduced motion/transparency, more contrast), kept in order.
  // The OS-follow dark block is not stored: build.mjs regenerates it from the dark values.
  const media = [];
  const re = /^@media ([^{]+)\{([\s\S]*?)^\}/gm; let m;
  while ((m = re.exec(css))) {
    const query = m[1].trim(); if (/prefers-color-scheme/.test(query)) continue;
    for (const r of m[2].matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const decls = Object.fromEntries([...r[2].matchAll(/--we-([a-z0-9-]+):\s*([^;]+);/g)].map(d => [d[1], d[2].trim()]));
      media.push({ query, selector: r[1].trim(), tokens: decls });
    }
  }
  tree.$extensions = { 'we.media': media };
  return tree;
}
