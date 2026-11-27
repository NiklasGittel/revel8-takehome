import { useCallback, useEffect, useRef, useState } from "react"
import { useVirtualizer } from "@tanstack/react-virtual"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"
import AccountListItem from "./AccountListItem"
import AccountsPagination from "./AccountsPagination"
import DepositDialog from "./DepositDialog"
import WithdrawDialog from "./WithdrawDialog"
import TransferDialog from "@/features/transfers/components/TransferDialog"
import type { Account } from "../types"

type AccountAction = "deposit" | "withdraw" | "transfer"

type AccountListProps = {
    accounts: Account[]
    offset: number
    limit: number
    total: number
    onOffsetChange: (offset: number) => void
    onLimitChange: (limit: number) => void
    onAccountsChanged: () => void
    onAddAccount: () => void
}

const ROW_HEIGHT = 40
const VIEWPORT_HEIGHT = 480

const AccountList = ({
    accounts,
    offset,
    limit,
    total,
    onOffsetChange,
    onLimitChange,
    onAccountsChanged,
    onAddAccount,
}: AccountListProps) => {
    const [activeAction, setActiveAction] = useState<{ type: AccountAction; accountId: number } | null>(null)

    const scrollRef = useRef<HTMLDivElement | null>(null)

    const virtualizer = useVirtualizer({
        count: accounts.length,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => ROW_HEIGHT,
        overscan: 8,
    })

    useEffect(() => {
        virtualizer.scrollToOffset(0)
    }, [offset, limit, virtualizer])

    const closeDialog = useCallback((open: boolean) => {
        if (!open) setActiveAction(null)
    }, [])

    const onDepositClick = useCallback(
        (accountId: number) => setActiveAction({ type: "deposit", accountId }),
        [],
    )
    const onWithdrawClick = useCallback(
        (accountId: number) => setActiveAction({ type: "withdraw", accountId }),
        [],
    )
    const onTransferClick = useCallback(
        (accountId: number) => setActiveAction({ type: "transfer", accountId }),
        [],
    )

    const virtualRows = virtualizer.getVirtualItems()

    return (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
            <p className="font-bold">Accounts:</p>
            <div
                ref={scrollRef}
                className="w-full overflow-y-auto rounded-md border"
                style={{
                    height: Math.min(VIEWPORT_HEIGHT, Math.max(ROW_HEIGHT, accounts.length * ROW_HEIGHT)),
                }}
            >
                <ul className="relative w-full" style={{ height: virtualizer.getTotalSize() }}>
                    {virtualRows.map(virtualRow => {
                        const account = accounts[virtualRow.index]
                        return (
                            <li
                                key={account.id}
                                className="absolute inset-x-0 top-0 px-2"
                                style={{
                                    height: virtualRow.size,
                                    transform: `translateY(${virtualRow.start}px)`,
                                }}
                            >
                                <AccountListItem
                                    account={account}
                                    onDepositClick={onDepositClick}
                                    onWithdrawClick={onWithdrawClick}
                                    onTransferClick={onTransferClick}
                                />
                            </li>
                        )
                    })}
                </ul>
            </div>
            <AccountsPagination
                offset={offset}
                limit={limit}
                total={total}
                onOffsetChange={onOffsetChange}
                onLimitChange={onLimitChange}
            />
            <div className="flex justify-center mt-4">
                <Button variant="outline" onClick={onAddAccount}>
                    <PlusIcon />
                    Add account
                </Button>
            </div>
            {activeAction?.type === "deposit" && (
                <DepositDialog
                    accountId={activeAction.accountId}
                    open
                    onOpenChange={closeDialog}
                    onDeposited={onAccountsChanged}
                />
            )}
            {activeAction?.type === "withdraw" && (
                <WithdrawDialog
                    accountId={activeAction.accountId}
                    open
                    onOpenChange={closeDialog}
                    onWithdrawn={onAccountsChanged}
                />
            )}
            {activeAction?.type === "transfer" && (
                <TransferDialog
                    accountId={activeAction.accountId}
                    open
                    onOpenChange={closeDialog}
                    onTransferred={onAccountsChanged}
                />
            )}
        </div>
    )
}

export default AccountList
