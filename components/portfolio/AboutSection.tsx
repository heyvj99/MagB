import { WorkChip } from '@/components/ui/work-chip'
import { CoordinateTick } from '@/components/ui/coordinate-tick'
import { Reveal } from '@/components/ui/reveal'

const COMPANIES = [
  { name: 'Moraa, Inc.' },
  { name: 'Flexify.AI' },
  { name: 'Tiyaro' },
  { name: 'Microsoft' },
]

const STATS = [
  { label: 'Years designing', value: '5+' },
  { label: 'Products shipped', value: '10+' },
  { label: 'Domains', value: '4' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-paper">
      <div className="ds-container ds-section">
        {/* Intro block — calm reading measure */}
        <div className="max-w-[720px]" style={{ marginBottom: 'var(--space-64)' }}>
          <CoordinateTick index="02" label="About" className="mb-8" />

          <Reveal>
            <h2 className="ds-h2 text-ink m-0" style={{ marginBottom: 'var(--space-24)' }}>
              Five years at the seam of design and engineering.
            </h2>
          </Reveal>

          <Reveal delay={60}>
            <p className="ds-lead text-ink-60 m-0" style={{ marginBottom: 'var(--space-16)' }}>
              I&apos;m VJ — product designer and design engineer.
              I&apos;ve built design systems from zero, made agentic AI legible for
              enterprise teams, and shipped at Microsoft and three startups.
            </p>
            <p className="ds-body text-ink-60 m-0">
              I notice the hesitation before the click, the gap between the Figma file
              and the repo, the moment a complex workflow stops making sense. That&apos;s
              usually where I start.
            </p>
          </Reveal>
        </div>

        {/* Employers */}
        <div
          className="flex gap-4 flex-wrap md:flex-nowrap overflow-x-auto pb-1"
          style={{ marginBottom: 'var(--space-40)' }}
        >
          {COMPANIES.map((c) => (
            <WorkChip key={c.name} name={c.name} size="md" />
          ))}
        </div>

        {/* Stats */}
        <Reveal delay={80}>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-paper-dark ds-radius-lg"
            style={{ padding: 'var(--space-24) var(--space-40)', marginBottom: 'var(--space-64)' }}
          >
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <div className="ds-label">{s.label}</div>
                <div className="ds-h3 text-ink">{s.value}</div>
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  )
}
