'use client'

import { useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { FloatingChatBar } from './FloatingChatBar'
import { FloatingChatPopup } from './FloatingChatPopup'

/**
 * Floating chat orchestrator.
 *
 * - Owns the single `useChat` instance so the thread survives popup close/reopen.
 * - When popup is closed the bar reappears; thread history is retained in state
 *   until the page is refreshed.
 * - When the user sends from the bar, the popup opens automatically.
 */
export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false)

  const { messages, sendMessage, status, error } = useChat()

  const isLoading = status === 'submitted' || status === 'streaming'

  function handleSend(text: string) {
    if (!text.trim() || isLoading) return
    setIsOpen(true)
    sendMessage({ text })
  }

  return (
    <>
      {/* Bar — visible when popup is closed */}
      {!isOpen && (
        <FloatingChatBar
          isLoading={isLoading}
          hasHistory={messages.length > 0}
          onSend={handleSend}
          onReopen={() => setIsOpen(true)}
        />
      )}

      {/* Popup — floating thread panel */}
      {isOpen && (
        <FloatingChatPopup
          messages={messages}
          isSubmitted={status === 'submitted'}
          isStreaming={status === 'streaming'}
          error={error ?? null}
          isLoading={isLoading}
          onSend={handleSend}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
