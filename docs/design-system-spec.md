> **Superseded** — see [`design-theme.md`](./design-theme.md) for the current "Field Notes" theme. Kept temporarily as a reference for the pre-migration MagB implementation; will be deleted once no MagB values remain in the codebase.

# Design System Specification — MagB
**Theme:** Magnificent Balance. Mastery without arrogance.

> Every element earns its place. The page feels calm, precise, and alive — not minimal for the sake of it, but intentional. Rounded, warm, and human. Nothing shouts; everything is in the right place.

---

## 01 — Color Tokens

All colors are defined in `styles/tokens.css` as CSS custom properties. There are three primaries and a small set of derived variants.

### Palette

| CSS Variable          | Hex / Value         | Tailwind Utility      | Usage                                              |
|-----------------------|---------------------|-----------------------|----------------------------------------------------|
| `--color-ink`         | `#1D1D1B`           | `text-ink` / `bg-ink` | Primary text, headings, strong UI, filled buttons  |
| `--color-paper`       | `#FFFFFB`           | `text-paper` / `bg-paper` | Page background, main surfaces, light cards    |
| `--color-signal`      | `#3778FF`           | `text-signal` / `bg-signal` | Accent color — CTAs, links, active states, rings |
| `--color-ink-60`      | `#1D1D1B99` (60%)   | `text-ink-60`         | Secondary text, captions, meta, supporting labels  |
| `--color-ink-20`      | `#1D1D1B33` (20%)   | `border-ink-20`       | Dividers, borders, subtle separators               |
| `--color-signal-10`   | `#3778FF1A` (10%)   | `bg-signal-10`        | Subtle accent backgrounds, tag chip fills          |
| `--color-paper-dark`  | `#F5F5EF`           | `bg-paper-dark`       | Alternate section backgrounds, card depth          |

### shadcn Bridge (defined in `app/globals.css`)

shadcn components use their own variable names. These are mapped to MagB values so every shadcn component automatically uses the MagB palette.

| shadcn Variable        | Maps to MagB              |
|------------------------|---------------------------|
| `--background`         | `--color-paper` (#FFFFFB) |
| `--foreground`         | `--color-ink` (#1D1D1B)   |
| `--primary`            | `--color-signal` (#3778FF)|
| `--primary-foreground` | `--color-paper`           |
| `--secondary`          | `--color-paper-dark`      |
| `--muted`              | `--color-paper-dark`      |
| `--muted-foreground`   | `--color-ink-60`          |
| `--accent`             | `--color-signal-10`       |
| `--accent-foreground`  | `--color-signal`          |
| `--border`             | `--color-ink-20`          |
| `--ring`               | `--color-signal`          |
| `--radius`             | `0.75rem` (= `--radius-md`) |

---

## 02 — Typography

All type tokens are in `styles/tokens.css`. Semantic classes are in `styles/typography.css` (prefixed `ds-` to avoid Tailwind collisions).

### Font Stack

| Role    | Font                | CSS Variable       | Loaded via              |
|---------|---------------------|--------------------|-------------------------|
| Heading | **Plus Jakarta Sans** | `--font-heading` | `next/font/google`      |
| Body    | **DM Sans**         | `--font-body`      | `next/font/google`      |
| Mono    | **IBM Plex Mono**   | `--font-mono`      | `next/font/google`      |

> Geist Sans and Geist Mono are also loaded (`--font-geist-sans`, `--font-geist-mono`) but are not used as primary roles.

### Type Scale (Major Third × 1.250, base 16px)

| Token           | CSS Variable       | Value    | px equiv | Class       | Usage                             |
|-----------------|--------------------|----------|----------|-------------|-----------------------------------|
| Display         | `--text-display`   | 5.96rem  | ~95px    | `.ds-display` | Hero headlines, single-word impact |
| H1              | `--text-h1`        | 3.815rem | ~61px    | `h1` / `.ds-h1` | Page-level titles             |
| H2              | `--text-h2`        | 3.052rem | ~49px    | `h2` / `.ds-h2` | Section headings              |
| H3              | `--text-h3`        | 2.441rem | ~39px    | `h3` / `.ds-h3` | Sub-section headings          |
| H4              | `--text-h4`        | 1.953rem | ~31px    | `h4` / `.ds-h4` | Card titles, callouts         |
| H5              | `--text-h5`        | 1.563rem | ~25px    | `h5` / `.ds-h5` | Labels with hierarchy         |
| Large / Lead    | `--text-large`     | 1.25rem  | 20px     | `.ds-lead`  | Intro paragraphs, pull quotes     |
| Body            | `--text-body`      | 1rem     | 16px     | `p` / `.ds-body` | Default body text            |
| Small           | `--text-small`     | 0.875rem | 14px     | `.ds-small` | Captions, meta, supporting labels |
| XS              | `--text-xs`        | 0.75rem  | 12px     | `.ds-xs`    | Tags, timestamps, legal           |
| Mono            | `--text-mono`      | 0.875rem | 14px     | `code` / `.ds-mono` | Code, data labels, IDs  |
| Mono Large      | `--text-mono-lg`   | 1rem     | 16px     | `.ds-mono-lg` | Numbered callouts, stat figures |

### Font Weights

| Token               | Value | CSS Variable          |
|---------------------|-------|-----------------------|
| Light               | 300   | `--weight-light`      |
| Regular             | 400   | `--weight-regular`    |
| Medium              | 500   | `--weight-medium`     |
| Semibold            | 600   | `--weight-semibold`   |
| Bold                | 700   | `--weight-bold`       |
| Extrabold           | 800   | `--weight-extrabold`  |

### Line Heights & Letter Spacing

| Level   | Line Height Token | Value | Letter Spacing Token | Value     |
|---------|-------------------|-------|----------------------|-----------|
| Display | `--lh-display`    | 1.0   | `--ls-display`       | −0.03em   |
| H1      | `--lh-h1`         | 1.05  | `--ls-h1`            | −0.025em  |
| H2      | `--lh-h2`         | 1.1   | `--ls-h2`            | −0.02em   |
| H3      | `--lh-h3`         | 1.15  | `--ls-h3`            | −0.015em  |
| H4      | `--lh-h4`         | 1.2   | `--ls-h4`            | −0.01em   |
| H5      | `--lh-h5`         | 1.3   | `--ls-h5`            | 0em       |
| Large   | `--lh-large`      | 1.65  | `--ls-normal`        | 0em       |
| Body    | `--lh-body`       | 1.7   | `--ls-normal`        | 0em       |
| Small   | `--lh-small`      | 1.6   | `--ls-small`         | +0.01em   |
| XS      | `--lh-xs`         | 1.5   | `--ls-xs`            | +0.04em   |
| Mono    | `--lh-mono`       | 1.6   | `--ls-mono`          | 0em       |
| Mono LG | `--lh-mono-lg`    | 1.5   | `--ls-mono-lg`       | −0.01em   |

### Typography Rules

- **Heading font:** Plus Jakarta Sans for all headings and display text.
- **Body font:** DM Sans for paragraphs, UI labels, descriptions.
- **Mono font:** IBM Plex Mono for code, tags, metadata, section labels — never body prose.
- **Tracking:** Headings go negative (tight). Tags and XS go positive (open). Body stays neutral.
- **UPPERCASE:** Only for `.ds-tag` / `.ds-tag-ink` — tags, eyebrow labels. Never headlines.
- **Numerals:** Use `font-variant-numeric: tabular-nums` wherever stats appear.

---

## 03 — Spacing

8px base, geometric progression. Defined in `styles/tokens.css`.

| Token       | Value  | px  |
|-------------|--------|-----|
| `--space-1` | 4px    | 4   |
| `--space-2` | 8px    | 8   |
| `--space-3` | 12px   | 12  |
| `--space-4` | 16px   | 16  |
| `--space-5` | 24px   | 24  |
| `--space-6` | 32px   | 32  |
| `--space-7` | 48px   | 48  |
| `--space-8` | 64px   | 64  |
| `--space-9` | 96px   | 96  |
| `--space-10`| 128px  | 128 |
| `--space-11`| 192px  | 192 |
| `--space-12`| 256px  | 256 |

**Rule:** Only use values from this scale. No 20px, 56px, or off-grid values.

---

## 04 — Border Radius

MagB uses rounded shapes — not sharp edges, not full-pill everywhere. Use the right radius for the right context.

| Token           | Value   | CSS Variable    | Usage                                    |
|-----------------|---------|-----------------|------------------------------------------|
| Small           | 6px     | `--radius-sm`   | Tags, chips, inline badges               |
| Medium          | 12px    | `--radius-md`   | Input fields, small UI components        |
| Large           | 20px    | `--radius-lg`   | Cards, panels, modals                    |
| XL              | 32px    | `--radius-xl`   | Featured cards, large containers         |
| 2XL             | 48px    | `--radius-2xl`  | Pill shapes, hero callout boxes          |
| Full            | 9999px  | `--radius-full` | Buttons (pill shape), avatar circles     |

> The shadcn `--radius` variable is set to `0.75rem` (12px = `--radius-md`) to match the default component feel.

---

## 05 — Elevation & Shadows

Shadows use `--color-ink` at low opacity — they always feel warm, never cold grey.

| Token        | Value                                      | Usage                           |
|--------------|--------------------------------------------|---------------------------------|
| `--shadow-0` | none                                       | Flat surfaces                   |
| `--shadow-sm`| `0 2px 8px rgba(29,29,27,0.06)`           | Cards at rest, subtle elevation |
| `--shadow-md`| `0 4px 24px rgba(29,29,27,0.08)`          | Cards on hover, popovers        |
| `--shadow-lg`| `0 12px 48px rgba(29,29,27,0.12)`         | Modals, dropdowns               |

---

## 06 — Motion

All motion tokens are in `styles/tokens.css`. The `@media (prefers-reduced-motion: reduce)` rule is already in place — animations collapse to 0.01ms for accessibility.

### Easing Curves

| Token          | Curve                                     | When to use                         |
|----------------|-------------------------------------------|-------------------------------------|
| `--ease-out`   | `cubic-bezier(0.22, 1, 0.36, 1)`         | Primary — confident deceleration    |
| `--ease-in-out`| `cubic-bezier(0.45, 0, 0.55, 1)`         | Elements arriving into view         |
| `--ease-in`    | `cubic-bezier(0.55, 0, 1, 0.45)`         | Elements leaving / exiting          |
| `--ease-snap`  | `cubic-bezier(0.25, 0.46, 0.45, 0.94)`   | Micro interactions, fast UI responses |

### Duration Scale

| Token             | Value  | Usage                                         |
|-------------------|--------|-----------------------------------------------|
| `--dur-instant`   | 80ms   | Press feedback, icon swaps                    |
| `--dur-fast`      | 150ms  | Hover color transitions, focus rings          |
| `--dur-normal`    | 250ms  | Button states, card hovers, nav links         |
| `--dur-medium`    | 350ms  | Panel slides, accordion open/close            |
| `--dur-slow`      | 500ms  | Page section reveals, modal entry             |
| `--dur-cinematic` | 700ms  | Hero entrance, full-page transitions          |

### Motion Rules

**Allowed:**
- Hover state — color/opacity changes using `--dur-fast` + `--ease-snap`
- Reveal animations — `--dur-slow` with stagger between siblings
- Card lift — `translateY(-6px)` + shadow on hover using `--dur-normal`
- Active press — `scale(0.97)` on `:active`

**Avoid:**
- Spring physics / bounce / overshoot
- Long fade-ins > `--dur-slow` (500ms)
- Parallax of any kind
- Auto-scrolling marquees
- Mesh gradients / color washes / glows

---

## 07 — UI Components (Surface Classes)

Pre-built surface and component classes are in `styles/surfaces.css`. Use these instead of writing raw Tailwind for common patterns.

### Cards

| Class            | Background           | Radius       | Hover                      | Use on                    |
|------------------|----------------------|--------------|----------------------------|---------------------------|
| `.ds-card`       | `--color-paper-dark` | `--radius-xl`| lift + shadow-md           | paper (`#FFFFFB`) sections|
| `.ds-card-paper` | `--color-paper`      | `--radius-xl`| lift + shadow-md           | paper-dark sections       |

Both cards: `padding: --space-6 (32px)`, `transition: transform + box-shadow`, `translateY(-6px)` on hover.

### Section Backgrounds

| Class              | Background           | Use case                                  |
|--------------------|----------------------|-------------------------------------------|
| `.ds-section-alt`  | `--color-paper-dark` | Alternate sections to create visual rhythm|

### Divider

`.ds-divider` — `1px solid --color-ink-20`. No height, no thickness. Subtle separation only.

### Buttons

All buttons share `.ds-btn` as the base:
- `font-family: --font-body`, size 15px, weight 500
- `padding: 14px 28px`
- `border-radius: --radius-full` (pill shape)
- `:active` → `scale(0.97)`

| Modifier Class      | Default state                         | Hover                          |
|---------------------|---------------------------------------|--------------------------------|
| `.ds-btn-primary`   | `bg-ink`, `text-paper`               | `bg-signal` (blue)             |
| `.ds-btn-secondary` | `border 1.5px ink`, `text-ink`       | `border-signal`, `text-signal` |
| `.ds-btn-ghost`     | `text-ink`, transparent bg           | animated underline (signal)    |

### Tags & Chips

| Class          | Style                                          | Use case                   |
|----------------|------------------------------------------------|----------------------------|
| `.ds-tag`      | `bg-signal-10`, `text-signal`, `font-mono`, uppercase | Skill tags, category chips |
| `.ds-tag-ink`  | `bg-ink-20`, `text-ink`                        | Neutral / secondary tags   |

Both tags: `font-size: --text-xs (12px)`, `letter-spacing: 0.06em`, `padding: 4px 10px`, `border-radius: --radius-sm (6px)`.

### Project Cards

`.ds-project-card` — large card with `.ds-project-image` image area:
- Image area: `200px` tall, dark gradient placeholder, scales `1.03` on parent hover
- Card: `border-radius: --radius-xl`, lifts on hover

### Inputs (shadcn default)

shadcn `<Input>` uses `--border` (ink-20), `--ring` (signal) on focus, `--radius` (12px). These are already wired via the bridge in `globals.css`.

---

## 08 — Layout

Defined in `styles/tokens.css`.

| Token               | Value   | Usage                        |
|---------------------|---------|------------------------------|
| `--max-width`       | 1280px  | Centered content container   |
| `--gutter-desktop`  | 32px    | Inner column gap, desktop    |
| `--gutter-mobile`   | 16px    | Inner column gap, mobile     |
| `--margin-desktop`  | 80px    | Outer page padding, desktop  |
| `--margin-mobile`   | 24px    | Outer page padding, mobile   |

### Page Structure

The portfolio uses a single-column content stream layout (not a fixed sidebar grid). Sections stack vertically and alternate between `--color-paper` and `--color-paper-dark` backgrounds using `.ds-section-alt` to create visual rhythm.

### Nav

Fixed top bar. Before scroll: transparent with light text. After scroll (`scrollY > 50`): `bg-paper/92` + `backdrop-blur-md` + shadow, with dark text. CTA button adapts between transparent-bordered and solid-ink states.

---

## 09 — Voice & Copy

> Write like a designer who ships, not like a personal statement.

| Element     | Rule                                                                  |
|-------------|-----------------------------------------------------------------------|
| Headlines   | Statements of craft and intent. Clear, direct, not hyperbolic.        |
| Eyebrows    | Section labels in mono uppercase — always numbered (01, 02, 03…).    |
| Outcomes    | Numerals + single noun. "+34% adoption." Never "drove significant gains." |
| First person| Sparingly. Let the work do the talking. Voice only at hero and footer. |
| Caps        | Tags and section numbers only. Never headlines or body text.          |
| Emoji       | Never. Use Unicode only (→ · × ↗).                                   |

---

## 10 — File Reference

| File                      | Role                                            |
|---------------------------|-------------------------------------------------|
| `styles/tokens.css`       | All CSS custom property definitions (source of truth) |
| `styles/surfaces.css`     | Card, button, section, divider classes          |
| `styles/typography.css`   | Heading, body, mono, tag semantic classes       |
| `app/globals.css`         | shadcn bridge + Tailwind v4 `@theme` block      |
| `app/layout.tsx`          | Google Font loading + font CSS variable binding |
| `components/ui/button.tsx`| shadcn `Button` with `cva` variants             |
