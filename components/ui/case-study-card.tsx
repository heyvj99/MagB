import { cn } from '@/lib/utils'
import { Constellation } from './constellation'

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
  fill = false,
  slot,
  className,
}: {
  placeholder?: string
  aspect?: string
  dark?: boolean
  /** When true, ignores aspect ratio and stretches to fill the parent's height */
  fill?: boolean
  slot?: React.ReactNode
  className?: string
}) {
  if (slot) {
    return <div className={cn('w-full overflow-hidden', fill && 'h-full', className)}>{slot}</div>
  }
  return (
    <div
      className={cn(
        'w-full flex items-center justify-center ds-mono font-light text-[11px] uppercase tracking-[0.08em] ds-bracket-frame',
        dark ? 'bg-ink text-ink-60' : 'bg-paper-dark text-ink-60',
        fill && 'h-full',
        className
      )}
      style={{
        // fill mode: let the grid/flex parent control the height entirely
        ...(fill ? {} : { aspectRatio: aspect }),
        ['--bracket-color' as string]: dark ? 'var(--color-ink-20)' : 'var(--color-ink-blue)',
      }}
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

  /**
   * Tag labels shown below the image on standard cards.
   * First tag is rendered in moss (company/primary label);
   * the rest are rendered in ink-60 (neutral category tags).
   * When provided, replaces the mono eyebrow meta line.
   */
  tags?: string[]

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
  tags,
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
    <div className="ds-label mb-3 md:mb-4">
      {meta}
    </div>
  )

  /**
   * Tags row — first tag is moss (company/primary), rest are ink-60 (neutral).
   * Only used when the `tags` prop is provided; falls back to MetaLine otherwise.
   */
  const TagsRow = () => (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 md:mb-4">
      {(tags ?? []).map((tag, i) => (
        <span
          key={tag}
          className={cn(
            'ds-small font-medium',
            i === 0 ? 'text-moss' : 'text-ink-60'
          )}
        >
          {tag}
        </span>
      ))}
    </div>
  )

  const CaseLink = () => (
    <a
      href={link}
      className="ds-small font-medium text-moss no-underline hover:text-gold transition-colors duration-150"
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
          'grid grid-cols-1 md:grid-cols-2 gap-8 bg-paper-dark ds-radius-lg overflow-hidden',
          className
        )}
      >
        <CaseImage
          placeholder={imagePlaceholder}
          dark
          fill
          slot={imageSlot}
          className="rounded-none"
        />

        <div className="flex flex-col justify-center" style={{ padding: 'var(--space-24) var(--space-40)' }}>
          {tags && tags.length > 0 ? <TagsRow /> : <MetaLine />}

          <h3 className="ds-h4 text-ink m-0 mb-4">
            {title}
          </h3>

          <p className="ds-body text-ink-60 m-0 mb-8">
            {description}
          </p>

          {/* Stats row — all stats rendered side by side */}
          {stats && stats.length > 0 && (
            <div className="flex flex-row gap-10 mb-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="ds-h3 text-ink" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {s.value}
                  </div>
                  <div className="ds-label mt-1">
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
          'h-full flex flex-col bg-paper-dark ds-radius-lg overflow-hidden group transition-all duration-250 hover:-translate-y-1 hover:shadow-md',
          className
        )}
      >
        <CaseImage
          placeholder={imagePlaceholder}
          aspect={imageAspect}
          dark
          slot={imageSlot}
        />

        {/* flex-1 makes this grow to fill remaining card height */}
        <div className="flex flex-col flex-1" style={{ padding: 'var(--space-24)' }}>
          {/* Tags row overrides the mono eyebrow when tags are provided */}
          {tags && tags.length > 0 ? <TagsRow /> : <MetaLine />}

          <h4 className="ds-h4 text-ink m-0 mb-3">
            {title}
          </h4>

          <p className="ds-body text-ink-60 m-0 mb-5">
            {description}
          </p>

          {/* First stat only — compact single outcome */}
          {stats && stats.length > 0 && (
            <div className="mb-5">
              <div className="ds-h4 text-ink" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {stats[0].value}
              </div>
              <div className="ds-label mt-1">
                {stats[0].label}
              </div>
            </div>
          )}

          {/* mt-auto pins the CTA to the bottom regardless of content length */}
          <div className="mt-auto">
            <CaseLink />
          </div>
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
          'grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-paper-dark ds-radius-lg overflow-hidden',
          className
        )}
      >
        <div style={{ padding: 'var(--space-24) var(--space-40)' }}>
          <MetaLine />

          {/* Pull-quote — italic, only shown when provided */}
          {quote && (
            <p
              className="font-heading font-medium text-ink mb-6"
              style={{
                fontSize: 'clamp(16px, 1.8vw, 20px)',
                lineHeight: 1.5,
                letterSpacing: '0em',
                fontStyle: 'italic',
              }}
            >
              &ldquo;{quote}&rdquo;
            </p>
          )}

          <h3 className="ds-h4 text-ink m-0 mb-4">
            {title}
          </h3>

          <p className="ds-body text-ink-60 m-0 mb-6">
            {description}
          </p>

          {/* First stat only */}
          {stats && stats.length > 0 && (
            <div className="mb-8">
              <div className="ds-h4 text-ink" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {stats[0].value}
              </div>
              <div className="ds-label mt-1">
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
      className={cn('relative overflow-hidden ds-edge-grid', className)}
      style={{ background: 'linear-gradient(135deg, var(--color-ink-deep) 0%, var(--color-ink) 100%)' }}
    >
      {/* Signature system-mark — quietly present in the research spotlight's corner */}
      <Constellation
        nodes={[{ x: 10, y: 60 }, { x: 70, y: 20 }, { x: 130, y: 55 }, { x: 100, y: 100 }]}
        connections={[[0, 1], [1, 2], [2, 3], [0, 3]]}
        width={160}
        height={120}
        className="absolute right-6 top-8 md:right-16 opacity-70 pointer-events-none"
      />

      <div
        className="ds-container py-24 md:py-40"
        style={{ paddingBottom: 'var(--space-96)' }}
      >
        {/* Eyebrow — light text on dark */}
        <div className="ds-mono font-light text-paper/60 text-[11px] uppercase tracking-[0.08em] mb-8">
          {meta}
        </div>

        {/* Oversized heading */}
        <h2 className="ds-h1 text-paper m-0 mb-8 max-w-[700px]">
          {title}
        </h2>

        {/* Body summary */}
        <p className="ds-lead text-paper/70 max-w-[520px] m-0 mb-10">
          {description}
        </p>

        {/* Underline-style link */}
        <a
          href={link}
          className="ds-body font-medium text-paper/90 no-underline hover:text-gold transition-colors duration-150 border-b border-paper/30 hover:border-gold pb-0.5"
        >
          {linkLabel}
        </a>
      </div>
    </div>
  )
}
