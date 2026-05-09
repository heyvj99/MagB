import { ChatWindow } from '@/components/chat/ChatWindow'
import { WorkChip } from '@/components/ui/work-chip'

// ── Section data ───────────────────────────────────────────────────────────────

// Company chips — add more entries or set variant: 'active' for current employer
const COMPANIES = [
  { name: 'Moraa, Inc.' },
  { name: 'Flexify.AI' },
  { name: 'Tiyaro' },
  { name: 'Microsoft' },
]

// Stats grid — edit values here without touching the layout
const STATS = [
  { label: 'Years of practice', value: '5+',            signal: false },
  { label: 'Products shipped',  value: '10+',           signal: false },
  { label: 'Industries',        value: '4',             signal: false },
  { label: 'Currently',         value: 'Open to roles', signal: true  },
]

// ── Section ───────────────────────────────────────────────────────────────────

export function AboutSection() {
  return (
    <section id="about" className="bg-paper">
      <div
        className="max-w-[1280px] mx-auto px-6 md:px-20"
        style={{ paddingTop: 'clamp(80px, 12vw, 192px)', paddingBottom: 'clamp(80px, 12vw, 192px)' }}
      >
        {/* Section label */}
        <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.08em] mb-8">
          02 / About
        </div>

        {/* Opening statement */}
        <h2
          className="font-heading font-bold text-ink m-0 mb-16"
          style={{ fontSize: 'clamp(32px, 5vw, 49px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
        >
          Design is the argument<br />
          you make before you<br />
          open your mouth.
        </h2>

        {/* ── Company chips row ── */}
        {/* WorkChip with variant="active" highlights the current employer */}
        <div className="flex gap-4 mb-10 flex-wrap md:flex-nowrap overflow-x-auto pb-1">
          {COMPANIES.map((c) => (
            <WorkChip key={c.name} name={c.name} size="md" />
          ))}
        </div>

        {/* ── Stats grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 md:p-12 bg-paper-dark rounded-2xl mb-16">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-2">
              <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.06em]">
                {s.label}
              </div>
              <div
                className={`font-heading font-bold ${s.signal ? 'text-signal' : 'text-ink'}`}
                style={{ fontSize: 'clamp(28px, 4vw, 39px)', lineHeight: 1.15, letterSpacing: '-0.015em' }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* ── AI chat embed ── */}
        {/* Full-width chatbot — answers questions about VJ as the user scrolls through About */}
        <div className="bg-paper-dark rounded-2xl overflow-hidden" style={{ height: 560 }}>
          {/* Header bar */}
          <div className="flex justify-between items-center px-8 py-5 border-b border-ink-20">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
              <span className="font-body text-[14px] font-medium text-ink">Ask me anything</span>
            </div>
            <span className="ds-mono text-ink-60 text-[11px] tracking-[0.06em]">
              AI-powered · responds as VJ
            </span>
          </div>

          {/* Chat UI — height fills remaining space below the header bar */}
          <div className="h-[491px]">
            <ChatWindow className="border-0 rounded-none h-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
