'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

// ── Copy ──────────────────────────────────────────────────────────────────────

/** Placeholder texts that rotate in the idle bar */
const ROTATING_PROMPTS = [
  "What's your approach to agentic AI design?",
  'Tell me about the CommerceIQ project...',
  'How do you work with engineers?',
  'What makes your design process different?',
  'Are you open to new opportunities?',
]

/** Topic chips — clicking pre-fills the input with a relevant prompt */
const CONTEXT_CHIPS = [
  { label: 'Work',    prompt: 'Tell me about your work history' },
  { label: 'Skills',  prompt: 'What are your main skills?' },
  { label: 'Process', prompt: 'Walk me through your design process' },
  { label: 'Contact', prompt: 'How can I get in touch?' },
]

/** One-tap suggested prompts shown when the bar is focused */
const SUGGESTED_PROMPTS = [
  "What's your biggest impact project?",
  'How do you approach 0→1 design?',
  'Tell me about designing for AI',
  'Are you open to new roles?',
]

// ── Types ─────────────────────────────────────────────────────────────────────

interface Props {
  isLoading: boolean
  /** True when there is a previous thread the user can reopen */
  hasHistory: boolean
  onSend: (text: string) => void
  onReopen: () => void
}

// ── Component ─────────────────────────────────────────────────────────────────

export function FloatingChatBar({ isLoading, hasHistory, onSend, onReopen }: Props) {
  const [value, setValue]               = useState('')
  const [isFocused, setIsFocused]       = useState(false)
  const [promptIdx, setPromptIdx]       = useState(0)
  const [promptVisible, setPromptVisible] = useState(true)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Fade through rotating prompts every 3.5 s when the bar is idle
  useEffect(() => {
    if (isFocused || value) return
    const id = setInterval(() => {
      // Fade out → swap text → fade in
      setPromptVisible(false)
      setTimeout(() => {
        setPromptIdx(i => (i + 1) % ROTATING_PROMPTS.length)
        setPromptVisible(true)
      }, 300)
    }, 3500)
    return () => clearInterval(id)
  }, [isFocused, value])

  function submit(text?: string) {
    const msg = (text ?? value).trim()
    if (!msg || isLoading) return
    setValue('')
    onSend(msg)
  }

  function handleKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  // Small delay on blur so chip/prompt clicks register before the panel hides
  function handleBlur() {
    setTimeout(() => setIsFocused(false), 200)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">

      {/* ── Expanded panel — floats ABOVE the bar as an overlay ──────────── */}
      <div
        className={cn(
          // Absolutely positioned so it doesn't push the bar up
          'absolute bottom-full left-0 right-0 px-4 pb-2',
          'transition-all duration-300 ease-out pointer-events-none',
          isFocused ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        )}
      >
        <div
          className={cn(
            'max-w-3xl mx-auto rounded-xl shadow-md space-y-2',
            'px-4 py-3',
            // Translucent warm paper — readable without being opaque
            'bg-paper/60 backdrop-blur-sm',
            isFocused && 'pointer-events-auto'
          )}
        >
          {/* Topic chips */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="ds-label text-ink-60">Ask about</span>
            {CONTEXT_CHIPS.map(({ label, prompt }) => (
              <button
                key={label}
                onMouseDown={() => {
                  setValue(prompt)
                  textareaRef.current?.focus()
                }}
                className="ds-xs px-3 py-1 rounded-full border border-ink-20 text-ink-60 hover:border-moss hover:text-moss bg-paper/80 transition-colors duration-150"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Suggested prompts */}
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map(prompt => (
              <button
                key={prompt}
                onMouseDown={() => submit(prompt)}
                className="ds-xs px-3 py-1.5 rounded-full border border-ink-20 text-ink-60 hover:bg-paper-dark hover:text-ink bg-paper/80 transition-colors duration-150"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main bar ─────────────────────────────────────────────────────── */}
      <div>
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">

          {/* Resume chip — shown when a thread exists and the bar is idle */}
          {hasHistory && !isFocused && (
            <button
              onClick={onReopen}
              className="shrink-0 ds-xs px-3 py-2 rounded-full bg-moss-10 text-moss border border-moss/20 hover:bg-moss hover:text-paper transition-all duration-150 whitespace-nowrap"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Resume ↗
            </button>
          )}

          {/* Input pill */}
          <div className="relative flex-1 flex items-center gap-3 bg-paper rounded-full px-4 py-2.5 border border-ink-20 shadow-md focus-within:border-moss transition-colors duration-200">

            {/* Animated placeholder overlay — sits behind the textarea text */}
            {!value && (
              <div
                className={cn(
                  'absolute left-4 right-12 pointer-events-none select-none',
                  'text-[14px] text-ink-60 truncate transition-opacity duration-300',
                  promptVisible && !isFocused ? 'opacity-100' : 'opacity-0'
                )}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {ROTATING_PROMPTS[promptIdx]}
              </div>
            )}

            <textarea
              ref={textareaRef}
              rows={1}
              value={value}
              onChange={e => setValue(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={handleBlur}
              onKeyDown={handleKey}
              // Native placeholder is empty — we use the overlay above
              placeholder=""
              className="flex-1 bg-transparent text-[14px] text-ink resize-none outline-none leading-6 min-h-6"
              style={{ fontFamily: 'var(--font-body)' }}
            />

            {/* Send button */}

            <button
              onClick={() => submit()}
              disabled={!value.trim() || isLoading}
              className={cn(
                'shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150',
                value.trim() && !isLoading
                  ? 'bg-ink text-paper hover:bg-gold'
                  : 'bg-paper border border-ink-20 text-ink-60 opacity-40 cursor-not-allowed'
              )}
              aria-label="Send message"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
