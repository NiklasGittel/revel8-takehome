import { Button } from "@/components/ui/button"
import type { Account } from "../types"
import { formatEuro } from "@/lib/currency"
import { BanknoteArrowDownIcon, BanknoteArrowUpIcon, SendIcon } from "lucide-react"
import DepositDialog from "./DepositDialog"
import { useState } from "react"
import WithdrawDialog from "./WithdrawDialog"

type AccountListItemProps = {
    account: Account
    onAccountsChanged: () => void
}

const AccountListItem = ({ account, onAccountsChanged }: AccountListItemProps) => {

    const [isDepositOpen, setIsDepositOpen] = useState(false)
    const [isWithdrawOpen, setIsWithdrawOpen] = useState(false)

    const onDepositClick = () => setIsDepositOpen(true)
    const onWithdrawClick = () => setIsWithdrawOpen(true)
    const onTransferClick = () => { }

    return (
        <li key={account.id} className="flex gap-1">
            <div>Account ID: {account.id}</div>
            <div className="font-medium text-muted-foreground">Balance: {formatEuro(account.balance)}</div>
            <div>
                <Button size="icon" variant="ghost" onClick={onWithdrawClick}>
                    <BanknoteArrowDownIcon />
                </Button>
                <Button size="icon" variant="ghost" onClick={onDepositClick}>
                    <BanknoteArrowUpIcon />
                </Button>
                <Button size="icon" variant="ghost" onClick={onTransferClick}>
                    <SendIcon />
                </Button>
            </div>
            <DepositDialog
                accountId={account.id}
                open={isDepositOpen}
                onOpenChange={setIsDepositOpen}
                onDeposited={onAccountsChanged}
            />
            <WithdrawDialog
                accountId={account.id}
                open={isWithdrawOpen}
                onOpenChange={setIsWithdrawOpen}
                onWithdrawn={onAccountsChanged}
            />
        </li>
    )
}

export default AccountListItem