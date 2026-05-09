import { cn } from '@/lib/utils'

// ── Sub-types ─────────────────────────────────────────────────────────────────

/** A single outcome stat displayed beneath the case description */
export interface CaseStat {
  /** The metric value, e.g. "+30%", "100+", "6 mo" */
  value: string
  /** Short label below the value, e.g. "Beta engagement" */
  label: string
}

// ── Internal helpers ──────────────────────────────────────────────────────────

/** Renders an image slot or a styled dark placeholder */
function CaseImage({
  placeholder = '[ IMAGE ]',
  aspect = '3/2',
  dark = true,
  slot,
  className,
}: {
  placeholder?: string
  aspect?: string
  dark?: boolean
  slot?: React.ReactNode
  className?: string
}) {
  if (slot) {
    return <div className={cn('w-full overflow-hidden', className)}>{slot}</div>
  }
  return (
    <div
      className={cn(
        'w-full flex items-center justify-center ds-mono text-[11px] uppercase tracking-[0.08em]',
        dark ? 'bg-ink text-ink-60' : 'bg-paper-dark text-ink-60',
        className
      )}
      style={{ aspectRatio: aspect }}
    >
      {placeholder}
    </div>
  )
}

// ── Props ─────────────────────────────────────────────────────────────────────

export interface CaseStudyCardProps {
  /**
   * Layout variant — controls the overall structure:
   *
   *   featured   Wide horizontal: image left + full content with stats grid right.
   *              Use for the primary/hero case study at the top of the section.
   *
   *   standard   Vertical stack: image top + content below.
   *              Use in a 2-column grid for secondary cases.
   *
   *   reversed   Wide horizontal: pull-quote + content left, image right.
   *              Use to break the visual rhythm with text-first layout.
   *
   *   cinematic  Dark full-bleed spotlight — no image zone, oversized type.
   *              Use for thesis work, research, or a closing high-impact case.
   */
  variant?: 'featured' | 'standard' | 'reversed' | 'cinematic'

  /** Mono eyebrow line — "Category · Year" or "Role · Period" */
  meta: string

  title: string
  description: string

  /**
   * Pull-quote string (without quotation marks — they are added automatically).
   * Only rendered in the "reversed" variant.
   */
  quote?: string

  /**
   * Outcome stats shown beneath the description.
   * - "featured" renders all stats in a flex row
   * - "standard" renders only the first stat
   * - "reversed" renders only the first stat
   * - "cinematic" ignores stats
   */
  stats?: CaseStat[]

  link?: string
  /** Override for the CTA link text — defaults to "View case study →" */
  linkLabel?: string

  /** Text label inside the image placeholder, e.g. "[ IMAGE: case-01 / 3:2 ]" */
  imagePlaceholder?: string

  /**
   * Aspect ratio string for the image area — e.g. "3/2", "4/3", "4/5".
   * Ignored by the "cinematic" variant (no image zone).
   */
  imageAspect?: string

  /**
   * Pass a real <img> or component to replace the placeholder.
   * Ignored by the "cinematic" variant.
   */
  imageSlot?: React.ReactNode

  className?: string
}

// ── Component ─────────────────────────────────────────────────────────────────

export function CaseStudyCard({
  variant = 'standard',
  meta,
  title,
  description,
  quote,
  stats,
  link = '#',
  linkLabel = 'View case study →',
  imagePlaceholder = '[ IMAGE ]',
  imageAspect = '4/3',
  imageSlot,
  className,
}: CaseStudyCardProps) {

  // Shared sub-components used across variants

  const MetaLine = () => (
    <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.06em] mb-3 md:mb-4">
      {meta}
    </div>
  )

  const CaseLink = () => (
    <a
      href={link}
      className="font-body text-[14px] font-medium text-signal no-underline hover:opacity-70 transition-opacity duration-150"
    >
      {linkLabel}
    </a>
  )

  // ── featured ──────────────────────────────────────────────────────────────
  // Wide horizontal split: image fills the left half, content lives on the right.
  // Ideal for the first/hero case study — shows image, full description, and stats.
  if (variant === 'featured') {
    return (
      <div
        className={cn(
          'grid grid-cols-1 md:grid-cols-2 gap-8 bg-paper-dark rounded-xl overflow-hidden',
          className
        )}
      >
        <CaseImage
          placeholder={imagePlaceholder}
          aspect="3/2"
          dark
          slot={imageSlot}
          className="rounded-none"
        />

        <div className="p-8 md:p-12 flex flex-col justify-center">
          <MetaLine />

          <h3
            className="font-heading font-semibold text-ink m-0 mb-4"
            style={{ fontSize: 'clamp(22px, 2.5vw, 31px)', lineHeight: 1.2, letterSpacing: '-0.01em' }}
          >
            {title}
          </h3>

          <p className="font-body text-ink-60 text-[15px] leading-[1.65] m-0 mb-8">
            {description}
          </p>

          {/* Stats row — all stats rendered side by side */}
          {stats && stats.length > 0 && (
            <div className="flex flex-wrap gap-10 mb-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div
                    className="font-heading font-extrabold text-ink"
                    style={{
                      fontSize: 'clamp(28px, 3vw, 39px)',
                      lineHeight: 1.1,
                      letterSpacing: '-0.02em',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {s.value}
                  </div>
                  <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.06em] mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <CaseLink />
        </div>
      </div>
    )
  }

  // ── standard ─────────────────────────────────────────────────────────────
  // Vertical: image on top, content below.
  // Designed for a 2-column grid — shows only the first stat to keep it compact.
  if (variant === 'standard') {
    return (
      <div
        className={cn(
          'bg-paper-dark rounded-xl overflow-hidden group transition-all duration-250 hover:-translate-y-1.5 hover:shadow-md',
          className
        )}
      >
        <CaseImage
          placeholder={imagePlaceholder}
          aspect={imageAspect}
          dark
          slot={imageSlot}
        />

        <div className="p-8">
          <MetaLine />

          <h4
            className="font-heading font-semibold text-ink m-0 mb-3"
            style={{ fontSize: 'clamp(18px, 2vw, 24px)', lineHeight: 1.2, letterSpacing: '-0.01em' }}
          >
            {title}
          </h4>

          <p className="font-body text-ink-60 text-[14px] leading-[1.65] m-0 mb-5">
            {description}
          </p>

          {/* First stat only — compact single outcome */}
          {stats && stats.length > 0 && (
            <div className="mb-5">
              <div
                className="font-heading font-bold text-ink"
                style={{ fontSize: 'clamp(20px, 2vw, 28px)', lineHeight: 1.1, letterSpacing: '-0.01em' }}
              >
                {stats[0].value}
              </div>
              <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.06em] mt-1">
                {stats[0].label}
              </div>
            </div>
          )}

          <CaseLink />
        </div>
      </div>
    )
  }

  // ── reversed ─────────────────────────────────────────────────────────────
  // Wide horizontal: text content (+ optional pull-quote) on the left,
  // image on the right. Breaks the visual rhythm of the section.
  if (variant === 'reversed') {
    return (
      <div
        className={cn(
          'grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-paper-dark rounded-xl overflow-hidden',
          className
        )}
      >
        <div className="p-8 md:p-12">
          <MetaLine />

          {/* Pull-quote — italic, signal-flavoured — only shown when provided */}
          {quote && (
            <p
              className="font-heading font-semibold text-ink mb-6"
              style={{
                fontSize: 'clamp(16px, 1.8vw, 20px)',
                lineHeight: 1.5,
                letterSpacing: '-0.01em',
                fontStyle: 'italic',
              }}
            >
              &ldquo;{quote}&rdquo;
            </p>
          )}

          <h3
            className="font-heading font-semibold text-ink m-0 mb-4"
            style={{ fontSize: 'clamp(22px, 2.5vw, 31px)', lineHeight: 1.2, letterSpacing: '-0.01em' }}
          >
            {title}
          </h3>

          <p className="font-body text-ink-60 text-[15px] leading-[1.65] m-0 mb-6">
            {description}
          </p>

          {/* First stat only */}
          {stats && stats.length > 0 && (
            <div className="mb-8">
              <div
                className="font-heading font-bold text-ink"
                style={{ fontSize: 'clamp(20px, 2vw, 28px)', lineHeight: 1.1 }}
              >
                {stats[0].value}
              </div>
              <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.06em] mt-1">
                {stats[0].label}
              </div>
            </div>
          )}

          <CaseLink />
        </div>

        <CaseImage
          placeholder={imagePlaceholder}
          aspect={imageAspect || '4/5'}
          dark
          slot={imageSlot}
          className="rounded-none"
        />
      </div>
    )
  }

  // ── cinematic ─────────────────────────────────────────────────────────────
  // Dark full-bleed panel — no image zone, oversized heading, light body text.
  // Use for thesis research, awards, or a high-impact closing case.
  // The description becomes the research summary; linkLabel becomes the CTA.
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ background: 'linear-gradient(135deg, #2a2a28 0%, var(--color-ink) 100%)' }}
    >
      <div
        className="max-w-[1280px] mx-auto px-6 md:px-20 py-24 md:py-40"
        style={{ paddingBottom: 'clamp(80px, 12vw, 192px)' }}
      >
        {/* Eyebrow — light text on dark */}
        <div className="ds-mono text-paper/60 text-[11px] uppercase tracking-[0.08em] mb-8">
          {meta}
        </div>

        {/* Oversized heading */}
        <h2
          className="font-heading font-extrabold text-paper m-0 mb-8 max-w-[700px]"
          style={{
            fontSize: 'clamp(36px, 6vw, 80px)',
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
          }}
        >
          {title}
        </h2>

        {/* Body summary */}
        <p className="font-body text-paper/70 text-[17px] leading-[1.65] max-w-[520px] m-0 mb-10">
          {description}
        </p>

        {/* Underline-style link — lighter weight than the standard CaseLink */}
        <a
          href={link}
          className="font-body text-[15px] font-medium text-paper/90 no-underline hover:text-paper transition-colors duration-150 border-b border-paper/30 hover:border-paper pb-0.5"
        >
          {linkLabel}
        </a>
      </div>
    </div>
  )
}
