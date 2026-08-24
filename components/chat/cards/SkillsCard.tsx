import type { SkillsCard as SkillsCardType } from '@/lib/types'

interface Props {
  card: SkillsCardType
}

export function SkillsCard({ card }: Props) {
  return (
    <div className="ds-radius-lg border border-ink-20 bg-paper p-4 space-y-3">
      <p className="ds-label">
        {card.category}
      </p>
      <div className="flex flex-wrap gap-2">
        {card.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 ds-small ds-radius-sm bg-moss-10 text-moss"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
