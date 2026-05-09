'use client'

import { useState } from 'react'
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputActions,
  PromptInputAction,
} from '@/components/ui/prompt-input'
import { Button } from '@/components/ui/button'
import { ArrowUp } from 'lucide-react'

interface Props {
  isLoading: boolean
  /** Called with the trimmed text when the user submits */
  onSubmit: (text: string) => void
  placeholder?: string
}

export function ChatInput({
  isLoading,
  onSubmit,
  placeholder = 'Ask me anything about my background...',
}: Props) {
  const [value, setValue] = useState('')

  function handleSubmit() {
    const text = value.trim()
    if (!text || isLoading) return
    setValue('')
    onSubmit(text)
  }

  return (
    // PromptInput wraps a TooltipProvider internally — no extra wrapper needed.
    // It manages auto-resize, Enter-to-submit, and disabled state.
    <PromptInput
      value={value}
      onValueChange={setValue}
      isLoading={isLoading}
      onSubmit={handleSubmit}
      // Remove default rounded/border — ChatWindow provides its own shell
      className="rounded-none border-0 border-t border-ink-20 shadow-none bg-paper px-2 py-2"
    >
      <PromptInputTextarea
        placeholder={placeholder}
        className="font-body text-[14px] text-ink placeholder:text-ink-60 min-h-[40px]"
        // Shift+Enter adds a newline; plain Enter submits (handled by PromptInputTextarea)
      />

      <PromptInputActions className="justify-end pb-1 pr-1">
        {/* Send button — tooltip shows on hover */}
        <PromptInputAction tooltip="Send message" side="top">
          <Button
            variant="magb-primary"
            size="pill-sm"
            type="button"
            disabled={isLoading || !value.trim()}
            onClick={handleSubmit}
            aria-label="Send message"
            className="gap-1.5"
          >
            Send
            <ArrowUp className="size-3.5" />
          </Button>
        </PromptInputAction>
      </PromptInputActions>
    </PromptInput>
  )
}
