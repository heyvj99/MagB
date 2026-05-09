import type { ProjectCard as ProjectCardType } from '@/lib/types'

interface Props {
  card: ProjectCardType
}

export function ProjectCard({ card }: Props) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 space-y-3">
      <div className="space-y-1">
        <p className="font-semibold text-neutral-800 dark:text-neutral-100">{card.title}</p>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">{card.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
          >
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
              className="text-sm text-blue-500 hover:underline"
            >
              Live site ↗
            </a>
          )}
          {card.repoUrl && (
            <a
              href={card.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:underline"
            >
              GitHub ↗
            </a>
          )}
        </div>
      )}
    </div>
  )
}
