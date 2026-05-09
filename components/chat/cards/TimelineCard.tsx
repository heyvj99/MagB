import type { TimelineCard as TimelineCardType } from '@/lib/types'

interface Props {
  card: TimelineCardType
}

export function TimelineCard({ card }: Props) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 space-y-4">
      {card.items.map((item, index) => (
        <div key={index} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 rounded-full bg-neutral-400 dark:bg-neutral-500 mt-1.5 shrink-0" />
            {index < card.items.length - 1 && (
              <div className="w-px flex-1 bg-neutral-200 dark:bg-neutral-700 mt-1" />
            )}
          </div>
          <div className="pb-4 space-y-0.5">
            <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              {item.role}
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {item.organisation} · {item.period}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 pt-1">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
