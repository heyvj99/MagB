import type { CTACard as CTACardType } from '@/lib/types'

interface Props {
  card: CTACardType
}

export function CTACard({ card }: Props) {
  return (
    <div className="ds-radius-lg border border-ink-20 bg-paper p-4 space-y-3">
      <div className="space-y-1">
        <p className="font-medium text-ink">{card.heading}</p>
        <p className="text-sm text-ink-60">{card.subtext}</p>
      </div>
      <a
        href={`mailto:${card.email}`}
        className="inline-block px-4 py-2 ds-small font-medium ds-radius-full bg-ink text-paper hover:bg-gold transition-colors duration-150"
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
              className="text-sm text-moss hover:text-gold hover:underline transition-colors duration-150"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
