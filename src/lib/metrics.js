// Pure calculation helpers. Kept free of React/DOM so they're easy to
// unit test and easy to review in isolation.

const ENGINEER_HOURLY_RATE = 85 // blended fully-loaded rate, used only for the ROI estimate

export function adoptionRate(account) {
  if (account.seatsLicensed === 0) return 0
  return account.seatsActive / account.seatsLicensed
}

export function usageTrendDelta(account) {
  const trend = account.weeklyActiveSeatsPct
  if (!trend || trend.length < 2) return 0
  const first = trend[0]
  const last = trend[trend.length - 1]
  return last - first
}

export function daysUntil(dateStr) {
  const target = new Date(dateStr)
  const now = new Date()
  const msPerDay = 1000 * 60 * 60 * 24
  return Math.ceil((target.getTime() - now.getTime()) / msPerDay)
}

/**
 * Health score is a 0-100 blend of four signals:
 *  - adoption: how much of the purchased seats are actually active
 *  - trend: whether usage is climbing or sliding over the last 6 weeks
 *  - satisfaction: reported CSAT (1-5 scale)
 *  - support load: open tickets, as a drag on the score
 *
 * Weights are intentionally simple (not a trained model) — the point is
 * a transparent, explainable score a CSM can defend in front of a customer,
 * not a black box.
 */
export function healthScore(account) {
  const adoption = adoptionRate(account) * 100 // 0-100
  const trend = usageTrendDelta(account) // typically -50..+50
  const satisfaction = (account.csat / 5) * 100 // 0-100
  const supportDrag = Math.min(account.openSupportTickets * 6, 30) // caps at -30

  const weighted =
    adoption * 0.45 +
    (50 + trend) * 0.25 + // recenter trend around 50 so it contributes positively/negatively
    satisfaction * 0.3 -
    supportDrag

  return Math.max(0, Math.min(100, Math.round(weighted)))
}

export function riskTier(score) {
  if (score >= 70) return 'healthy'
  if (score >= 45) return 'watch'
  return 'at-risk'
}

export function expansionSignal(account) {
  const rate = adoptionRate(account)
  const trend = usageTrendDelta(account)
  return rate > 0.9 && trend >= 0
}

/**
 * Rough time-and-cost-avoidance estimate for the "value delivered" section
 * of a QBR. Deliberately simple and stated as an estimate, not a promise —
 * the goal is a defensible order of magnitude, not false precision.
 */
export function roiEstimate(account) {
  const weeklyMinutesSaved = account.prsReviewedPerWeek * account.avgMinutesSavedPerReview
  const annualHoursSaved = Math.round((weeklyMinutesSaved * 52) / 60)
  const annualCostAvoidance = Math.round(annualHoursSaved * ENGINEER_HOURLY_RATE)
  return { annualHoursSaved, annualCostAvoidance }
}

export function totalIssuesCaught(account) {
  const { bugs, security, style } = account.issuesCaught
  return bugs + security + style
}
