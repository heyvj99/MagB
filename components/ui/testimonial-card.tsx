import { cn } from '@/lib/utils'

// ── Size Variants ─────────────────────────────────────────────────────────────
//
//   sm   Compact — for sidebars or dense layouts
//   md   Default — main carousel card                             ← default
//   lg   Spotlight — single large featured testimonial
//

// ── Props ─────────────────────────────────────────────────────────────────────

export interface TestimonialCardProps {
  /** The testimonial text — no quotation marks needed, they are added */
  text: string

  /** Full name of the person giving the testimonial */
  name: string

  /** Job title, company, or role line shown below the name */
  role: string

  /**
   * Single character shown in the avatar circle.
   * Defaults to the first letter of `name` when omitted.
   */
  avatarInitial?: string

  /**
   * Display size:
   *   sm  — compact card, tighter padding, smaller text
   *   md  — default carousel card
   *   lg  — large spotlight card with generous padding
   */
  size?: 'sm' | 'md' | 'lg'

  className?: string
}

// ── Component ─────────────────────────────────────────────────────────────────

export function TestimonialCard({
  text,
  name,
  role,
  avatarInitial,
  size = 'md',
  className,
}: TestimonialCardProps) {
  // Falls back to first letter of name when no custom initial is provided
  const initial = avatarInitial ?? name[0]

  // Padding scales with size
  const pad =
    size === 'sm' ? 'p-6' :
    size === 'lg' ? 'p-12 md:p-16' :
    'p-8 md:p-12'

  // Opening quote mark scales with size
  const quoteSize =
    size === 'sm' ? 40 :
    size === 'lg' ? 80 :
    64

  // Body text size scales with size
  const textSize =
    size === 'sm' ? '15px' :
    size === 'lg' ? 'clamp(20px, 2.5vw, 26px)' :
    'clamp(17px, 2vw, 22px)'

  // Max-width constraint — lg gets wider, sm stays unconstrained
  const maxW =
    size === 'lg' ? 'max-w-[1000px]' :
    size === 'md' ? 'max-w-[800px]' :
    ''

  return (
    <div className={cn('bg-paper rounded-xl', pad, maxW, className)}>

      {/* ── Opening quote glyph ── */}
      {/* Decorative — acts as a visual anchor for the testimonial block */}
      <div
        className="font-heading text-signal leading-none select-none mb-6"
        style={{ fontSize: quoteSize, lineHeight: 1 }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      {/* ── Testimonial body ── */}
      <p
        className="font-body text-ink m-0 mb-8"
        style={{ fontSize: textSize, lineHeight: 1.65 }}
      >
        {text}
      </p>

      {/* ── Author row ── */}
      <div className="border-t border-ink-20 pt-6 flex items-center gap-4">

        {/* Avatar circle — initials only until a real photo is provided */}
        <div className="w-10 h-10 rounded-full bg-paper-dark flex items-center justify-center font-heading text-[14px] font-bold text-ink-60 shrink-0">
          {initial}
        </div>

        <div>
          <div className="font-body text-[15px] font-medium text-ink">{name}</div>
          <div className="ds-mono text-ink-60 text-[12px] mt-0.5">{role}</div>
        </div>
      </div>
    </div>
  )
}
