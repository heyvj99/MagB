import { CaseStudyCard, type CaseStudyCardProps } from '@/components/ui/case-study-card'

// ── Case study data ───────────────────────────────────────────────────────────
// Each entry is typed as CaseStudyCardProps.
// variant controls the layout — see CaseStudyCard for full variant docs.

const CASES: CaseStudyCardProps[] = [
  {
    // 01 — Featured: hero card, full-width horizontal with stats grid
    variant: 'featured',
    meta: 'Founding Design · 2024–2025',
    title: 'Building the design system from zero for an interactive learning platform',
    description:
      'Led end-to-end design system creation at Moraa — from token architecture and Figma component library to coded React primitives — enabling a small team to ship fast without losing craft.',
    stats: [
      { value: '100+', label: 'Figma components' },
      { value: '6 mo',  label: 'System built' },
    ],
    imagePlaceholder: '[ IMAGE: case-01 / 3:2 ]',
    imageAspect: '3/2',
  },
  {
    // 02 — Standard: top-image grid card
    variant: 'standard',
    meta: 'AI Product Design · 2024',
    title: 'A coherent UX model for agentic AI supply chain workflows',
    description:
      'At Flexify.AI, complex multi-step workflows had no consistent interaction model. I designed the foundational UX patterns that made AI actions legible and trustworthy.',
    stats: [{ value: '+30%', label: 'Beta engagement · seed round secured' }],
    imagePlaceholder: '[ IMAGE: case-02 / 4:3 ]',
    imageAspect: '4/3',
  },
  {
    // 03 — Standard: top-image grid card (paired with 02 in a 2-col grid)
    variant: 'standard',
    meta: 'AI Interaction Design · 2023',
    title: "Designing for an enterprise search AI that users couldn't trust",
    description:
      "At Tiyaro, explainability was missing from an otherwise powerful ML search product. I designed interaction patterns that made the model's reasoning visible and approachable.",
    stats: [{ value: 'Improved adoption', label: 'Explainable AI patterns rolled out to enterprise clients' }],
    imagePlaceholder: '[ IMAGE: case-03 / 4:3 ]',
    imageAspect: '4/3',
  },
  {
    // 04 — Reversed: content+quote left, image right
    variant: 'reversed',
    meta: 'Software Engineering · 2020–2022',
    quote: 'The clearest visualisation of collaboration data our B2B clients had ever seen.',
    title: 'Making Viva Insights legible for 200+ B2B clients at Microsoft',
    description:
      'Redesigned the collaboration analytics dashboard for Microsoft Viva Insights — making opaque workforce data actionable for enterprise clients across the world.',
    stats: [{ value: '−10% on-call load', label: '1st place hackathon · internal launch' }],
    imagePlaceholder: '[ IMAGE: case-04 ]',
    imageAspect: '4/5',
  },
  {
    // 05 — Cinematic: dark full-bleed, thesis/research spotlight
    variant: 'cinematic',
    meta: 'HCI Research · 2022–2024',
    title: 'The thesis\nthat asked\nthe right question.',
    description:
      "MS HCI at UT Austin — two years researching how people build trust with AI systems. The insight: legibility is not a UX preference, it's a functional requirement.",
    link: '#',
    linkLabel: 'Read the research →',
  },
]

// ── Section ───────────────────────────────────────────────────────────────────

export function CaseStudiesSection() {
  return (
    <section id="work" className="bg-paper">
      {/* Section header */}
      <div
        className="max-w-[1280px] mx-auto px-6 md:px-20"
        style={{ paddingTop: 'clamp(80px, 12vw, 192px)' }}
      >
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-20">
          <div>
            <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.08em] mb-6">
              04 / Case Studies
            </div>
            <h2
              className="font-heading font-bold text-ink m-0"
              style={{ fontSize: 'clamp(28px, 4vw, 49px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
            >
              Work that<br />
              earned its place.
            </h2>
          </div>
          <p className="font-body text-ink-60 text-[16px] leading-[1.65] max-w-[380px] m-0">
            Four projects. Each one a hard problem, a sharp point of view, and a result that changed something.
          </p>
        </div>
      </div>

      {/* ── 01 Featured card — full width ── */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-20 mb-8">
        <CaseStudyCard {...CASES[0]} />
      </div>

      {/* ── 02 & 03 Standard cards — 2-column grid ── */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-20 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CaseStudyCard {...CASES[1]} />
          <CaseStudyCard {...CASES[2]} />
        </div>
      </div>

      {/* ── 04 Reversed card — full width ── */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-20 mb-8">
        <CaseStudyCard {...CASES[3]} />
      </div>

      {/* ── 05 Cinematic — full bleed, no container padding ── */}
      <CaseStudyCard {...CASES[4]} className="mt-2" />
    </section>
  )
}
