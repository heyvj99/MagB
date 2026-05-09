import type { UIMessage } from 'ai'
import {
  Message,
  MessageAvatar,
  MessageContent,
} from '@/components/ui/message'
import { parseMessage } from '@/lib/messageRouter'
import { SkillsCard } from './cards/SkillsCard'
import { TimelineCard } from './cards/TimelineCard'
import { ProjectCard } from './cards/ProjectCard'
import { CTACard } from './cards/CTACard'
import type { AnyCard } from '@/lib/types'

// ── Suggested follow-up questions ─────────────────────────────────────────────
const SUGGESTED_QUESTIONS = [
  'What are your main skills?',
  'Tell me about your work history',
  'What projects have you built?',
  'How can I get in touch?',
  'What design tools do you use?',
  'Tell me about your time at Microsoft',
  'What is your educational background?',
  'Are you open to new opportunities?',
  'What is your design process?',
  'Tell me about your work at Flexify.AI',
]

// ── Helpers ───────────────────────────────────────────────────────────────────

function getTextContent(message: UIMessage): string {
  return message.parts
    .filter((p) => p.type === 'text')
    .map((p) => p.text)
    .join('')
}

function renderCard(card: AnyCard) {
  switch (card.type) {
    case 'skills':   return <SkillsCard card={card} />
    case 'timeline': return <TimelineCard card={card} />
    case 'project':  return <ProjectCard card={card} />
    case 'cta':      return <CTACard card={card} />
  }
}

// Shows 3 rotating follow-up chips after the last assistant message
function SuggestedQuestions({
  seed,
  onSelect,
}: {
  seed: number
  onSelect: (q: string) => void
}) {
  const start = (seed * 3) % SUGGESTED_QUESTIONS.length
  const suggestions = [0, 1, 2].map(
    (i) => SUGGESTED_QUESTIONS[(start + i) % SUGGESTED_QUESTIONS.length]
  )

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {suggestions.map((q) => (
        <button
          key={q}
          onClick={() => onSelect(q)}
          className="px-3 py-1.5 text-xs rounded-full border border-ink-20 text-ink-60 hover:bg-paper-dark hover:text-ink transition-colors duration-150"
        >
          {q}
        </button>
      ))}
    </div>
  )
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface Props {
  message: UIMessage
  isStreaming?: boolean
  showSuggestions?: boolean
  onSuggestedQuestion?: (q: string) => void
  suggestionSeed?: number
}

// ── Component ─────────────────────────────────────────────────────────────────

export function MessageBubble({
  message,
  isStreaming = false,
  showSuggestions = false,
  onSuggestedQuestion,
  suggestionSeed = 0,
}: Props) {
  const isUser = message.role === 'user'
  const text = getTextContent(message)

  // ── User message ────────────────────────────────────────────────────────────
  // Right-aligned, dark bubble — no avatar needed
  if (isUser) {
    return (
      <Message className="justify-end">
        <MessageContent className="rounded-2xl rounded-br-sm bg-ink text-paper max-w-[80%] text-[14px]">
          {text}
        </MessageContent>
      </Message>
    )
  }

  // ── Assistant — streaming placeholder ───────────────────────────────────────
  // Shown while the response is being generated but no text has arrived yet
  if (isStreaming && !text) {
    return (
      <Message className="items-start">
        {/* VJ avatar — fallback initials until a real photo is added */}
        <MessageAvatar src="" alt="VJ" fallback="VJ" className="bg-paper-dark text-ink-60 text-xs font-bold" />
        <MessageContent className="rounded-2xl rounded-bl-sm bg-secondary italic text-[14px] text-muted-foreground">
          Working on your request...
        </MessageContent>
      </Message>
    )
  }

  // ── Assistant — structured card ─────────────────────────────────────────────
  // If the AI returned JSON, route to the appropriate card component
  const parsed = parseMessage(text)

  if (parsed.isCard && parsed.card) {
    return (
      <Message className="items-start">
        <MessageAvatar src="" alt="VJ" fallback="VJ" className="bg-paper-dark text-ink-60 text-xs font-bold" />
        <div className="max-w-[90%]">
          {renderCard(parsed.card)}
          {showSuggestions && onSuggestedQuestion && (
            <SuggestedQuestions seed={suggestionSeed} onSelect={onSuggestedQuestion} />
          )}
        </div>
      </Message>
    )
  }

  // ── Assistant — markdown text ───────────────────────────────────────────────
  // Default: render as Markdown using PromptKit's Markdown component (via MessageContent)
  return (
    <Message className="items-start">
      <MessageAvatar src="" alt="VJ" fallback="VJ" className="bg-paper-dark text-ink-60 text-xs font-bold" />
      <div className="max-w-[90%]">
        <MessageContent
          markdown
          className="rounded-2xl rounded-bl-sm bg-secondary text-[14px] prose-sm"
        >
          {parsed.text ?? ''}
        </MessageContent>
        {showSuggestions && onSuggestedQuestion && (
          <SuggestedQuestions seed={suggestionSeed} onSelect={onSuggestedQuestion} />
        )}
      </div>
    </Message>
  )
}
