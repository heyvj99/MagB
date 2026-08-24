'use client'

import { X } from 'lucide-react'
import type { UIMessage } from 'ai'
import { MessageList } from './MessageList'
import { ChatInput } from './ChatInput'

interface Props {
  messages: UIMessage[]
  isSubmitted: boolean
  isStreaming: boolean
  error: Error | null
  isLoading: boolean
  onSend: (text: string) => void
  onClose: () => void
}

/**
 * Floating chat popup — anchored to the bottom-right of the viewport.
 *
 * - Not modal: the rest of the page remains interactive.
 * - Thread persists in parent state until page refresh.
 * - On mobile it spans the full width and takes up ~85dvh.
 */
export function FloatingChatPopup({
  messages,
  isSubmitted,
  isStreaming,
  error,
  isLoading,
  onSend,
  onClose,
}: Props) {
  const errorMessage = error
    ? error.message.includes('credit') || error.message.includes('quota')
      ? 'AI service out of credits — add billing at platform.openai.com.'
      : `Could not get a response: ${error.message}`
    : null

  return (
    // Outer shell: pointer-events-none so clicks outside the card fall through to the page
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 md:p-8 pointer-events-none">
      <div
        className="pointer-events-auto w-full md:w-120 flex flex-col bg-paper border border-ink-20 shadow-lg overflow-hidden"
        style={{
          maxHeight: 'min(600px, 85dvh)',
          borderRadius: 'var(--radius-xl)',
        }}
      >

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div
          className="shrink-0 flex items-center justify-between border-b border-ink-20"
          style={{ padding: 'var(--space-16) var(--space-24)' }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
            <span className="ds-body font-medium text-ink">Chat with VJ</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="ds-label text-ink-60">AI · in session</span>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-paper-dark text-ink-60 hover:text-ink transition-colors duration-150"
              aria-label="Close chat"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* ── Error banner ────────────────────────────────────────────────── */}
        {errorMessage && (
          <div
            className="shrink-0 border-b border-gold/30 bg-gold-10 ds-small text-ink"
            style={{ padding: 'var(--space-16) var(--space-24)' }}
            role="alert"
          >
            {errorMessage}
          </div>
        )}

        {/* ── Message thread ──────────────────────────────────────────────── */}
        <MessageList
          messages={messages}
          isSubmitted={isSubmitted}
          isStreaming={isStreaming}
          onSuggestedQuestion={onSend}
        />

        {/* ── Input ───────────────────────────────────────────────────────── */}
        <ChatInput isLoading={isLoading} onSubmit={onSend} />
      </div>
    </div>
  )
}
