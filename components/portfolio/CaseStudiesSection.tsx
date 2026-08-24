import { CaseStudyCard, type CaseStudyCardProps } from '@/components/ui/case-study-card'
import { CoordinateTick } from '@/components/ui/coordinate-tick'
import { Reveal } from '@/components/ui/reveal'

const CASES: CaseStudyCardProps[] = [
  {
    variant: 'featured',
    meta: 'Agentic AI Design · 2024–2025',
    tags: ['CommerceIQ', 'B2B Ecommerce', 'Agentic AI Design'],
    title: 'Designed Agentic AI workflow for business alerts and insights',
    description:
      'Reimagined how ecommerce brands manage day-to-day business across retailers.',
    stats: [
      { value: '$1M+', label: 'ARR saved from churn' },
      { value: '#1', label: 'Daily action tool for top accounts' },
    ],
    imagePlaceholder: '[ IMAGE: CASE-01 / 3:2 ]',
    imageAspect: '3/2',
    linkLabel: 'Read Case Study ↗',
  },
  {
    variant: 'standard',
    meta: 'Product Design · 2024',
    tags: ['Moraa', 'Consumer Tech', 'Product Design'],
    title: 'Crafted 0 → 1 UX for course planning experience',
    description:
      'Designing key workflow to support product expansion and address usability issues.',
    stats: [{ value: '$60K', label: 'First revenue · successful pilot' }],
    imagePlaceholder: '[ IMAGE: CASE-02 / 4:3 ]',
    imageAspect: '4/3',
    linkLabel: 'Read Case Study ↗',
  },
  {
    variant: 'standard',
    meta: 'AI Interaction Design · 2023',
    tags: ['Tiyaro', 'B2B SaaS', 'Conversational AI'],
    title: 'Designed conversational UI for enterprise data search',
    description:
      'Designed an AI-driven conversational search app for enterprises. Solo designer in a 7 member early stage startup.',
    stats: [{ value: 'Fortune 100', label: 'Customer landed' }],
    imagePlaceholder: '[ IMAGE: CASE-03 / 4:3 ]',
    imageAspect: '4/3',
    linkLabel: 'Read Case Study ↗',
  },
  {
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
    variant: 'cinematic',
    meta: 'HCI Research · 2022–2024',
    title: 'The thesis\nthat asked\nthe right question.',
    description:
      "MS HCI at UT Austin — two years researching how people build trust with AI systems. The insight: legibility is not a UX preference, it's a functional requirement.",
    link: '#',
    linkLabel: 'Read the research →',
  },
]

export function CaseStudiesSection() {
  return (
    <section id="work" className="bg-paper">
      <div className="ds-container" style={{ paddingTop: 'var(--space-96)' }}>
        <Reveal>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
            <div>
              <CoordinateTick index="04" label="Case Studies" className="mb-6" />
              <h2 className="ds-h2 text-ink m-0">
                Work that<br />
                earned its place.
              </h2>
            </div>
            <p className="ds-lead text-ink-60 max-w-[380px] m-0">
              Four projects. Each one a hard problem, a sharp point of view, and a result that changed something.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="ds-container mb-6">
        <Reveal><CaseStudyCard {...CASES[0]} /></Reveal>
      </div>

      <div className="ds-container mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal className="h-full"><CaseStudyCard {...CASES[1]} /></Reveal>
          <Reveal delay={80} className="h-full"><CaseStudyCard {...CASES[2]} /></Reveal>
        </div>
      </div>

      <div className="ds-container mb-6">
        <Reveal><CaseStudyCard {...CASES[3]} /></Reveal>
      </div>

      <Reveal><CaseStudyCard {...CASES[4]} /></Reveal>
    </section>
  )
}
