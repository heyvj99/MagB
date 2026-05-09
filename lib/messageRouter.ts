import type { ParsedMessage, AnyCard } from './types'

export function parseMessage(content: string): ParsedMessage {
  const trimmed = content.trim()

  if (!trimmed.startsWith('{')) {
    return { isCard: false, text: trimmed }
  }

  try {
    const parsed = JSON.parse(trimmed) as AnyCard
    if (parsed.type && ['skills', 'timeline', 'project', 'cta'].includes(parsed.type)) {
      return { isCard: true, card: parsed }
    }
  } catch {
    // Not valid JSON — treat as text
  }

  return { isCard: false, text: trimmed }
}
