const WIDTH = 220
const HEIGHT = 40
const PADDING = 4

/**
 * Renders the account's 6-week active-seats trend as a heartbeat-style
 * line: a quiet reference baseline with the real trend drawn over it,
 * colored by risk tier. Meant to be read at a glance, not analyzed.
 */
export default function HealthPulse({ values, tier }) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1

  const points = values.map((v, i) => {
    const x = PADDING + (i / (values.length - 1)) * (WIDTH - PADDING * 2)
    const y = HEIGHT - PADDING - ((v - min) / range) * (HEIGHT - PADDING * 2)
    return [x, y]
  })

  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const color = tier === 'healthy' ? 'var(--healthy)' : tier === 'watch' ? 'var(--watch)' : 'var(--at-risk)'
  const [lastX, lastY] = points[points.length - 1]

  return (
    <svg
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Active seats trend over the last ${values.length} weeks`}
    >
      <line x1={PADDING} y1={HEIGHT / 2} x2={WIDTH - PADDING} y2={HEIGHT / 2} stroke="var(--border)" strokeWidth="1" />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastY} r="3" fill={color} />
    </svg>
  )
}
