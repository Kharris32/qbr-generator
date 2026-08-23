import HealthPulse from './HealthPulse'
import RiskBadge from './RiskBadge'
import MetricCard from './MetricCard'
import {
  healthScore,
  riskTier,
  roiEstimate,
  totalIssuesCaught,
  daysUntil,
  expansionSignal,
  adoptionRate,
} from '../lib/metrics'

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

function nextSteps(account, tier) {
  const steps = []
  const daysToRenewal = daysUntil(account.renewalDate)

  if (tier === 'at-risk') {
    steps.push(`Schedule an executive check-in with ${account.champion.name} before ${dateFmt.format(new Date(account.renewalDate))}.`)
    steps.push('Run a re-onboarding session — usage suggests the team never reached full workflow adoption.')
  }
  if (tier === 'watch') {
    steps.push(`Confirm ${account.champion.name} is still the right champion; usage has been trending down.`)
  }
  if (expansionSignal(account)) {
    steps.push('Raise a seat expansion — adoption is at capacity and still climbing.')
  }
  if (account.openSupportTickets > 0) {
    steps.push(`Close out ${account.openSupportTickets} open support ticket${account.openSupportTickets > 1 ? 's' : ''} before the renewal conversation.`)
  }
  if (daysToRenewal <= 45) {
    steps.push(`Renewal is in ${daysToRenewal} days — confirm procurement contact and paperwork timeline.`)
  }
  if (steps.length === 0) {
    steps.push('No urgent action — maintain the regular cadence and continue monitoring usage.')
  }
  return steps
}

export default function QBR({ account }) {
  const score = healthScore(account)
  const tier = riskTier(score)
  const { annualHoursSaved, annualCostAvoidance } = roiEstimate(account)
  const issues = totalIssuesCaught(account)
  const adoption = Math.round(adoptionRate(account) * 100)
  const daysToRenewal = daysUntil(account.renewalDate)
  const steps = nextSteps(account, tier)

  return (
    <article className="report">
      <p className="report-eyebrow">Quarterly Business Review</p>
      <h1 className="report-title">{account.company}</h1>
      <p className="report-subtitle">
        {account.segment} · {currency.format(account.arr)} ARR · Renews {dateFmt.format(new Date(account.renewalDate))} (
        {daysToRenewal} days)
      </p>

      <div className="pulse-row">
        <HealthPulse values={account.weeklyActiveSeatsPct} tier={tier} />
        <div>
          <div className="pulse-score">{score}</div>
          <div className="pulse-label">Health score</div>
        </div>
        <RiskBadge tier={tier} />
      </div>

      <section className="section">
        <h2 className="section-heading">Executive Summary</h2>
        <p className="section-body">
          {account.company} has {account.seatsActive} of {account.seatsLicensed} licensed seats active (
          {adoption}% adoption), with a champion in {account.champion.name} ({account.champion.title}). Last direct
          touchpoint was {dateFmt.format(new Date(account.lastTouchpoint))}. {account.notes}
        </p>
      </section>

      <section className="section">
        <h2 className="section-heading">Adoption & Usage</h2>
        <div className="metric-grid">
          <MetricCard value={`${adoption}%`} label="Seats active" />
          <MetricCard value={account.prsReviewedPerWeek} label="PRs reviewed / week" />
          <MetricCard value={issues} label="Issues caught this quarter" />
          <MetricCard value={account.csat.toFixed(1)} label="CSAT (out of 5)" />
        </div>
      </section>

      <section className="section">
        <h2 className="section-heading">Value Delivered</h2>
        <div className="metric-grid">
          <MetricCard value={annualHoursSaved.toLocaleString()} label="Engineering hours saved / yr (est.)" />
          <MetricCard value={currency.format(annualCostAvoidance)} label="Cost avoidance / yr (est.)" />
          <MetricCard value={account.issuesCaught.security} label="Security issues caught" />
          <MetricCard value={account.issuesCaught.bugs} label="Bugs caught" />
        </div>
      </section>

      <section className="section">
        <h2 className="section-heading">Health & Risk</h2>
        <div className="callout" data-tone={tier === 'at-risk' ? 'warn' : 'info'}>
          {tier === 'healthy' &&
            'Adoption and sentiment are both strong. No intervention needed beyond the standard cadence.'}
          {tier === 'watch' &&
            'Usage or sentiment has softened. Worth a proactive check-in before it becomes a renewal risk.'}
          {tier === 'at-risk' &&
            'Multiple risk signals present — declining usage, low CSAT, or an unresponsive champion. Treat as a save motion.'}
        </div>
      </section>

      <section className="section">
        <h2 className="section-heading">Next Steps</h2>
        <ul className="next-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>
    </article>
  )
}
