'use client'

import type { UIMessage } from 'ai'
import { MessageBubble } from './MessageBubble'
import { TypingIndicator } from './TypingIndicator'
import {
  ChatContainerRoot,
  ChatContainerContent,
  ChatContainerScrollAnchor,
} from '@/components/ui/chat-container'

interface Props {
  messages: UIMessage[]
  isSubmitted: boolean
  isStreaming: boolean
  onSuggestedQuestion: (q: string) => void
}

export function MessageList({
  messages,
  isSubmitted,
  isStreaming,
  onSuggestedQuestion,
}: Props) {
  // Index of the last assistant message — used to show suggestions and streaming state
  const lastAssistantIndex = messages.reduce(
    (acc, m, i) => (m.role === 'assistant' ? i : acc),
    -1
  )

  return (
    // ChatContainerRoot uses `use-stick-to-bottom` for smart auto-scroll:
    // - Stays pinned to the bottom while new tokens stream in
    // - Lets users scroll up to read history without getting pulled back down
    // - Snaps back to bottom when the user scrolls to the bottom
    <ChatContainerRoot className="flex-1 px-4 py-4">
      <ChatContainerContent className="gap-3">
        {messages.map((message, i) => (
          <MessageBubble
            key={message.id}
            message={message}
            isStreaming={isStreaming && i === lastAssistantIndex}
            showSuggestions={
              !isStreaming &&
              !isSubmitted &&
              i === lastAssistantIndex &&
              message.role === 'assistant'
            }
            onSuggestedQuestion={onSuggestedQuestion}
            suggestionSeed={i}
          />
        ))}

        {/* Typing indicator — shown after user sends, before streaming begins */}
        {isSubmitted && (
          <div className="flex justify-start">
            <TypingIndicator />
          </div>
        )}

        {/* Scroll anchor — ChatContainer keeps this in view automatically */}
        <ChatContainerScrollAnchor />
      </ChatContainerContent>
    </ChatContainerRoot>
  )
}
