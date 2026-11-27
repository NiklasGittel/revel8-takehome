import type { AccountsPage } from "./features/accounts/types"
import { useCallback, useEffect, useState } from "react"
import { createAccount, fetchAccounts } from "./features/services/accountsApi"
import AccountList from "./features/accounts/components/AccountList"

const DEFAULT_PAGE_SIZE = 50

export function App() {

  const [offset, setOffset] = useState(0)
  const [limit, setLimit] = useState(DEFAULT_PAGE_SIZE)
  const [page, setPage] = useState<AccountsPage>({
    accounts: [],
    offset: 0,
    limit: DEFAULT_PAGE_SIZE,
    total: 0,
  })

  const loadAccounts = useCallback(() => {
    fetchAccounts(offset, limit).then(setPage).catch(console.error)
  }, [offset, limit])

  useEffect(() => {
    loadAccounts()
  }, [loadAccounts])

  const onAddAccount = useCallback(() => {
    createAccount()
      .then(() => {
        const lastPageOffset = Math.floor(page.total / limit) * limit
        if (lastPageOffset === offset) loadAccounts()
        else setOffset(lastPageOffset)
      })
      .catch(console.error)
  }, [page.total, limit, offset, loadAccounts])

  const onLimitChange = useCallback((nextLimit: number) => {
    setLimit(nextLimit)
    setOffset(0)
  }, [])

  return (
    <div className="flex min-h-svh p-6">
      <div className="flex w-full flex-col gap-4 text-sm leading-loose">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
          <h1 className="font-medium">Fast &amp; Reckless Bank</h1>
          <AccountList
            accounts={page.accounts}
            offset={page.offset}
            limit={page.limit}
            total={page.total}
            onOffsetChange={setOffset}
            onLimitChange={onLimitChange}
            onAccountsChanged={loadAccounts}
            onAddAccount={onAddAccount}
          />
        </div>
      </div>
    </div>
  )
}

export default App
