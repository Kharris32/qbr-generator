const LABELS = {
  healthy: 'Healthy',
  watch: 'Watch',
  'at-risk': 'At risk',
}

export default function RiskBadge({ tier }) {
  return (
    <span className="risk-badge" data-tier={tier}>
      <span className="risk-dot" />
      {LABELS[tier] ?? tier}
    </span>
  )
}
