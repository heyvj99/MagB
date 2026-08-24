interface RippleDividerProps {
  className?: string
}

/**
 * The signature wavy-line mark — a single gentle ripple used between
 * sections instead of a hard rule. Reused consistently so it reads as
 * this person's mark. See .ds-divider (styles/surfaces.css) for the flat
 * fallback used in tight, in-card contexts.
 */
export function RippleDivider({ className }: RippleDividerProps) {
  return (
    <svg
      viewBox="0 0 1280 24"
      preserveAspectRatio="none"
      className={className}
      style={{ width: '100%', height: 24, display: 'block' }}
      aria-hidden="true"
    >
      <path
        d="M0 12 C 160 2, 320 22, 480 12 S 800 2, 960 12 S 1280 22, 1280 12"
        fill="none"
        stroke="var(--color-ink-blue)"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
    </svg>
  )
}
