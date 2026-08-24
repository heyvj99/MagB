'use client'

import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/utils'

export interface ConstellationNode {
  x: number
  y: number
  accent?: 'sage' | 'gold'
}

export interface ConstellationProps {
  /** Node positions in the SVG's local coordinate space (matches width/height). */
  nodes: ConstellationNode[]
  /** Index pairs into `nodes` — which nodes get a connecting line. */
  connections: [number, number][]
  width?: number
  height?: number
  className?: string
}

function dist(a: ConstellationNode, b: ConstellationNode) {
  return Math.hypot(b.x - a.x, b.y - a.y)
}

/**
 * The signature system-mark — dotted lines connecting small filled nodes,
 * drawn in via stroke-dashoffset the first time it scrolls into view.
 * Reduced motion collapses the draw to instant (the global tokens.css rule
 * already zeroes transition-duration).
 */
export function Constellation({
  nodes,
  connections,
  width = 240,
  height = 160,
  className,
}: ConstellationProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div ref={ref} className={cn('inline-block', className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        aria-hidden="true"
        className="overflow-visible"
      >
        {connections.map(([a, b], i) => {
          const from = nodes[a]
          const to = nodes[b]
          if (!from || !to) return null
          const length = dist(from, to)
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="var(--color-ink-blue)"
              strokeWidth={1}
              style={{
                strokeDasharray: length,
                strokeDashoffset: inView ? 0 : length,
                transition: `stroke-dashoffset var(--dur-draw) var(--ease-out) ${i * 80}ms`,
              }}
            />
          )
        })}
        {nodes.map((node, i) => (
          <circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={3}
            fill={node.accent === 'gold' ? 'var(--color-gold)' : 'var(--color-moss)'}
            style={{
              opacity: inView ? 1 : 0,
              transition: `opacity var(--dur-hover) var(--ease-out) ${i * 80 + 150}ms`,
            }}
          />
        ))}
      </svg>
    </div>
  )
}
