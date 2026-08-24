import { PlaygroundCard, type PlaygroundCardProps } from '@/components/ui/playground-card'
import { CoordinateTick } from '@/components/ui/coordinate-tick'
import { Reveal } from '@/components/ui/reveal'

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

export function PlaygroundSection() {
  return (
    <section id="playground" className="bg-paper-dark">
      <div className="ds-container ds-section">
        <Reveal>
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
            <div>
              <CoordinateTick index="03" label="AI Playground" className="mb-6" />
              <h2 className="ds-h2 text-ink m-0">
                Where curiosity<br />
                becomes interface.
              </h2>
            </div>
            <p className="ds-lead text-ink-60 max-w-[380px] m-0">
              Four experiments in AI-native design — each one a question asked with code and answered with craft.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EXPERIMENTS.map((exp) => (
              <PlaygroundCard key={exp.title} {...exp} size="md" />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
