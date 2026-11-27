import { Button } from "@/components/ui/button"
import type { Account } from "../types"
import { formatEuro } from "@/lib/currency"
import { BanknoteArrowDownIcon, BanknoteArrowUpIcon, SendIcon } from "lucide-react"

const AccountListItem = ({ account }: { account: Account }) => {

    const onDepositClick = () => {}
    const onWithdrawClick = () => {}
    const onTransferClick = () => {}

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
        </li>
    )
}

export default AccountListItem