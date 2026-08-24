# Design Theme Specification — Field Notes
**Theme:** A calm systems-thinker who notices patterns the way water shows ripples.

> Visiting the site should feel like standing at a still lake at golden hour while somehow also sensing the person could build you anything. Calm surface, systems underneath, joy in discovering it.

This is the living source of truth for the site's design language. It supersedes [`design-system-spec.md`](./design-system-spec.md) (the previous "MagB" theme, kept temporarily as a reference during migration — see §11).

---

## 01 — Color Tokens

All colors are defined in `styles/tokens.css`. There are two base tones and three accents, each with exactly one job — they are not interchangeable.

### Palette

| CSS Variable          | Hex / Value        | Usage                                              |
|-----------------------|---------------------|-----------------------------------------------------|
| `--color-paper`        | `#FAF7F2`           | Warm off-white — page background. Never stark white. |
| `--color-ink`          | `#2E2A26`           | Soft charcoal-brown — primary text. Never pure black. |
| `--color-moss`         | `#4A6350`           | Primary accent — systems/growth/calm, active states, key node color |
| `--color-gold`         | `#C9924D`           | Secondary "joy" accent — hover states, one highlight per section. **Used sparingly.** |
| `--color-ink-blue`     | `#3A4A55`           | Structural accent — mono labels + constellation lines **only** |
| `--color-ink-60`       | `#2E2A2699` (60%)   | Secondary text, captions, meta                      |
| `--color-ink-20`       | `#2E2A2633` (20%)   | Dividers, borders, subtle separators                |
| `--color-moss-10`      | `#4A63501A` (10%)   | Subtle moss backgrounds — e.g. skill pills          |
| `--color-gold-10`      | `#C9924D1A` (10%)   | Subtle gold backgrounds — shadcn `--accent`         |
| `--color-ink-blue-10`  | `#3A4A551A` (10%)   | Subtle ink-blue backgrounds — tag fills, inline code |
| `--color-paper-dark`   | `#F2EEE6`           | Alternate section backgrounds, card depth. *(Derived — no value given in the source spec; eyeball-check if revisited.)* |
| `--color-ink-deep`     | `#221F1B`           | Deeper shadow tone for dark gradients (hero, cinematic cards). *(Derived.)* |

### Which accent, when

This table is the single most important thing in this document — it's the difference between the theme reading as intentional versus gold "splattered" everywhere.

| Role | Color | Examples |
|---|---|---|
| **Hover** (`:hover`, `group-hover:`) | gold | button hovers, nav underline, card link hovers |
| **Active / selected / live state** | moss | carousel active dot, work-chip "current employer", pulsing status dot, focus ring (`--ring`) |
| **Mono / tag / label content** | ink-blue | `.ds-tag`, `.ds-label` (coordinate-tick / metadata) |
| **One deliberate highlight per section** | gold, at rest | e.g. the "Currently → Open to roles" stat in About, the testimonial quote glyph |

**Dark-background exception:** `.ds-label`'s ink-blue color assumes a paper (light) background. On dark surfaces (the hero, footer, cinematic case-study variant, dark image placeholders), mono/eyebrow text uses a paper-toned treatment instead (`ds-mono font-light text-paper/60`–`/70`) — ink-blue has poor contrast against `--color-ink`/`--color-ink-deep`. Don't apply `.ds-label` on a dark surface without checking contrast first.

### shadcn Bridge (`app/globals.css`)

shadcn components use their own variable names, mapped to Field Notes values so every shadcn primitive automatically uses the palette. **This bridge hardcodes hex literals, not `var()` references** — if a token value above ever changes, the corresponding line in `app/globals.css`'s `:root` block (and its `@theme inline` counterpart) must be updated too, or the change only half-applies.

| shadcn Variable        | Maps to |
|------------------------|---------|
| `--background` / `--card` / `--popover` | `--color-paper` |
| `--foreground` / `--card-foreground` / `--popover-foreground` | `--color-ink` |
| `--primary`            | `--color-moss` |
| `--accent`             | `--color-gold-10` |
| `--accent-foreground`  | `--color-gold` |
| `--secondary` / `--muted` | `--color-paper-dark` |
| `--muted-foreground`   | `--color-ink-60` |
| `--border` / `--input`  | `--color-ink-20` |
| `--ring`               | `--color-moss` (functional focus ring — accessibility, not a "joy note") |
| `--destructive`        | unchanged (`oklch` red) — the spec gives no error-state color guidance; revisit if needed |

---

## 02 — Typography

Font tokens are in `styles/tokens.css`. Semantic classes are in `styles/typography.css`.

### Font Stack

| Role    | Font                | Loaded via | Notes |
|---------|---------------------|------------|-------|
| Heading | **Fraunces**        | `next/font/google`, variable, `axes: ['opsz']` | Warm organic serif. **Never exceed weight 500** — `--weight-semibold/bold/extrabold` were deleted from tokens entirely so misuse fails at build time rather than drifting silently. |
| Body    | **Karla**           | `next/font/google`, variable | Humanist sans. Regular for body, medium for emphasis — never bold-for-shouting. |
| Mono    | **IBM Plex Mono**   | `next/font/google`, weight `300` (Light) only | System/label font — case-study numbers, dates, tags, coordinate labels. Never more than a few words per instance. |

> Geist Sans/Mono are still loaded in `app/layout.tsx` but orphaned (unused, pre-existing) — harmless, candidate for a separate cleanup pass.

### Type Scale — responsive

| Token | Value | px range | Usage |
|---|---|---|---|
| `--text-display` | `clamp(3rem, 8vw, 6rem)` | 48–96px | Hero headline — matches the spec's stated range exactly |
| `--text-h1`       | `clamp(2.25rem, 6vw, 4.5rem)` | 36–72px | Footer CTA, cinematic case-study headline |
| `--text-h2`       | `clamp(1.75rem, 4.5vw, 3.052rem)` | 28–49px | Section headings |
| `--text-h3`       | `clamp(1.5rem, 3vw, 2.441rem)` | 24–39px | Stat figures, sub-headings |
| `--text-h4`       | `clamp(1.375rem, 2vw, 1.953rem)` | 22–31px | Card titles |
| `--text-h5`       | `1.563rem` (static) | ~25px | Labels with hierarchy |

Headings previously used inline `style={{fontSize: 'clamp(...)', letterSpacing: ...}}` plus a `font-bold`/`font-semibold`/`font-extrabold` utility, scattered per component. These now live entirely in the semantic classes (`.ds-display`, `.ds-h1`–`.ds-h5`) — apply the class, don't re-add inline overrides.

### Weights, Letter-Spacing

- Weights: `--weight-light` (300), `--weight-regular` (400), `--weight-medium` (500 — the ceiling for Fraunces).
- Letter-spacing is generous-positive at display size, tapering to neutral at smaller heading tiers (the source spec only specified display size; the taper down to `.ds-h5` is an interpretation — worth an eyeball check if the type scale changes again).
- `--ls-label: 0.06em` — the coordinate-tick / mono-label tracking (spec's 0.05–0.08em band).

### Headline case rule

**Sentence case only, never all-caps.** This isn't CSS-enforced (nothing stops a component from typing `text-transform: uppercase` on a heading) — it's an authoring discipline. Only `.ds-tag`/`.ds-label` are uppercase, by design.

---

## 03 — Spacing

8px base unit. Tokens are named by literal px value (not index number) specifically so the spec's "loose macro / tight micro" contrast is legible from the token name itself.

| Token | Value | Band |
|---|---|---|
| `--space-4` / `--space-8` | 4px / 8px | micro — system-label cluster spacing |
| `--space-16` / `--space-24` / `--space-40` / `--space-64` | 16–64px | general UI spacing |
| `--space-96` / `--space-144` | 96px / 144px | macro — generous vertical rhythm between sections |

`--max-content-width: 720px` — calm reading measure for prose; full-bleed for photo/grain backgrounds.

Section vertical padding across the site now uses `var(--space-96)` directly (previously per-component `clamp()` values with inconsistent ranges).

---

## 04 — Border Radius

Unchanged from the previous theme — the source spec gave no radius guidance. `--radius-sm` (6px) through `--radius-full` (pill), same as before.

---

## 05 — Elevation & Shadows

Same structure as before, retinted to the new ink: `--shadow-sm/md/lg` now use `rgba(46, 42, 38, …)` instead of the old ink's rgb.

---

## 06 — Motion

### New tokens (`styles/tokens.css`)

| Token | Value | Usage |
|---|---|---|
| `--ease-calm`  | `cubic-bezier(0.25, 0.8, 0.4, 1)` | Section reveals — settling, not bouncing |
| `--dur-hover`  | 200ms | Gold accent fade-in on hover |
| `--dur-reveal` | 400ms | Section reveal — fade + upward drift |
| `--dur-draw`   | 500ms | Constellation line draw-in |

Existing `--ease-out/in-out/in/snap` and the `--dur-instant/fast/normal/medium/slow/cinematic` scale are retained for UI transitions that aren't a hover-gold-fade or section-reveal (e.g. nav scroll-state background swap).

### ⚠️ Deferred: "no scale/bounce" hover rule

The source spec says hover states should be a **color fade only — no scale, no bounce**. This has **not** been applied yet: card hover-lift (`translateY`) and the button `:active` press-scale (`scale(0.97)`) are all still in place, unchanged from the previous theme. Only hover *colors* moved to the new palette (blue → gold/moss/ink-blue per §01). This was an explicit scope decision for the first re-theme pass — removing all scale-based feedback is a bigger interaction change than a color swap and needs its own review before landing.

### Signature elements (`styles/motion.css`, all shipped)

- **Section reveal** — `.ds-reveal` / `<Reveal>` (`components/ui/reveal.tsx`): fade + 16px upward drift on first scroll-into-view, via `hooks/useInView.ts` (IntersectionObserver). Adopted across About/Playground/Case Studies/Testimonials. Hero keeps its own load-time stagger (`.ds-hero-fade-up`, `.ds-hero-pulse`) since it's above the fold.
- **Constellation** — `<Constellation>` (`components/ui/constellation.tsx`): SVG nodes + dotted connecting lines, `stroke-dashoffset` draw-in on scroll-into-view. Currently used once, as the quiet system-mark in the cinematic case-study card's corner.
- **Coordinate tick** — `<CoordinateTick>` (`components/ui/coordinate-tick.tsx`): the "04 · label" specimen-tag metadata marker. Used for section eyebrows (About/Playground/Case Studies/Testimonials) and available for case-study/chat-card metadata.
- **Corner brackets** — `.ds-bracket-frame` (`styles/motion.css`): four-corner crop-mark frame via layered `background-image` gradients (not the `⌐` glyph — asymmetric and font-dependent). Applied to case-study image placeholders; override `--bracket-color` for dark surfaces (ink-blue is too low-contrast there).
- **Fine grid texture** — `.ds-edge-grid` (`styles/motion.css`): 2–4% opacity column grid, masked to the container's edges only. Applied to the cinematic case-study variant.
- **Ripple divider** — `<RippleDivider>` (`components/ui/ripple-divider.tsx`): the signature recurring wavy-line mark, used between major page sections in `app/page.tsx`. `.ds-divider` (flat 1px line) remains for tight in-card contexts.
- **Grain drift** — `.ds-grain-drift` (`styles/motion.css`): defined, not yet applied — there's no real photography in the codebase yet (only text placeholders). Apply once actual images/grain overlays exist.
- **Reduced motion**: the global rule in `tokens.css` zeroes all `animation`/`transition` durations, but that alone turns an `infinite` loop into a near-instant repaint thrash rather than stopping it. Any new ambient/looping animation (like `.ds-hero-pulse`, `.ds-grain-drift`) needs an explicit `animation: none !important` override in the `prefers-reduced-motion` block — see `styles/motion.css`.

### ⚠️ Deferred: hero ripple-on-click interaction

The spec's single signature hero interaction — clicking/dragging the hero causes a water-ripple distortion that briefly reveals a grid/system layer underneath — is **not implemented**. This is the most novel/complex piece of the spec and was explicitly deferred to a follow-up task. When picked up, the leading approach is a CSS `mask-image`/`@property --ripple-r` hybrid (an expanding radial mask over a hidden `.ds-edge-grid` layer) rather than SVG `feTurbulence` or canvas — see prior planning notes for the full option comparison.

---

## 07 — UI Components

Pre-built classes are in `styles/surfaces.css` and `styles/typography.css`.

| Class | Notes |
|---|---|
| `.ds-card` / `.ds-card-paper` | Padding now `var(--space-24)` (was a nonstandard 32px). Hover lift unchanged (see deferred motion note above). |
| `.ds-btn-primary` / `-secondary` / `-ghost` | Hover recolored signal→gold. Press-scale unchanged (deferred). |
| `.ds-tag` / `.ds-tag-ink` | Recolored to ink-blue (was signal-blue) — tags are mono/label content, not a hover or active state. |
| `.ds-label` | **New.** The coordinate-tick / mono-metadata treatment: IBM Plex Mono Light, 12px, uppercase, 0.06em tracking, ink-blue. Don't use on dark backgrounds (see §01 exception). |
| `.ds-code-inline` | **New.** Fixes a pre-existing bug where inline code (`markdown.tsx`) used `bg-primary-foreground`, which resolved to paper-on-paper (invisible) once `--primary-foreground` became paper. Now a distinct ink-blue-tinted pill. |
| `.ds-project-image` gradient | Recolored from a hardcoded `#2a2a28` to `var(--color-ink-deep)` — same fix applied to `HeroSection.tsx` and `case-study-card.tsx`'s cinematic variant, which had independent copies of the same hardcoded hex. |

### Chat cards

`SkillsCard`, `TimelineCard`, `ProjectCard`, `CTACard` (`components/chat/cards/`) were the only files with zero token usage (raw Tailwind neutrals, `text-blue-500`, dead `dark:` variants — confirmed no dark-mode infrastructure exists anywhere in the app). All four are now tokenized: `text-ink`/`text-ink-60` for hierarchy, `.ds-label` for dates/categories, `bg-moss-10`/`text-moss` for skill pills, `text-moss` → `hover:text-gold` for outbound links, and the CTA button recolored to ink/paper/gold-hover. `dark:` variants were dropped rather than extended.

### Code syntax highlighting

`components/ui/code-block.tsx` replaced the hardcoded Shiki `"github-light"` theme (no bundled theme has a warm off-white background) with a small custom theme built from the palette: moss for keywords/control flow, gold for strings, ink-blue for types/constants/numbers. See the `fieldNotesTheme` object in that file if the token mapping needs refining.

---

## 08 — Layout

Unchanged (`--max-width: 1280px`, gutters, margins) — the source spec didn't call for layout changes beyond the new `--max-content-width: 720px` prose measure (§03), which isn't yet applied anywhere (no long-form prose exists in the site today; apply it if/when case-study body copy grows).

---

## 09 — Voice & Copy

**Not applied this pass** — this was scoped as a visual-theme-only change. Documented here so the target is on record for whoever picks up the content pass:

> Archetype: field-notes naturalist, not lecturer. First person, sentence case, no jargon, no "passionate about." Favor noticing over explaining ("Noticed users hesitated right here" not "I identified a usability issue"). Warmth through precision of detail, not adjectives ("three redesigns, one shipped" beats "extensive iterative process").

This would touch: `lib/systemPrompt.ts` (currently says "warm, professional, and concise," and Format B leans on `**bold**`-heavy markdown emphasis — both in tension with the naturalist/understatement voice), and the visible prose in `HeroSection`/`AboutSection`/`CaseStudiesSection`/`TestimonialsSection`. None of that copy has been touched.

---

## 10 — Gaps & Open Questions

- `--color-paper-dark` and `--color-ink-deep` are derived, not spec'd — worth a deliberate eyeball pass rather than treating as final.
- The CTA-link resting color (case-study cards, playground cards) was set to moss rather than gold, reasoning that a per-card repeating element shouldn't be the "one gold highlight." This is a judgment call, not a spec requirement — revisit if it reads too muted.
- `--destructive` (shadcn) is untouched — the source spec gives no error/destructive-state color guidance.
- The three deferred items in §06/§09 (hero ripple-click, scale/bounce removal, content voice) are the natural next phases.

---

## 11 — File Reference

| File | Role |
|---|---|
| `styles/tokens.css` | All CSS custom property definitions (source of truth) |
| `styles/motion.css` | Reveal/grid/bracket/grain motion primitives + new easing/duration tokens |
| `styles/surfaces.css` | Card, button, section, divider classes |
| `styles/typography.css` | Heading, body, mono, tag, label semantic classes |
| `app/globals.css` | shadcn bridge + Tailwind v4 `@theme` block |
| `app/layout.tsx` | Google Font loading (Fraunces/Karla/IBM Plex Mono) |
| `hooks/useInView.ts` | Scroll-into-view hook powering reveals + constellation draw-in |
| `components/ui/reveal.tsx` | Scroll-reveal wrapper |
| `components/ui/constellation.tsx` | SVG signature system-mark |
| `components/ui/coordinate-tick.tsx` | Specimen-tag metadata label |
| `components/ui/ripple-divider.tsx` | Signature wavy section divider |
| `components/ui/button.tsx` | shadcn `Button` + `magb-*` portfolio variants |
| [`design-system-spec.md`](./design-system-spec.md) | Previous "MagB" theme — superseded, kept temporarily during migration |
