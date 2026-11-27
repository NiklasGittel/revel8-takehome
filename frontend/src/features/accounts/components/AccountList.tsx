import AccountListItem from "./AccountListItem"
import type { Account } from "../types"

const AccountList = ({ accounts }: { accounts: Account[] }) => {
    return (
        <div>
            <p className="font-bold">Accounts:</p>
            <ul className="flex flex-col gap-2 w-full">
                {accounts.map(account => (
                    <AccountListItem key={account.id} account={account} />
                ))}
            </ul>
        </div>
    )
}

export default AccountList