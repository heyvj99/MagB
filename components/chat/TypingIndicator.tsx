import { TypingLoader } from '@/components/ui/loader'

// Renders PromptKit's TypingLoader inside a message-style bubble.
// The TypingLoader shows three animated dots — matches the chat "thinking" convention.
export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 px-4 py-3 rounded-2xl rounded-bl-sm bg-secondary w-fit">
      <TypingLoader size="sm" />
    </div>
  )
}
