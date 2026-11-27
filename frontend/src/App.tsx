import type { Account } from "./features/accounts/types"
import { useCallback, useEffect, useState } from "react"
import { fetchAccounts } from "./features/services/accountsApi"
import AccountList from "./features/accounts/components/AccountList"

export function App() {

  const [accounts, setAccounts] = useState<Account[]>([])

  const loadAccounts = useCallback(() => {
    fetchAccounts().then(setAccounts).catch(console.error)
  }, [])

  useEffect(() => {
    loadAccounts()
  }, [loadAccounts])

  return (
    <div className="flex min-h-svh p-6">
      <div className="flex flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Fast & Reckless Bank</h1>
          <AccountList accounts={accounts} onAccountsChanged={loadAccounts} />
        </div>
      </div>
    </div>
  )
}

export default App
