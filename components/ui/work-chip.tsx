import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ── Variants ──────────────────────────────────────────────────────────────────
//
//   variant
//   ├── default   Neutral bordered pill — past or peer companies      ← default
//   └── active    Signal-tinted — highlights the current/featured employer
//
//   size
//   ├── sm        Compact — for inline, mobile, or tight rows
//   └── md        Standard — default About section company row        ← default
//
const workChipVariants = cva(
  // Base: shared pill structure — mono font, centered, bordered, no text-transform
  'flex items-center justify-center ds-mono font-light tracking-[0.06em] ds-radius-md border shrink-0',
  {
    variants: {
      variant: {
        // Neutral: muted text on slightly darker paper, subtle ink border
        default: 'bg-paper-dark border-ink-20 text-ink-60',
        // Active: moss tint bg + border, moss text — draws the eye (active/live state)
        active: 'bg-moss-10 border-moss/30 text-moss',
      },
      size: {
        sm: 'h-9 min-w-[96px] px-3 text-[10px]',
        md: 'h-12 min-w-[144px] px-4 text-[11px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

// ── Props ─────────────────────────────────────────────────────────────────────

export interface WorkChipProps extends VariantProps<typeof workChipVariants> {
  /** Company or employer name displayed inside the chip */
  name: string

  /**
   * Optional icon or logo rendered to the left of the name.
   * Pass an <img> or SVG component — sized to 16px automatically.
   */
  logoSlot?: React.ReactNode

  className?: string
}

// ── Component ─────────────────────────────────────────────────────────────────

export function WorkChip({ name, logoSlot, variant, size, className }: WorkChipProps) {
  return (
    <div className={cn(workChipVariants({ variant, size }), className)}>
      {/* Logo slot — only rendered when a logo is provided */}
      {logoSlot && (
        <span className="mr-2 flex items-center *:w-4 *:h-4">
          {logoSlot}
        </span>
      )}
      {name}
    </div>
  )
}
