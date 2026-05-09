'use client'

import { useChat } from '@ai-sdk/react'
import { MessageList } from './MessageList'
import { ChatInput } from './ChatInput'

interface Props {
  className?: string
}

// Starter chips shown on the empty state — click to pre-fill and submit a question
const STARTER_PROMPTS = [
  'What are your main skills?',
  'Tell me about your work history',
  'What projects have you built?',
  'How can I get in touch?',
]

export function ChatWindow({ className = '' }: Props) {
  const { messages, sendMessage, status } = useChat()

  const isSubmitted = status === 'submitted'
  const isStreaming = status === 'streaming'
  const isLoading = isSubmitted || isStreaming

  const isEmpty = messages.length === 0

  // Single handler used by ChatInput, starter chips, and suggested questions
  function handleSend(text: string) {
    if (!text.trim() || isLoading) return
    sendMessage({ text })
  }

  return (
    <div
      className={`flex flex-col h-full rounded-2xl border border-ink-20 bg-paper overflow-hidden ${className}`}
    >
      {/* ── Header bar ── */}
      <div className="px-4 py-3 border-b border-ink-20 shrink-0">
        <p className="font-body text-[14px] font-semibold text-ink">Ask me anything</p>
        <p className="ds-mono text-[11px] text-ink-60 mt-0.5">Career · Skills · Projects · Contact</p>
      </div>

      {/* ── Empty state — starter chips ── */}
      {isEmpty ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4">
          <p className="font-body text-[13px] text-ink-60 text-center">
            Start a conversation or try one of these:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1.5 text-[12px] rounded-full border border-ink-20 text-ink-60 hover:bg-paper-dark hover:text-ink transition-colors duration-150 font-body"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* ── Message thread using PromptKit ChatContainer ── */
        <MessageList
          messages={messages}
          isSubmitted={isSubmitted}
          isStreaming={isStreaming}
          onSuggestedQuestion={handleSend}
        />
      )}

      {/* ── Input — PromptKit PromptInput with auto-resize textarea ── */}
      <ChatInput
        isLoading={isLoading}
        onSubmit={handleSend}
      />
    </div>
  )
}
