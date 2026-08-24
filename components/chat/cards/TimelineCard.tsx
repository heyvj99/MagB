import type { TimelineCard as TimelineCardType } from '@/lib/types'

interface Props {
  card: TimelineCardType
}

export function TimelineCard({ card }: Props) {
  return (
    <div className="ds-radius-lg border border-ink-20 bg-paper p-4 space-y-4">
      {card.items.map((item, index) => (
        <div key={index} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 ds-radius-full bg-ink-blue mt-1.5 shrink-0" />
            {index < card.items.length - 1 && (
              <div className="w-px flex-1 bg-ink-20 mt-1" />
            )}
          </div>
          <div className="pb-4 space-y-0.5">
            <p className="text-sm font-medium text-ink">
              {item.role}
            </p>
            <p className="ds-label">
              {item.organisation} · {item.period}
            </p>
            <p className="text-sm text-ink-60 pt-1">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
