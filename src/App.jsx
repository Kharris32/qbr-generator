import { useState } from 'react'
import Sidebar from './components/Sidebar'
import QBR from './components/QBR'
import { accounts } from './data/accounts'

export default function App() {
  const [activeId, setActiveId] = useState(accounts[0].id)
  const activeAccount = accounts.find((a) => a.id === activeId) ?? accounts[0]

  return (
    <div className="app">
      <Sidebar accounts={accounts} activeId={activeId} onSelect={setActiveId} />
      <main>
        <QBR account={activeAccount} />
      </main>
    </div>
  )
}
