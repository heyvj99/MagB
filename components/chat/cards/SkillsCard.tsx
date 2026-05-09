import type { SkillsCard as SkillsCardType } from '@/lib/types'

interface Props {
  card: SkillsCardType
}

export function SkillsCard({ card }: Props) {
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-4 space-y-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
        {card.category}
      </p>
      <div className="flex flex-wrap gap-2">
        {card.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-sm rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
