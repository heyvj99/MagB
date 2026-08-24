export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-end"
      style={{ background: 'linear-gradient(135deg, var(--color-ink-deep) 0%, var(--color-ink) 100%)' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(46,42,38,0.5) 0%, transparent 50%)',
        }}
      />

      <div
        className="ds-container relative z-10 w-full"
        style={{ paddingBottom: 'var(--space-144)' }}
      >
        <div className="max-w-[720px]">
          <div
            className="ds-mono font-light text-paper/70 text-[11px] uppercase tracking-[0.08em] ds-hero-fade-up"
            style={{ animationDelay: '200ms', marginBottom: 'var(--space-24)' }}
          >
            Product designer · design engineer
          </div>

          <h1 className="ds-display text-paper m-0" style={{ marginBottom: 'var(--space-24)' }}>
            <span className="block ds-hero-fade-up" style={{ animationDelay: '400ms' }}>
              Designing at the
            </span>
            <span className="block ds-hero-fade-up" style={{ animationDelay: '460ms' }}>
              speed of thought.
            </span>
          </h1>

          <p
            className="ds-lead text-paper/75 m-0 ds-hero-fade-up"
            style={{ animationDelay: '520ms', marginBottom: 'var(--space-24)', maxWidth: '560px' }}
          >
            I <em>design</em> and <em>build</em> interfaces for AI-native products and
            enterprise tools, leaning heavily into AI-first prototyping to bring product
            vision to life.
          </p>

          <div
            className="ds-mono font-light text-paper/60 text-[13px] tracking-[0.04em] ds-hero-fade-up"
            style={{ animationDelay: '600ms' }}
          >
            4+ yrs experience | MS HCI
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-10 right-6 md:right-20 ds-mono font-light text-paper/60 text-[11px] tracking-[0.06em] ds-hero-pulse"
      >
        scroll ↓
      </div>
    </section>
  )
}
