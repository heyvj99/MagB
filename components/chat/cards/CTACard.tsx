import type { CTACard as CTACardType } from '@/lib/types'

interface Props {
  card: CTACardType
}

export function CTACard({ card }: Props) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 space-y-3">
      <div className="space-y-1">
        <p className="font-semibold text-neutral-800 dark:text-neutral-100">{card.heading}</p>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{card.subtext}</p>
      </div>
      <a
        href={`mailto:${card.email}`}
        className="inline-block px-4 py-2 text-sm font-medium rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:opacity-80 transition-opacity"
      >
        Send an email
      </a>
      {card.links.length > 0 && (
        <div className="flex flex-wrap gap-3 pt-1">
          {card.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:underline"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
