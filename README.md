# Warm Editorial

A small, CSS-first design system: warm paper backgrounds, a bookish serif (Source Serif 4) with a precise sans (DM Sans), one clay accent, and calm motion. Light and dark themes, WCAG-checked colours.

- **Reference page:** https://trishan023.github.io/warm-editorial/docs/components.html
- **Sample screen:** https://trishan023.github.io/warm-editorial/docs/sample.html
- **Spec:** [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md)

**Version: v0.2.1.** Pin the tag in every snippet below; `main` moves.

Not published to npm. Install from GitHub or link the CSS from jsDelivr.

## 1. Plain HTML (no build)

```html
<html lang="en" class="we-root" data-theme="light">
  <!-- we-root turns on base styles. data-theme "light" | "dark", or leave it off to follow the OS.
       Add we-dynamic-type to follow iOS Text Size (Dynamic Type). -->
<head>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/trishan023/warm-editorial@v0.2.1/packages/css/index.css">
  <!-- optional behaviour -->
  <script src="https://cdn.jsdelivr.net/gh/trishan023/warm-editorial@v0.2.1/packages/css/icons.js"></script>
  <script src="https://cdn.jsdelivr.net/gh/trishan023/warm-editorial@v0.2.1/packages/css/toast.js" defer></script>
</head>
<body>
  <button class="we-btn">Save</button>
  <button class="we-btn we-btn--secondary">Cancel</button>
  <script>
    // auto-dismisses after 4s, pauses while focused/hovered; errors never auto-dismiss
    weToast({ message: 'Saved to your library', variant: 'success', action: { label: 'Undo', onClick: undo } });
  </script>
</body>
```

While a toast shows, `<body>` gets `has-toast`, so pad your screen (`.has-toast main { padding-bottom: … }`) and the last row can scroll clear. On screens without a tab bar use `<div class="we-toast-region we-toast-region--no-tabbar"></div>` (or set `weToast.noTabbar = true`).

`index.css` imports `fonts.css` (self-hosted fonts), `tokens.css` (`--we-*` variables) and `components.css` (`.we-*` classes). You can link them separately instead. Always pin a tag or commit; `@main` moves.

## 2. npm from GitHub

```bash
npm i github:trishan023/warm-editorial#v0.2.1
```

```js
import 'warm-editorial/css';            // fonts + tokens + components (any bundler that handles CSS)
import { tokens, vars } from 'warm-editorial/tokens';   // raw values and var(--we-*) references
```

Built files are committed, so installing from GitHub needs no build step.

| Import | What |
|---|---|
| `warm-editorial/css` | everything (`index.css`) |
| `warm-editorial/tokens.css`, `/fonts.css`, `/components.css` | the parts |
| `warm-editorial/toast.js`, `/icons.js` | plain-JS helpers |
| `warm-editorial/tokens`, `/tokens.json` | tokens as JS/TS or DTCG JSON |
| `warm-editorial/tailwind-preset` | Tailwind v3 preset |
| `warm-editorial/shadcn.css` | shadcn/ui variables + Tailwind v4 `@theme` |
| `warm-editorial/react` | React wrappers |

## 3. Tailwind and shadcn/ui

Colours, fonts and radii point at the `--we-*` variables, so `data-theme="dark"` switches Tailwind utilities and shadcn components too. shadcn's `accent` is its hover wash, so it maps to `accent-soft`; the brand clay is under `clay-*` so it stays rare.

**Tailwind v4** (`app/globals.css`):

```css
@import "tailwindcss";
@import "warm-editorial/css";
@import "warm-editorial/shadcn.css";   /* --background, --primary … + @theme inline + dark variant */
```

**Tailwind v3** (`tailwind.config.js`), plus `import 'warm-editorial/css'` and `import 'warm-editorial/shadcn.css'` in your root layout:

```js
module.exports = {
  presets: [require('warm-editorial/tailwind-preset')],   // darkMode: ['selector', '[data-theme="dark"]']
  content: ['./src/**/*.{ts,tsx}'],
};
```

Then `bg-background text-foreground`, `bg-primary text-primary-foreground`, `text-clay-ink`, `font-serif`, `rounded-lg` and so on. In `components.json` for shadcn, set `"cssVariables": true` and leave `baseColor` as is: the variables above override it.

| shadcn / Tailwind | Warm Editorial |
|---|---|
| background / foreground | `--we-bg` / `--we-ink` |
| card | `--we-surface` |
| popover | `--we-raised` |
| muted / muted-foreground | `--we-sunken` / `--we-ink-3` |
| primary / primary-foreground | `--we-primary` / `--we-on-primary` |
| accent / accent-foreground | `--we-accent-soft` / `--we-accent-ink` |
| destructive | `--we-error` |
| border / input / ring | `--we-line` / `--we-line-field` / `--we-focus` |
| clay, clay-strong, clay-ink | `--we-accent`, `--we-accent-strong`, `--we-accent-ink` |

## 4. React

```tsx
import 'warm-editorial/css';
import { Button, Field, Input, Card, List, ListRow, ToastProvider, useToast, setTheme } from 'warm-editorial/react';

function Save() {
  const toast = useToast();
  return <Button onClick={() => toast.show({ message: 'Saved to your library', variant: 'success', action: { label: 'Undo', onClick: undo } })}>Save</Button>;
}

export default function App() {
  return (
    <ToastProvider>
      <Field label="Amount" error={bad && 'Use numbers only, like 12000.'}><Input inputMode="numeric" /></Field>
      <List><ListRow title="Long reads" meta="12 pieces" chevron href="/shelf/long" /></List>
      <Button variant="ghost" onClick={() => setTheme('dark')}>Dark</Button>
      <Save />
    </ToastProvider>
  );
}
```

`<ToastProvider noTabbar>` for screens without a tab bar. `<TabBar tabs={[{ key: 'notes', label: 'Notes', icon, unread: true, unreadLabel: 'Notes, 2 unread' }]} current="today" />`: the dot means unread, not "current".

Components: `Button` (`variant="primary|accent|secondary|ghost|danger"`, `size="sm|md|lg"`, `block`, `icon`, `loading`), `Field`, `Input`, `Select`, `Textarea`, `InputGroup`, `Check` (`switch`), `Card`, `List`, `ListRow`, `TopBar`, `TabBar`, `SideNav`, `Segmented`, `Chip`, `Sheet`, `Modal`, `Toast`, `ToastProvider`/`useToast`, `Badge`, `Alert`, `Spinner`, `Skeleton`, `Progress`, `Avatar`, `State`, plus `setTheme('light'|'dark'|'system')`, `getTheme()`, `restoreTheme()`. They only output the `.we-*` classes, and `className` passes through. Toasts auto-dismiss after 4s, pause while focused or hovered, and errors and loading toasts never auto-dismiss. React output is ESM; with Next.js add `transpilePackages: ['warm-editorial']` only if your setup complains.

## Repo layout

```
packages/tokens/       tokens.json (DTCG, source of truth) + build.mjs -> dist/ (tokens.css, tokens.js/.d.ts, tailwind-preset.cjs, shadcn.css)
packages/css/          index.css, fonts.css + fonts/ (OFL), tokens.css (generated), components.css (built from src/), icons.js, toast.js
packages/react/        src/*.tsx -> dist/ (ESM + types)
packages/shadcn-theme/ tailwind-preset.cjs + shadcn.css (copied from tokens/dist)
docs/                  components.html, sample.html, DESIGN-SYSTEM.md (served on GitHub Pages)
scripts/               sync-from-source.mjs, contrast.cjs + shoot.cjs (copied from the design source), check-shoot.cjs, serve.mjs
tests/                 Playwright: tokens match source, docs load, toast behaviour, visual screenshots
```

## Develop

```bash
npm ci
npm run sync      # re-copy files from the design source folder (default /workspace/design-systems/warm-editorial, or WE_SOURCE=...)
npm run build     # tokens -> css -> react
npm run contrast  # WCAG check of every text/UI token pair, both themes (exits 1 on a failure)
npm run shoot     # dark-token parity, 44px hit areas, overflow, 200% text + screenshots into shots/
                  #   (serve first for real font loading: node scripts/serve.mjs & WE_BASE_URL=http://localhost:4173/ npm run shoot)
npm test          # Playwright: tokens match source, docs load, toast behaviour, visual diff (CHROME_PATH=... for a local Chrome)
```

**Visual tests** screenshot `docs/components.html` at 390 and 1280 px in light and dark. They fail on any diff against the baselines in `tests/__screenshots__/` (CI runs with `WE_VISUAL_STRICT=1`, so a missing baseline fails too). Baselines come from the CI runner so fonts render identically: run the CI workflow manually with **update_snapshots** ticked, download the `visual-baselines` artifact into `tests/__screenshots__/`, and commit.

**Updating from the design source:** `npm run sync && npm run build && npm test`, review the diff, bump the version, tag.

**Versioning:** token or class renames are major, new components minor, visual fixes patch. Never move a released tag.

## Licences

Code: MIT. Fonts: Source Serif 4, DM Sans and JetBrains Mono under the SIL Open Font License 1.1 (`packages/css/fonts/OFL-*.txt`).
