import { Button } from "@/components/ui/button"
import type { Account } from "./features/accounts/types"
import { useEffect, useState } from "react"
import { fetchAccounts } from "./accountsApi"
import AccountList from "./features/accounts/components/AccountList"

export function App() {

  const [accounts, setAccounts] = useState<Account[]>([])

  useEffect(() => {
    fetchAccounts().then(setAccounts).catch(console.error)
  }, [])
  return (
    <div className="flex min-h-svh p-6">
      <div className="flex flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Fast & Reckless Bank</h1>
          <AccountList accounts={accounts} />
        </div>
      </div>
    </div>
  )
}

export default App
