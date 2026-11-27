import { Button } from "@/components/ui/button"
import type { Account } from "../types"
import { formatEuro } from "@/lib/currency"
import { BanknoteArrowDownIcon, BanknoteArrowUpIcon, SendIcon } from "lucide-react"

type AccountListItemProps = {
    account: Account
    onDepositClick: (accountId: number) => void
    onWithdrawClick: (accountId: number) => void
    onTransferClick: (accountId: number) => void
}

const AccountListItem = ({
    account,
    onDepositClick,
    onWithdrawClick,
    onTransferClick,
}: AccountListItemProps) => {
    return (
        <div className="flex h-full items-center gap-4 whitespace-nowrap">
            <div className="w-40 shrink-0">Account ID: {account.id}</div>
            <div className="shrink-0 font-medium text-muted-foreground">
                Balance: {formatEuro(account.balance)}
            </div>
            <div className="ml-auto flex">
                <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Withdraw from account ${account.id}`}
                    onClick={() => onWithdrawClick(account.id)}
                >
                    <BanknoteArrowDownIcon />
                </Button>
                <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Deposit to account ${account.id}`}
                    onClick={() => onDepositClick(account.id)}
                >
                    <BanknoteArrowUpIcon />
                </Button>
                <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Transfer from account ${account.id}`}
                    onClick={() => onTransferClick(account.id)}
                >
                    <SendIcon />
                </Button>
            </div>
        </div>
    )
}

export default AccountListItem
