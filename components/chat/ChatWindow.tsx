'use client'

import { useChat } from '@ai-sdk/react'
import { cn } from '@/lib/utils'
import { MessageList } from './MessageList'
import { ChatInput } from './ChatInput'

interface Props {
  className?: string
  /** Hides outer chrome when nested inside About section */
  embedded?: boolean
}

const STARTER_PROMPTS = [
  'What are your main skills?',
  'Tell me about your work history',
  'What projects have you built?',
  'How can I get in touch?',
]

export function ChatWindow({ className = '', embedded = false }: Props) {
  const { messages, sendMessage, status, error } = useChat()

  const isSubmitted = status === 'submitted'
  const isStreaming = status === 'streaming'
  const isLoading = isSubmitted || isStreaming
  const isEmpty = messages.length === 0

  function handleSend(text: string) {
    if (!text.trim() || isLoading) return
    sendMessage({ text })
  }

  // Plain-language error for common API failures
  const errorMessage = error
    ? error.message.includes('credit') || error.message.includes('quota')
      ? 'The AI service is out of credits. Add billing at platform.openai.com to restore responses.'
      : `Could not get a response: ${error.message}`
    : null

  return (
    <div
      className={cn(
        'flex flex-col h-full bg-paper overflow-hidden',
        !embedded && 'ds-radius-lg border border-ink-20',
        className
      )}
    >
      {!embedded && (
        <div
          className="border-b border-ink-20 shrink-0"
          style={{ padding: 'var(--space-16) var(--space-24)' }}
        >
          <p className="ds-body font-medium text-ink m-0">Ask me anything</p>
          <p className="ds-mono ds-xs text-ink-60 mt-0.5">Career · Skills · Projects · Contact</p>
        </div>
      )}

      {errorMessage && (
        <div
          className="shrink-0 border-b border-gold/30 bg-gold-10 ds-small text-ink"
          style={{ padding: 'var(--space-16) var(--space-24)' }}
          role="alert"
        >
          {errorMessage}
        </div>
      )}

      {isEmpty ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4">
          <p className="ds-small text-ink-60 text-center m-0">
            Start a conversation or try one of these:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1.5 ds-xs ds-radius-full border border-ink-20 text-ink-60 hover:bg-paper-dark hover:text-ink transition-colors duration-150 font-body"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <MessageList
          messages={messages}
          isSubmitted={isSubmitted}
          isStreaming={isStreaming}
          onSuggestedQuestion={handleSend}
        />
      )}

      <ChatInput isLoading={isLoading} onSubmit={handleSend} />
    </div>
  )
}
