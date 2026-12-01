# Warm Editorial — design system v0.1

*Owner: Des (design) · Builder: Rock · Written 2 Dec 2026 (AEDT)*

A reusable system for Trishan's web apps. Warm paper, a book-like serif with a precise sans, one clay accent, lots of restraint. Colours are checked for WCAG contrast.

Files in this folder:

| File | What it is |
|---|---|
| `tokens.css` | All design tokens as CSS variables (`--we-*`), light + dark |
| `fonts.css` + `fonts/` | Self-hosted, freely licensed fonts (SIL OFL 1.1) |
| `components.css` | Component classes (`.we-*`) built only on tokens |
| `icons.js` | Small inline icon set + one original spot illustration |
| `components.html` | Reference page: every component and state, light/dark |
| `sample.html` | Example app screen ("Margin", a reading list), mobile + desktop |
| `LIBRARY-PLAN.md` | How Rock should package this as a library |
| `screenshots/` | `sample-{390,1280}-{light,dark}.png`, `components-{390,1280}-{light,dark}.png` |

---

## 1. Principles

1. **Paper, not screen.** Backgrounds are warm off-white paper (`#FAF8F3`) or warm charcoal (`#1B1A17`). Never pure white page backgrounds, never pure black. White is only for cards that sit *on* paper.
2. **Bookish and precise.** Headings and reading text use a serif, which gives the human, "bookish" voice. Interface text (buttons, labels, lists, numbers) uses a clean sans, the precise voice. Pairing the two is the signature.
3. **One warm accent, used rarely.** Clay is the only brand colour. Use it for one emphasis per screen: a progress line, a dot, an italic word, *or* one accent button. Primary actions are ink (near-black on light, near-white on dark), not orange.
4. **Restraint over decoration.** Hairline borders instead of shadows. Flat fills, no gradients, no glass except the blurred top and tab bars. Big margins. Few colours.
5. **Unvarnished copy.** Plain, warm and direct, in sentence case. Say what happened and what to do ("Couldn't save. Check your connection."). No hype, exclamation marks or jargon.
6. **Hand-made moments.** Empty states and summaries can carry a small, loose, line-drawn spot illustration with a single flat colour blob behind it. Use them sparingly, at most one per screen.
7. **Calm motion.** Quick ease-out transitions (150–320ms). Things rise gently into place and nothing bounces. Honour reduced motion.
8. **Accessible by default.** Every text pair is at least 4.5:1, every control boundary at least 3:1, tap targets at least 44px, inputs at 16px so iOS doesn't zoom, and focus rings are always visible.

---

## 2. Colour

Theme switch: `<html data-theme="light|dark">`. With no attribute set, the theme follows the OS (`prefers-color-scheme`). Contrast ratios below are measured against `--we-bg` unless noted, using the WCAG 2.x formula, checked by `npm run contrast`.

### Light

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--we-bg` | `#FAF8F3` | page "paper" | — |
| `--we-surface` | `#FFFFFF` | cards, inputs | — |
| `--we-sunken` | `#F1EEE5` | wells, hover wash, skeletons, segmented track | — |
| `--we-raised` | `#FFFFFF` | sheets, modals | — |
| `--we-ink` | `#1C1B18` | primary text | **16.2:1** (17.2 on surface, 14.9 on sunken) |
| `--we-ink-2` | `#4B4943` | secondary text | **8.5:1** (7.8 on sunken) |
| `--we-ink-3` | `#6E6B63` | meta, placeholders | **5.0:1** (4.6 on sunken) |
| `--we-line` | `#E4E0D5` | dividers (decorative) | 1.2:1 |
| `--we-line-strong` | `#C9C4B6` | card hover outline | 1.6:1 |
| `--we-line-field` | `#8F8A7E` | input/checkbox borders | **3.2:1** (meets 1.4.11) |
| `--we-accent` | `#C96442` | clay: dots, progress, illustration (non-text) | 3.7:1 |
| `--we-accent-strong` | `#B25234` | accent button fill | white text **5.1:1** |
| `--we-accent-ink` | `#A64E2F` | links, accent words | **5.3:1** (4.5 on accent-soft) |
| `--we-accent-soft` | `#F5E3DA` | tinted card, selected row, accent badge | ink on it 13.9:1 |
| `--we-primary` / `--we-on-primary` | `#1C1B18` / `#FAF8F3` | primary button | **16.2:1** |
| `--we-success` / `-soft` | `#3F6E3F` / `#E4ECDD` | gains, done | 5.6:1 · on soft 4.9:1 |
| `--we-warning` / `-soft` | `#8A5A10` / `#F6EBD3` | due soon | 5.6:1 · on soft 5.0:1 |
| `--we-error` / `-soft` | `#B03A2E` / `#F7E0DB` | errors, losses | 5.7:1 · on soft 4.8:1 |
| `--we-info` / `-soft` | `#305F93` / `#E0E9F3` | info, focus ring | 6.2:1 · on soft 5.4:1 |

### Dark

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--we-bg` | `#1B1A17` | warm charcoal | — |
| `--we-surface` | `#24231F` | cards | — |
| `--we-sunken` | `#151412` | wells, hover wash | — |
| `--we-raised` | `#2C2B26` | sheets, modals | — |
| `--we-ink` | `#F2EFE7` | primary text | **15.1:1** (13.7 on surface) |
| `--we-ink-2` | `#C4C0B5` | secondary | **9.6:1** (8.7 on surface) |
| `--we-ink-3` | `#9C988D` | meta | **6.0:1** (5.5 surface, 4.9 raised) |
| `--we-line` / `-strong` | `#34322D` / `#4E4B44` | dividers | decorative |
| `--we-line-field` | `#77736A` | input borders | **3.7:1** (3.3 on surface) |
| `--we-accent` = `--we-accent-strong` | `#D97757` | clay, accent button | dark text on it **5.6:1** |
| `--we-accent-ink` | `#E8977A` | links, accent words | **7.6:1** (6.1 on soft) |
| `--we-accent-soft` | `#3A2820` | tinted backgrounds | ink 12.2:1 |
| `--we-primary` / `--we-on-primary` | `#F2EFE7` / `#1B1A17` | primary button (inverted) | **15.1:1** |
| `--we-success` / `-soft` | `#8DBB86` / `#24301F` | | 7.9:1 · on soft 6.3:1 |
| `--we-warning` / `-soft` | `#E2B05C` / `#352A17` | | 8.8:1 · on soft 7.1:1 |
| `--we-error` / `-soft` | `#EE8A7E` / `#3A211D` | | 7.1:1 · on soft 6.1:1 |
| `--we-info` / `-soft` | `#8DB4E3` / `#1E2A38` | | 8.1:1 · on soft 6.8:1 |

**How the dark theme works:** it is the same paper turned over, not a neon "tech" dark. The neutrals keep their warm (yellow-brown) undertone. Surfaces get *lighter* as they come forward (sunken → bg → surface → raised). The primary button inverts to cream-on-charcoal. Clay brightens slightly (`#C96442` → `#D97757`) so it keeps its warmth against the dark.

**Fixed hues** for charts, avatars and illustration (`--we-hue-*`, the same in both themes): clay `#C96442`, oat `#E6DDCE`, sage `#A9B89A`, olive `#6F8455`, sky `#7FA7CF`, plum `#8A7FB8`, peach `#EDCBB8`, ochre `#E0A43A`. These are muted and earthy, in the spirit of "unfired clay". Never use them for text.

**Rules**
- Use clay for at most one emphasis per screen. Never put it on body text or large fills.
- Green and red mean gain and loss (or success and error) only.
- Text on a coloured fill uses only the pairs listed above.

---

## 3. Typography

| Role | Family (free) | Licence |
|---|---|---|
| Serif: headings and reading | **Source Serif 4** (variable, opsz 8–60; wght 300–700 loaded) | SIL OFL 1.1 |
| Sans: UI | **DM Sans** (variable, opsz 9–40; wght 300–700 loaded) | SIL OFL 1.1 |
| Mono: code and IDs | **JetBrains Mono** | SIL OFL 1.1 |

The fonts are self-hosted in `fonts/` (latin subset) via `fonts.css`. `font-optical-sizing: auto` is on, so big serif headings get the sharper display cut and small text the sturdier text cut.

| Token | Size (390 → 1280) | Font / weight | Line height | Tracking |
|---|---|---|---|---|
| `--we-text-display` | 36 → 56px | serif 400 | 1.1 | −0.02em |
| `--we-text-h1` | 30 → 40px | serif 400 | 1.1 | −0.02em |
| `--we-text-h2` | 24 → 28px | serif 400 | 1.25 | −0.012em |
| `--we-text-h3` | 20px | sans 600 (or serif 400 in cards) | 1.25 | −0.012em |
| `--we-text-lead` | 18px | serif 400 | 1.55 | 0 |
| `--we-text-body` | 16px | sans 400 | 1.4 (UI) / 1.55 (reading) | 0 |
| `--we-text-ui` | 15px | sans 500 for controls | 1.4 | 0 |
| `--we-text-small` | 13px | sans 400 | 1.35 | 0 |
| `--we-text-micro` (eyebrow) | 12px | sans 500, UPPERCASE | 1 | +0.08em |

**Rules**
- Headings use the serif at regular weight (400). Big serif type looks best light, so never bold it.
- Reading paragraphs use the serif at 18px with a 640px max measure.
- Every number uses the sans with `font-variant-numeric: tabular-nums` (`.we-num`).
- One italic serif word in the accent-ink colour is allowed per screen as a flourish (`.we-italic-accent`), e.g. *Alex* in the greeting.
- Use sentence case everywhere. Uppercase is only for eyebrows.

---

## 4. Spacing, layout, radii, elevation

- **Spacing:** 4px base, tokens `--we-space-1…24` = 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px.
- **Layout:** mobile page gutter 20px. Reading column max 640px, container 1200px. At ≥1024px: 240px side nav | content | 320px rail.
- **Radii:** xs 4 (tags, code) · sm 8 (buttons, inputs) · md 12 (lists, menus, toasts) · lg 16 (cards) · xl 24 (sheets, modals) · full.
- **Elevation:** prefer a 1px `--we-line` border. Shadows (`--we-shadow-sm/md/lg`) are only for things floating above content: the selected segment, toasts, sheets and modals.

## 5. Motion

| Token | Value | Use |
|---|---|---|
| `--we-ease-out` | `cubic-bezier(.165,.84,.44,1)` | default (hover, colour) |
| `--we-ease-rise` | `cubic-bezier(.16,1,.3,1)` | entrances, sheets, toasts, switch knob |
| `--we-ease-in-out` | `cubic-bezier(.65,0,.35,1)` | morphs, shimmer |
| `--we-dur-fast` / `base` / `slow` | 150 / 200 / 320ms | press · colour · overlays |

Press feedback is `scale(.98)` on buttons and `.995` on cards. Under `prefers-reduced-motion` every duration drops to 0.

---

## 6. Components

All of these live in `components.css` and are shown, with every state, in `components.html`. Naming follows BEM-ish `.we-block__part--variant`. States use native attributes (`[disabled]`, `[aria-invalid]`, `[aria-selected]`, `[aria-current]`, `[aria-busy]`), and `.is-hover`, `.is-focus` and `.is-active` exist only to force states for documentation.

### Button `.we-btn`
- Heights: sm 36, **md 44 (default)**, lg 52. Padding 20px (md), 8px radius, sans 500 15px.
- **Primary** (default): ink fill, hover `--we-primary-hover`. Use one per view.
- **Accent** `--accent`: clay fill (`--we-accent-strong`). Use it for a single "invite" moment, e.g. an empty-state call to action. Never put it next to a primary.
- **Secondary** `--secondary`: transparent with a field border, hover sunken wash.
- **Ghost** `--ghost`: text only, hover sunken wash. Use it for Cancel, Skip and icon buttons.
- **Danger** `--danger`: error-coloured outline, hover error-soft. A destructive confirm inside a sheet can use primary with plain copy instead.
- **States:** hover · focus (2px bg gap + 2px focus ring) · pressed (scale .98) · disabled (40% opacity, `not-allowed`) · loading (`aria-busy="true"` plus `.we-spinner`, keep the label: "Saving").
- **Modifiers:** `--block` (full width, mobile primary action) and `--icon` (square).

### Input `.we-field > .we-label + .we-input + .we-help`
- 44px min height, 16px text, 8px radius, `--we-line-field` border on `--we-surface`.
- Hover: border `--we-ink-3`. Focus: border `--we-ink` plus a 3px soft focus halo.
- Error: `aria-invalid="true"` gives a red border, and `.we-field--error` turns the help text red. Write the message as a fix, not a blame ("Use numbers only, like 12000.").
- Disabled: sunken fill, ink-3 text.
- Variants: `.we-select` (custom chevron), `.we-textarea` (96px min), `.we-input-group` (leading icon), `.we-check` (checkbox, 20px box, ink fill when on), `.we-switch` (44×26, clay when on).

### Segmented control and chips
- `.we-segmented`: sunken track, selected segment on surface with a small shadow. Use it for 2–4 views of the same list.
- `.we-chip`: pill filter. Pressed state (`aria-pressed="true"`) is an ink fill.

### Card `.we-card`
- Surface, 1px line, 16px radius, 20px padding (24 on desktop hero cards). Parts: `__eyebrow`, `__title` (serif 20), `__body`, `__footer`.
- Variants: `--sunken` (secondary panels), `--accent` (one tinted highlight), `--interactive` (border darkens on hover, press .995).

### List row `.we-list > .we-row`
- Grouped list on surface, 12px radius, rows at least 56px tall, divider inset 16px from the left.
- Parts: `__lead` / `__icon` (36px rounded tile) / avatar, `__main` (`__title` sans 15/500, or `__title--serif` for content titles, two-line clamp), `__meta` (13px ink-3), `__trail` (value, badge, switch or chevron).
- States: hover/pressed (sunken wash), selected (`aria-selected`, accent-soft wash), disabled (`aria-disabled`, 45% opacity).
- `.we-list--plain` gives a borderless list.

### Navigation
- **Top bar** `.we-topbar`: 56px, sticky, paper at 88% with a 12px blur. Wordmark (serif 22px plus a small clay diamond) or a centred title with a back button. It gains a bottom hairline when scrolled (`.is-scrolled`).
- **Tab bar** `.we-tabbar` (mobile): 3–5 tabs, 22px line icon over an 11px label. The current tab is ink with a 4px clay dot underneath, the others are ink-3. It respects `safe-area-inset-bottom`.
- **Side nav** `.we-sidenav` (≥1024px): 38px items, sunken fill on the current item, uppercase section labels.

### Sheet and modal
- **Sheet** `.we-sheet` (mobile): raised surface, 24px top radius, grabber, serif title, stacked full-width actions with the primary first. Scrim `--we-overlay`. It enters with a 24px rise over 320ms on `--we-ease-rise`.
- **Modal** `.we-modal` (desktop): max 480px, 24px radius, actions right-aligned (Cancel ghost, then primary).

### Toast `.we-toast`
- An inverted chip (ink background, paper text, so it reads in both themes), 12px radius, optional icon, message and underlined action ("Undo", "Retry").
- On mobile it sits above the tab bar. On desktop it goes bottom-right.
- Variants: success (sage check), error (soft red alert, `role="alert"`), loading (spinner).
- Auto-dismiss after 4s, but not while it's focused, and never auto-dismiss errors (behaviour for Rock).

### Badge `.we-badge`
- 22px pill, 12px/500 text. Variants: neutral, accent, success, warning, error, info, outline. An optional leading `.we-dot`.

### Inline alert `.we-alert`
- Soft-tinted box with a coloured icon and ink text, in info, success, warning and error.

### States `.we-state`
- **Empty:** spot illustration, serif title, one-sentence body, one accent CTA. Write it in a warm voice ("Nothing saved yet").
- **Loading:** skeletons (`.we-skeleton`, a sunken shimmer) shaped like the real content, plus `.we-spinner` for actions. Never show a blank screen.
- **Error:** soft red icon disc, a plain cause, reassurance ("Nothing you saved is lost"), then Try again (primary) and Go back (ghost).
- **Success:** soft green check disc, what happened, what's next, then a secondary action.

---

## 7. Voice cheatsheet

| Do | Don't |
|---|---|
| "Saved to your library" | "Success!" |
| "Couldn't reach the bank. Try again soon." | "Error 503: upstream failure" |
| "Remove Priya?" + "She'll disappear from the globe straight away." | "Are you sure you want to delete this record?" |
| "Nothing saved yet" | "No data" |

## 8. What's ours vs. borrowed

- **Borrowed as principles:** paper backgrounds, serif plus sans pairing, a single clay accent, ink primary buttons, the 4px spacing rhythm and radius steps, the easing curves, an inverted warm dark theme, loose hand-drawn spot art.
- **Ours:** every token name, exact hex values (shifted and contrast-tuned), the free font choices, components and states, the diamond wordmark device, the illustration and the icons.
- **Never use:** another company's names, logos, marks, illustrations, photography or proprietary font files.
