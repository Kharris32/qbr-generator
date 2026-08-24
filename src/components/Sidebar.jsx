import { useMemo, useState } from 'react'
import RiskBadge from './RiskBadge'
import { healthScore, riskTier } from '../lib/metrics'

const TIER_ORDER = { 'at-risk': 0, watch: 1, healthy: 2 }

export default function Sidebar({ accounts, activeId, onSelect }) {
  const [sortBy, setSortBy] = useState('default')

  const sortedAccounts = useMemo(() => {
    if (sortBy === 'default') return accounts

    const withTier = accounts.map((account) => ({
      account,
      tier: riskTier(healthScore(account)),
    }))

    withTier.sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier])
    return withTier.map((entry) => entry.account)
  }, [accounts, sortBy])

  return (
    <nav className="sidebar" aria-label="Accounts">
      <div className="sidebar-header">
        <p className="sidebar-title">Book of Business</p>
        <p className="sidebar-subtitle">{accounts.length} accounts</p>
        <select
          className="sidebar-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort accounts"
        >
          <option value="default">Sort: Default</option>
          <option value="risk">Sort: Risk (at-risk first)</option>
        </select>
      </div>
      <ul className="account-list">
        {sortedAccounts.map((account) => {
          const tier = riskTier(healthScore(account))
          return (
            <li key={account.id}>
              <button
                type="button"
                className="account-item"
                data-active={account.id === activeId}
                onClick={() => onSelect(account.id)}
              >
                <span className="account-item-main">
                  <span className="account-item-name">{account.company}</span>
                  <span className="account-item-segment">{account.segment}</span>
                </span>
                <RiskBadge tier={tier} />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
