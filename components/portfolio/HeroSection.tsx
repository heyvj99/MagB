export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-end"
      style={{ background: 'linear-gradient(135deg, #2a2a28 0%, var(--color-ink) 100%)' }}
    >
      {/* Subtle gradient overlay at bottom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(29,29,27,0.5) 0%, transparent 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 px-8 pb-24 md:px-20 md:pb-36 max-w-[900px]">
        <div
          className="ds-mono text-paper/70 text-[11px] uppercase tracking-[0.08em] mb-5"
          style={{ animation: 'fadeInUp 700ms var(--ease-out) 200ms both' }}
        >
          Design Engineer
        </div>

        <h1
          className="font-heading font-extrabold text-paper m-0 mb-5"
          style={{
            fontSize: 'clamp(56px, 10vw, 96px)',
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
          }}
        >
          <span
            className="block"
            style={{ animation: 'fadeInUp 700ms var(--ease-out) 400ms both' }}
          >
            Craft that
          </span>
          <span
            className="block"
            style={{ animation: 'fadeInUp 700ms var(--ease-out) 460ms both' }}
          >
            thinks.
          </span>
        </h1>

        <div
          className="ds-mono text-paper/70 text-[14px] tracking-[0.02em]"
          style={{ animation: 'fadeInUp 700ms var(--ease-out) 600ms both' }}
        >
          Interface design &nbsp;×&nbsp; Engineering &nbsp;×&nbsp; AI systems
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-10 right-8 md:right-20 ds-mono text-paper/60 text-[11px] tracking-[0.06em]"
        style={{ animation: 'fadeInPulse 2s var(--ease-out) 1200ms infinite' }}
      >
        scroll ↓
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInPulse {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.85; }
        }
      `}</style>
    </section>
  )
}
