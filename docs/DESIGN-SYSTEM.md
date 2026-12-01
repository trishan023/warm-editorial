# Warm Editorial — design system v0.2

> **In this repo:** the file table below describes the design source folder. Here, `tokens.css` is generated from `packages/tokens/tokens.json`, the CSS lives in `packages/css/`, `shoot.js` runs as `npm run shoot` and `research/contrast.js` as `npm run contrast`. See the [README](../README.md) for install and usage.

*Owner: Des (design) · Builder: Rock · v0.1 2 Dec 2026, v0.2 HIG-level audit 2 Dec 2026 (AEDT)*

A reusable system for Trishan's web apps, drawn from warm editorial references: warm paper, a book-like serif with a precise sans, one clay accent and lots of restraint. Everything here is our own. There are no third-party names, logos, marks, illustrations or proprietary fonts, and every colour is tuned, renamed and checked for WCAG contrast.

Files in this folder:

| File | What it is |
|---|---|
| `tokens.css` | All design tokens as CSS variables (`--we-*`), light + dark |
| `fonts.css` + `fonts/` | Self-hosted, freely licensed fonts (SIL OFL 1.1) |
| `components.css` | Component classes (`.we-*`) built only on tokens |
| `icons.js` | Small inline icon set + one original spot illustration |
| `shoot.js` | Screenshots + automated checks (token parity, 44px hit areas, overflow, 200% text) |
| `research/contrast.js` | Reads `tokens.css`, checks every text/UI pair; exits 1 on a failure |
| `components.html` | Reference page: every component and state, light/dark |
| `sample.html` | Example app screen ("Margin", a reading list), mobile + desktop |
| `LIBRARY-PLAN.md` | How Rock should package this as a library |
| `RESEARCH.md` | Reference notes and sources (internal, not packaged) |
| `screenshots/` | `sample-{390,390-saved,1280,1280-saved}-{light,dark}.png`, `components-{390,1280}-{light,dark}.png`, `text-200-*.png` (200% text check) |

---

## 1. Principles

1. **Paper, not screen.** Backgrounds are warm off-white paper (`#FAF8F3`) or warm charcoal (`#1B1A17`). Never pure white page backgrounds, never pure black. White is only for cards that sit *on* paper.
2. **Bookish and precise.** Headings and reading text use a serif, which gives the human, "bookish" voice. Interface text (buttons, labels, lists, numbers) uses a clean sans, the precise voice. Pairing the two is the signature.
3. **One warm accent, used rarely.** Clay is the only brand colour. In app screens it marks meaning only: progress, a "new" badge, an unread dot, or one accent button on an otherwise quiet screen (empty states). The wordmark diamond is the only decorative use. Primary actions are ink (near-black on light, near-white on dark), not orange. The italic accent word (`.we-italic-accent`) is for marketing and doc headers, not app screens.
4. **Restraint over decoration.** Hairline borders (0.5px on retina) instead of shadows. Flat fills, no gradients, no glass except the blurred top and tab bars. Big margins. Few colours. Not everything is a card: secondary content sits on the page with a hairline above it, and only the primary object on a screen gets a card.
5. **Unvarnished copy.** Plain, warm and direct, in sentence case everywhere, including section labels (no uppercase eyebrows). Say what happened and what to do ("Couldn't save. Check your connection."). No hype, exclamation marks or jargon.
6. **Hand-made moments.** Empty states and summaries can carry a small, loose, line-drawn spot illustration with a single flat colour blob behind it. Use them sparingly, at most one per screen.
7. **Calm motion.** Quick ease-out transitions (150–320ms). Things rise gently into place and nothing bounces. Honour reduced motion.
8. **Accessible by default.** Every text pair is at least 4.5:1, every control boundary at least 3:1, every hit area at least 44×44 (small visuals extend their hit area invisibly), inputs at 16px so iOS doesn't zoom, focus rings always visible, text in rem so it scales to 200%, and reduced motion, reduced transparency and increased contrast are all honoured. See section 7.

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
| `--we-line` | `#E2DDD1` | hairline dividers (decorative) | 1.2:1 |
| `--we-card-line` | `#D6D0C2` | card and list outlines (hairline) | decorative |
| `--we-line-strong` | `#C9C4B6` | bar edges, grabber | 1.6:1 |
| `--we-line-field` | `#8F8A7E` | input/checkbox borders | **3.2:1** (meets 1.4.11) |
| `--we-accent` | `#C96442` | clay: dots, progress, illustration (non-text) | 3.7:1 |
| `--we-accent-strong` | `#B25234` | accent button fill | white text **5.1:1** |
| `--we-accent-ink` | `#A64E2F` | links, accent words | **5.3:1** (4.6 on accent-soft) |
| `--we-accent-soft` | `#F6E5DC` | tinted card, selected row, accent badge | ink on it 13.9:1 |
| `--we-primary` / `-hover` / `-press` / `--we-on-primary` | `#1C1B18` / `#3A3833` / `#4B4943` / `#FAF8F3` | primary button | **16.2:1** |
| `--we-toast-bg` / `--we-toast-fg` | `#1C1B18` / `#FAF8F3` | toast (dark chip on paper) | **16.2:1** |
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
| `--we-line` / `-strong` | `#3A3833` / `#4E4B44` | dividers (cards use `--we-line`) | decorative |
| `--we-line-field` | `#77736A` | input borders | **3.7:1** (3.3 on surface) |
| `--we-accent` = `--we-accent-strong` | `#D97757` | clay, accent button | dark text on it **5.6:1** |
| `--we-accent-ink` | `#E8977A` | links, accent words | **7.6:1** (6.1 on soft) |
| `--we-accent-soft` | `#3A2820` | tinted backgrounds | ink 12.2:1 |
| `--we-primary` / `-hover` / `-press` / `--we-on-primary` | `#F2EFE7` / `#DCD8CD` / `#C4C0B5` / `#1B1A17` | primary button (inverted) | **15.1:1** |
| `--we-toast-bg` / `--we-toast-fg` | `#3A3833` / `#F2EFE7` + `#4E4B44` hairline | toast is *lifted*, not inverted | **10.2:1** |
| `--we-success` / `-soft` | `#8DBB86` / `#24301F` | | 7.9:1 · on soft 6.3:1 |
| `--we-warning` / `-soft` | `#E2B05C` / `#352A17` | | 8.8:1 · on soft 7.1:1 |
| `--we-error` / `-soft` | `#EE8A7E` / `#3A211D` | | 7.1:1 · on soft 6.1:1 |
| `--we-info` / `-soft` | `#8DB4E3` / `#1E2A38` | | 8.1:1 · on soft 6.8:1 |

**How the dark theme works:** it is the same paper turned over, not a neon "tech" dark, and it is designed rather than inverted. The neutrals keep their warm (yellow-brown) undertone. Surfaces get *lighter* as they come forward (sunken → bg → surface → raised), because shadows barely read on dark: raised surfaces get a faint 1px top highlight (`--we-highlight`) instead. The selected segment and current nav item step *up* to a lighter surface, toasts are a lifted grey chip rather than a glaring cream one, skeletons shimmer on `raised`, avatars and content thumbnails are toned down, and clay brightens slightly (`#C96442` → `#D97757`) so it keeps its warmth. The primary button inverts to cream on charcoal.

**Fixed hues** for charts, avatars and illustration (`--we-hue-*`, the same in both themes): clay `#C96442`, oat `#E6DDCE`, sage `#A9B89A`, olive `#6F8455`, sky `#7FA7CF`, plum `#8A7FB8`, peach `#EDCBB8`, ochre `#E0A43A`. These are muted and earthy, in the spirit of "unfired clay". Never use them for text.

**Rules**
- Clay marks meaning (progress, new, unread, one invitation), never decoration beyond the wordmark. Never on body text or large fills.
- Green and red mean gain and loss (or success and error) only.
- Text on a coloured fill uses only the pairs listed above.

---

## 3. Typography

| Role | Family (free) | Why this face | Licence |
|---|---|---|---|
| Serif: headings and reading | **Source Serif 4** (variable, opsz 8–60; wght 300–700 loaded) | Bookish text serif with display and text optical sizes | SIL OFL 1.1 |
| Sans: UI | **DM Sans** (variable, opsz 9–40; wght 300–700 loaded) | Precise, slightly geometric sans with an optical-size axis | SIL OFL 1.1 |
| Mono: code and IDs | **JetBrains Mono** | Clear, open mono for code and IDs | SIL OFL 1.1 |

The fonts are self-hosted in `fonts/` (latin subset) via `fonts.css`. `font-optical-sizing: auto` is on, so big serif headings get the sharper display cut and small text the sturdier text cut.

| Token | Size (390 → 1280) | Font / weight | Line height | Tracking |
|---|---|---|---|---|
| `--we-text-display` | 36 → 56px | serif 400 | 1.1 | −0.022em |
| `--we-text-h1` | 30 → 40px | serif 400 | 1.1 | −0.022em |
| `--we-text-h2` | 24 → 28px | serif 400 | 1.25 | −0.012em |
| `--we-text-h3` | 20px | sans 600 (or serif 400 in cards) | 1.25 | −0.012em |
| `--we-text-lead` | 18px | serif 400 | 1.55 | 0 |
| `--we-text-body` | 16px | sans 400 | 1.4 (UI) / 1.55 (reading) | 0 |
| `--we-text-ui` | 15px | sans 500 for controls | 1.4 | 0 |
| `--we-text-small` | 13px | sans 400 | 1.35 | +0.005em |
| `--we-text-micro` | 12px | sans 500 (badges) | 1.2 | +0.01em |
| `--we-text-caption` | 11px (capped at 15px when text is enlarged) | sans 500, tab labels | 1.1 | +0.02em |
| section label (`.we-eyebrow`) | 13px | sans 500, **sentence case**, ink-3 | 1.3 | +0.005em |

**Rules**
- Headings use the serif at regular weight (400). Big serif type looks best light, so never bold it.
- Reading paragraphs use the serif at 18px with a 640px max measure.
- Every number uses the sans with `font-variant-numeric: tabular-nums` (`.we-num`).
- One italic serif word in the accent-ink colour is allowed per screen as a flourish (`.we-italic-accent`), e.g. *Alex* in the greeting.
- Tracking tightens as size grows (optical tracking): −0.022em at display, −0.012em at 20–28px, 0 at 15–18px, slightly positive at 13px and below.
- Every heading uses `text-wrap: balance` (no one-word last lines). Body, lead and short centred copy use `text-wrap: pretty` or `balance`.
- Line length: lead text is capped at 34em (~70 characters), prose at 640px.
- Use sentence case everywhere, including section labels. No uppercase text in the system.
- The scale maps roughly to Apple's text styles: 11 caption 2, 12 caption 1, 13 footnote, 15 subheadline, 16 callout/body (web), 20 title 3, 24–28 title 2/1, 30–40 large title.

---

## 4. Spacing, layout, radii, elevation

- **Spacing:** 4px base, tokens `--we-space-1…24` = 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px.
- **Layout:** mobile page gutter 20px (or the landscape safe area if that's larger). Reading column max 640px, container 1200px. At ≥1024px: 240px side nav | content | 320px rail.
- **Radii:** xs 4 (tags, code) · sm 8 (buttons, inputs) · md 12 (lists, menus, toasts) · lg 16 (cards) · xl 24 (sheets, modals) · full.
- **Radius nesting:** when an element hugs a corner, inner radius = outer radius − padding. Segmented control: 10 outer − 4 padding = 6 inner. Toast: 12 outer − 4 padding = 8 on the action button. Elements that don't touch a corner (buttons inside a padded card or sheet) keep their own radius.
- **Hairlines:** `--we-hairline` is 1px, or 0.5px on 2× screens, for card, list, divider and bar edges. Control boundaries (inputs, checkboxes, secondary buttons) stay at 1px so they keep 3:1 contrast.
- **Icons:** one set, 24-unit grid, drawn at 16 (chevrons), 20 (buttons, rows, nav, alerts, toasts) or 24 (tab bar). Stroke is a constant 1.5px at every size (`vector-effect: non-scaling-stroke`), and 2px for the current tab. Leading icons in buttons get 4px less left padding for optical balance, and trailing chevrons sit 4px into the padding so their tip lines up with the edge.
- **List dividers** start where the row's text starts, not at the icon.
- **Elevation:** prefer a hairline border. Shadows (`--we-shadow-sm/md/lg`) are only for things floating above content: the selected segment, toasts, sheets and modals. In dark mode those also get `--we-highlight`, a faint top edge.
- **Layout tokens added in v0.2:** `--we-hit` (44px), `--we-tabbar-h` (56px), `--we-safe-top/bottom/left/right`, `--we-hairline`, `--we-icon-sm/md/lg`, `--we-icon-stroke`, and the theme-aware `--we-bar-bg`, `--we-card-line`, `--we-selected-bg`, `--we-nav-current`, `--we-skeleton(-hi)`, `--we-toast-*`, `--we-avatar-*`, `--we-select-chevron`, `--we-highlight`. Components never test `[data-theme]` themselves; everything that differs by theme is a token, so the OS-follow mode matches the explicit dark mode exactly.

## 5. Motion

| Token | Value | Use |
|---|---|---|
| `--we-ease-out` | `cubic-bezier(.165,.84,.44,1)` | default (hover, colour) |
| `--we-ease-rise` | `cubic-bezier(.16,1,.3,1)` | entrances, sheets, toasts, switch knob |
| `--we-ease-in-out` | `cubic-bezier(.65,0,.35,1)` | morphs, shimmer |
| `--we-dur-fast` / `base` / `slow` | 150 / 200 / 320ms | press · colour · overlays |

| `--we-ease-in` | `cubic-bezier(.4,0,1,1)` | exits (use `--we-dur-base`; exits are faster than entrances) |

Entrances use the rise curve, everyday changes the ease-out curve and exits the ease-in curve. Press feedback is a darker fill plus `scale(.97)` on buttons, `.99` on cards, and 60–70% opacity on tabs, chips, segments and nav items. Nothing animates layout: only colour, opacity and transform, and loading buttons keep their width. Under `prefers-reduced-motion` durations drop to 0, sheets and toasts fade instead of rising, skeletons stop shimmering, and spinners slow down but keep turning so progress is still visible.

---

## 6. Components

All of these live in `components.css` and are shown, with every state, in `components.html`. Naming follows BEM-ish `.we-block__part--variant`. States use native attributes (`[disabled]`, `[aria-invalid]`, `[aria-selected]`, `[aria-current]`, `[aria-busy]`), and `.is-hover`, `.is-focus` and `.is-active` exist only to force states for documentation.

### Button `.we-btn`
- Heights: sm 36 (its hit area is still 44), **md 44 (default)**, lg 52. Padding 20px (md), 8px radius, sans 500 15px. Labels may wrap at large text sizes; the button grows.
- **Primary** (default): ink fill, hover `--we-primary-hover`. Use one per view.
- **Accent** `--accent`: clay fill (`--we-accent-strong`). Use it for a single "invite" moment, e.g. an empty-state call to action. Never put it next to a primary.
- **Secondary** `--secondary`: transparent with a field border, hover sunken wash.
- **Ghost** `--ghost`: text only, hover sunken wash. Use it for Cancel, Skip and icon buttons.
- **Danger** `--danger`: error-coloured outline, hover error-soft. A destructive confirm inside a sheet can use primary with plain copy instead.
- **States:** hover (pointer devices only) · focus (2px bg gap + 2px focus ring) · pressed (darker fill + scale .97) · disabled (40% opacity, `not-allowed`) · loading (`aria-busy="true"` + a `.we-spinner` child: the label stays in the DOM for width and screen readers, the spinner sits on top, so the button never changes size).
- **Modifiers:** `--block` (full width, mobile primary action) and `--icon` (square).

### Input `.we-field > .we-label + .we-input + .we-help`
- 44px min height, 16px text, 8px radius, `--we-line-field` border on `--we-surface`.
- Hover: border `--we-ink-3`. Focus: border `--we-ink` plus a 3px soft focus halo.
- Error: `aria-invalid="true"` gives a red border, and `.we-field--error` turns the help text red. Write the message as a fix, not a blame ("Use numbers only, like 12000.").
- Disabled: sunken fill, ink-3 text.
- Variants: `.we-select` (16px chevron icon, themed), `.we-textarea` (96px min), `.we-input-group` (leading 20px icon), `.we-check` (checkbox, 20px box, ink fill when on, 44px row, disabled state), `.we-switch` (44×26 with a 44×44 hit area, field-colour track when off so it meets 3:1, clay when on, disabled state).
- Focus: the border turns to the focus colour with a soft 3px halo.

### Segmented control and chips
- `.we-segmented`: sunken track, selected segment on surface (raised in dark) with a small shadow. Each segment is 32px tall visually and 44px to touch. Use it for 2–4 views of the same list. The selected state is carried by fill *and* text colour (ink vs ink-2); the weight never changes, so nothing shifts.
- `.we-chip`: pill filter, 32px tall visually and 44px to touch, at least 44px wide, 1px field-colour border (3:1). Pressed state (`aria-pressed="true"`) is an ink fill; there's also a disabled state.

### Card `.we-card`
- Surface, hairline `--we-card-line`, 16px radius, 20px padding (24 on desktop hero cards). Use a card for the one primary object on a screen, not for every block. Parts: `__eyebrow`, `__title` (serif 20), `__body`, `__footer`.
- Variants: `--sunken` (secondary panels), `--accent` (one tinted highlight), `--interactive` (border darkens on hover, press .995).

### List row `.we-list > .we-row`
- Grouped list on surface, 12px radius, hairline outline, rows at least 56px tall, hairline dividers aligned to the text column.
- Parts: `__lead` / `__icon` (36px rounded tile) / avatar, `__main` (`__title` sans 15/500, or `__title--serif` for content titles, two-line clamp), `__meta` (13px ink-3), `__trail` (value, badge, switch or chevron).
- States: hover (pointer only) and pressed (sunken wash), focus (inset 2px ring, so the list's rounded clipping doesn't cut it off), selected (`aria-selected`, accent-soft wash), disabled (`aria-disabled`, 45% opacity, not interactive).
- `.we-list--plain` gives a borderless list.

### Navigation
- **Top bar** `.we-topbar`: 56px plus `safe-area-inset-top`, sticky, paper at 90% with a 16px blur (solid when reduced transparency is on). Wordmark (serif 22px plus a small clay diamond sitting on the x-height) or a centred title with a back button. It gains a bottom hairline only once content scrolls under it (`.is-scrolled`, toggled by a scroll listener).
- **Tab bar** `.we-tabbar` (mobile): 3–5 tabs, 24px line icon over an 11px label, 56px tall plus the home-indicator inset. The current tab is shown the iOS way: ink colour, semibold label and a 2px icon stroke; the others are ink-3 at 1.5px. There's no accent dot under the current tab any more. `.we-tab__dot` is now an optional *unread* indicator on the icon (8px clay with a paper ring); give the tab an `aria-label` that says so ("Notes, 2 unread").
- **Side nav** `.we-sidenav` (≥1024px): 40px items (44px on touch screens), a filled current item, sentence-case section labels. Category dots are centred on the icon column.

### Sheet and modal
- **Sheet** `.we-sheet` (mobile): raised surface, 24px top radius, grabber, serif title, stacked full-width actions with the primary first. Scrim `--we-overlay`. It enters with a 24px rise over 320ms on `--we-ease-rise`.
- **Modal** `.we-modal` (desktop): max 480px, 24px radius, actions right-aligned (Cancel ghost, then primary).

### Toast `.we-toast`
- A 52px chip, 12px radius: ink on light, a lifted grey with a hairline on dark. Optional 20px icon, message, and a semibold 44×44 action ("Undo", "Retry").
- It always lives in `.we-toast-region`: fixed 12px above the tab bar and home indicator on mobile, and 24px from the bottom-right corner at 1024px and wider (320px wide by default; set `--we-toast-width` to change it). Both positions are built into `components.css`. While a toast is showing, the screen adds matching bottom padding so the last row can scroll clear of it. A toast never covers content you can't scroll out from under.
- Variants: success (sage check), error (soft red alert, `role="alert"`), loading (spinner).
- Auto-dismiss after 4s, but not while it's focused, and never auto-dismiss errors (behaviour for Rock).

### Badge `.we-badge`
- Pill at least 22px tall (it grows with text size), 12px/500 text, tabular numbers. Variants: neutral, accent, success, warning, error, info, outline. An optional leading `.we-dot`.

### Inline alert `.we-alert`
- Soft-tinted box with a coloured icon and ink text, in info, success, warning and error.

### States `.we-state`
- **Empty:** spot illustration, serif title, one-sentence body, one accent CTA. Write it in a warm voice ("Nothing saved yet").
- **Loading:** skeletons (`.we-skeleton`, a sunken shimmer) shaped like the real content, plus `.we-spinner` for actions. Never show a blank screen.
- **Error:** soft red icon disc, a plain cause, reassurance ("Nothing you saved is lost"), then Try again (primary) and Go back (ghost).
- **Success:** soft green check disc, what happened, what's next, then a secondary action.

---

## 7. Accessibility and platform

| Area | What the system does |
|---|---|
| Touch targets | Every control is at least 44×44. Small visuals (sm buttons, chips, segments, switches) extend an invisible `::after`/`::before` hit area. `shoot.js` checks this at 390px. |
| Contrast | All text pairs ≥ 4.5:1 and UI boundaries ≥ 3:1 in both themes. `node research/contrast.js` reads the tokens and fails the build if any pair drops below. |
| Safe areas | Top bar adds `safe-area-inset-top`. Tab bar, sheet and toast region add `safe-area-inset-bottom` (the home indicator). Side gutters use `max(gutter, safe-area-inset-left/right)` for landscape. Needs `viewport-fit=cover`. |
| Text size | All type is in rem, so browser text zoom scales everything. Tested at 200% with no horizontal overflow (`screenshots/text-200-*.png`). Controls use min-height and grow. Tab labels are capped at 15px, as on iOS. Opt-in `class="we-root we-dynamic-type"` follows the iOS Text Size setting. |
| Hover | Hover styles only apply under `@media (hover: hover)`, so there's no sticky hover on phones. Pressed (`:active`) styles exist for every control. |
| Focus | Global `:focus-visible` ring (2px paper gap + 2px focus colour). Rows use an inset ring, inputs a coloured border plus halo. |
| Reduced motion | Durations go to 0, sheets and toasts fade, skeletons stop, spinners slow down. |
| Reduced transparency | Top and tab bars turn solid paper with no blur. |
| Increased contrast | Dividers use the field colour, ink-3 becomes ink-2, and hairlines become 1px. |
| Layout shift | Fonts are preloaded with `font-display: swap`. Loading buttons keep their width. Selected states change colour, not weight. Toasts float in a fixed region. |

## 8. Voice cheatsheet

| Do | Don't |
|---|---|
| "Saved to your library" | "Success!" |
| "Couldn't reach the bank. Try again soon." | "Error 503: upstream failure" |
| "Remove Priya?" + "She'll disappear from the globe straight away." | "Are you sure you want to delete this record?" |
| "Nothing saved yet" | "No data" |

## 9. What's ours

- **Principles from warm editorial references:** paper backgrounds, serif plus sans pairing, a single clay accent, ink primary buttons, the 4px spacing rhythm and radius steps, the easing curves, an inverted warm dark theme, loose hand-drawn spot art.
- **Ours:** every token name, exact hex values (shifted and contrast-tuned), the free font choices, components and states, the diamond wordmark device, the illustration and the icons.
- **Never use:** any other brand's names, logos, marks, illustrations, photography or proprietary font files. Use only the OFL fonts shipped in `fonts/`.
