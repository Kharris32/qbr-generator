import RiskBadge from './RiskBadge'
import { healthScore, riskTier } from '../lib/metrics'

export default function Sidebar({ accounts, activeId, onSelect }) {
  return (
    <nav className="sidebar" aria-label="Accounts">
      <div className="sidebar-header">
        <p className="sidebar-title">Book of Business</p>
        <p className="sidebar-subtitle">{accounts.length} accounts</p>
      </div>
      <ul className="account-list">
        {accounts.map((account) => {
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
