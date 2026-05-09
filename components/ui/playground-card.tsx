import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ── Size Variants ─────────────────────────────────────────────────────────────
//
//   sm   Compact — for sidebars or narrow columns, no hover lift
//   md   Default — standard 2×2 grid card with subtle hover lift   ← default
//   lg   Featured — full-width spotlight with stronger hover lift
//
const playgroundCardVariants = cva(
  // Base: shared structure, white surface, large radius, smooth transitions
  'bg-paper rounded-[var(--radius-xl)] overflow-hidden group transition-all duration-250',
  {
    variants: {
      size: {
        sm: '',
        md: 'hover:-translate-y-1.5 hover:shadow-md',
        lg: 'hover:-translate-y-2 hover:shadow-lg',
      },
    },
    defaultVariants: { size: 'md' },
  }
)

// ── Props ─────────────────────────────────────────────────────────────────────

export interface PlaygroundCardProps
  extends VariantProps<typeof playgroundCardVariants> {
  /** Mono label rendered as a signal-tinted chip above the title */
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
    size === 'sm' ? 'p-5' : size === 'lg' ? 'p-10 md:p-12' : 'p-7 md:p-8'

  // Title font size scales with card size
  const titleSize =
    size === 'sm'
      ? '15px'
      : size === 'lg'
        ? 'clamp(20px, 2.5vw, 28px)'
        : 'clamp(18px, 2vw, 22px)'

  return (
    <div className={cn(playgroundCardVariants({ size }), className)}>

      {/* ── Image area — fixed 16:9 aspect ratio ── */}
      <div
        className="w-full bg-ink flex items-center justify-center ds-mono text-ink-60 text-[11px] uppercase tracking-[0.08em]"
        style={{ aspectRatio: '16/9' }}
      >
        {imageSlot ?? '[ IMAGE: 16:9 ]'}
      </div>

      {/* ── Text content ── */}
      <div className={contentPad}>

        {/* Category chip */}
        <div className="ds-tag mb-4">{tag}</div>

        {/* Title */}
        <h3
          className="font-heading font-semibold text-ink m-0 mb-3"
          style={{ fontSize: titleSize, lineHeight: 1.2, letterSpacing: '-0.01em' }}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="font-body text-ink-60 text-[14px] leading-[1.65] m-0 mb-6">
          {description}
        </p>

        {/* CTA link */}
        <a
          href={link}
          className="font-body text-[14px] font-medium text-signal no-underline hover:opacity-70 transition-opacity duration-150"
        >
          {linkLabel}
        </a>
      </div>
    </div>
  )
}
