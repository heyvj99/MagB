import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ── Size Variants ─────────────────────────────────────────────────────────────
//
//   sm   Compact — for sidebars or narrow columns, no hover lift
//   md   Default — standard 2×2 grid card with subtle hover lift   ← default
//   lg   Featured — full-width spotlight with stronger hover lift
//
const playgroundCardVariants = cva(
  'bg-paper ds-radius-lg overflow-hidden group transition-all duration-250',
  {
    variants: {
      size: {
        sm: '',
        md: 'hover:-translate-y-1 hover:shadow-md',
        lg: 'hover:-translate-y-1 hover:shadow-md',
      },
    },
    defaultVariants: { size: 'md' },
  }
)

// ── Props ─────────────────────────────────────────────────────────────────────

export interface PlaygroundCardProps
  extends VariantProps<typeof playgroundCardVariants> {
  /** Mono label rendered as a chip above the title */
  tag: string
  title: string
  description: string
  /** URL the explore link points to */
  link?: string
  /** Override the explore link text — defaults to "Explore →" */
  linkLabel?: string
  /**
   * Pass a real <img> or illustration here.
   * Omit to render a 16:9 dark placeholder.
   */
  imageSlot?: React.ReactNode
  className?: string
}

// ── Component ─────────────────────────────────────────────────────────────────

export function PlaygroundCard({
  tag,
  title,
  description,
  link = '#',
  linkLabel = 'Explore →',
  imageSlot,
  size = 'md',
  className,
}: PlaygroundCardProps) {
  // Content padding scales with card size
  const contentPad =
    size === 'sm' ? 'p-[var(--space-16)]' :
    size === 'lg' ? 'p-[var(--space-40)]' :
    'p-[var(--space-24)]'

  // Title tier scales with card size — maps onto the semantic type classes
  const titleClass = size === 'lg' ? 'ds-h3' : 'ds-h4'

  return (
    <div className={cn(playgroundCardVariants({ size }), className)}>

      {/* ── Image area — fixed 16:9 aspect ratio ── */}
      {/* On dark ink bg: paper-toned mono, not .ds-label's ink-blue (too low-contrast here) */}
      <div
        className="w-full bg-ink flex items-center justify-center ds-mono font-light text-paper/60 text-[11px] uppercase tracking-[0.08em]"
        style={{ aspectRatio: '16/9' }}
      >
        {imageSlot ?? '[ IMAGE: 16:9 ]'}
      </div>

      {/* ── Text content ── */}
      <div className={contentPad}>

        {/* Category chip */}
        <div className="ds-tag mb-4">{tag}</div>

        {/* Title */}
        <h3 className={cn(titleClass, 'text-ink m-0 mb-3')}>
          {title}
        </h3>

        {/* Description */}
        <p className="ds-body text-ink-60 m-0 mb-6">
          {description}
        </p>

        {/* CTA link — moss at rest, gold on hover */}
        <a
          href={link}
          className="ds-small font-medium text-moss no-underline hover:text-gold transition-colors duration-150"
        >
          {linkLabel}
        </a>
      </div>
    </div>
  )
}
