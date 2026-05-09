import { PlaygroundCard, type PlaygroundCardProps } from '@/components/ui/playground-card'

// ── Section data ───────────────────────────────────────────────────────────────
// Each entry maps 1:1 to a PlaygroundCard in the 2×2 grid.
// To add or remove experiments, edit this array — no JSX changes needed.

const EXPERIMENTS: Omit<PlaygroundCardProps, 'size'>[] = [
  {
    tag: 'AI Chat',
    title: 'Portfolio Chatbot',
    description:
      'An AI-powered assistant that answers questions about my background, skills, and work — backed by GPT-4o-mini and the AI SDK v6.',
    link: '#about',
  },
  {
    tag: 'Design Tooling',
    title: 'Figma MCP Integration',
    description:
      "Connecting design tokens and component specs directly to code via Anthropic's Model Context Protocol — closing the design-to-dev gap.",
    link: '#',
  },
  {
    tag: 'Agentic UX',
    title: 'Agentic Interaction Patterns',
    description:
      'A growing library of interaction patterns for AI-native interfaces — covering streaming, uncertainty, multi-step agents, and human-in-the-loop flows.',
    link: '#',
  },
  {
    tag: 'Design Systems',
    title: 'Token Intelligence Layer',
    description:
      'A system that learns from design decisions and surfaces token contradictions — an always-on design critic built directly into the workflow.',
    link: '#',
  },
]

// ── Section ───────────────────────────────────────────────────────────────────

export function PlaygroundSection() {
  return (
    <section id="playground" className="bg-paper-dark">
      <div
        className="max-w-[1280px] mx-auto px-6 md:px-20"
        style={{ paddingTop: 'clamp(80px, 12vw, 192px)', paddingBottom: 'clamp(80px, 12vw, 192px)' }}
      >
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
          <div>
            <div className="ds-mono text-ink-60 text-[11px] uppercase tracking-[0.08em] mb-6">
              03 / AI Playground
            </div>
            <h2
              className="font-heading font-bold text-ink m-0"
              style={{ fontSize: 'clamp(28px, 4vw, 49px)', lineHeight: 1.1, letterSpacing: '-0.02em' }}
            >
              Where curiosity<br />
              becomes interface.
            </h2>
          </div>
          <p className="font-body text-ink-60 text-[16px] leading-[1.65] max-w-[380px] m-0">
            Four experiments in AI-native design — each one a question asked with code and answered with craft.
          </p>
        </div>

        {/* 2×2 responsive grid of PlaygroundCards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {EXPERIMENTS.map((exp) => (
            <PlaygroundCard key={exp.title} {...exp} size="md" />
          ))}
        </div>
      </div>
    </section>
  )
}
