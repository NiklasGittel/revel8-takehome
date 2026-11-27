import AccountListItem from "./AccountListItem"
import type { Account } from "../types"

type AccountListProps = {
    accounts: Account[]
    onAccountsChanged: () => void
}

const AccountList = ({ accounts, onAccountsChanged }: AccountListProps) => {
    return (
        <div>
            <p className="font-bold">Accounts:</p>
            <ul className="flex flex-col gap-2 w-full">
                {accounts.map(account => (
                    <AccountListItem key={account.id} account={account} onAccountsChanged={onAccountsChanged} />
                ))}
            </ul>
        </div>
    )
}

export default AccountList