import type { ProjectCard as ProjectCardType } from '@/lib/types'

interface Props {
  card: ProjectCardType
}

export function ProjectCard({ card }: Props) {
  return (
    <div className="ds-radius-lg border border-ink-20 bg-paper p-4 space-y-3">
      <div className="space-y-1">
        <p className="font-medium text-ink">{card.title}</p>
        <p className="text-sm text-ink-60">{card.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {card.tags.map((tag) => (
          <span key={tag} className="ds-tag">
            {tag}
          </span>
        ))}
      </div>
      {(card.liveUrl ?? card.repoUrl) && (
        <div className="flex gap-3 pt-1">
          {card.liveUrl && (
            <a
              href={card.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-moss hover:text-gold hover:underline transition-colors duration-150"
            >
              Live site ↗
            </a>
          )}
          {card.repoUrl && (
            <a
              href={card.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-moss hover:text-gold hover:underline transition-colors duration-150"
            >
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </div>
  )
}
