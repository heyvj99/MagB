import { cn } from '@/lib/utils'

interface CoordinateTickProps {
  /** Numbered index, e.g. "04" */
  index: string
  /** Short label, e.g. "psychology" */
  label: string
  className?: string
}

/** Specimen-tag style metadata marker — a tick mark + mono label. */
export function CoordinateTick({ index, label, className }: CoordinateTickProps) {
  return (
    <div className={cn('ds-label inline-flex items-center gap-1.5', className)}>
      <span className="w-2 h-px bg-current" aria-hidden="true" />
      {index} · {label}
    </div>
  )
}
