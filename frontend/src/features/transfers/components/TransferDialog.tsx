import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { InsufficientFundsError } from "@/features/services/accountsApi"
import { InvalidTransferError, transfer } from "../transferApi"

type TransferDialogProps = {
    accountId: number
    open: boolean
    onOpenChange: (open: boolean) => void
    onTransferred: () => void
}

type TransferFormState = {
    toAccountId: string
    amount: string
    error: string | null
}

const TransferDialog = ({ accountId, open, onOpenChange, onTransferred }: TransferDialogProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm">
                <TransferForm
                    accountId={accountId}
                    onSuccess={() => {
                        onTransferred()
                        onOpenChange(false)
                    }}
                />
            </DialogContent>
        </Dialog>
    )
}

const TransferForm = ({ accountId, onSuccess }: { accountId: number; onSuccess: () => void }) => {
    const [state, formAction, isPending] = useActionState(
        async (_prev: TransferFormState, formData: FormData): Promise<TransferFormState> => {
            const toAccountId = String(formData.get("toAccountId") ?? "")
            const amount = String(formData.get("amount") ?? "")

            const toId = Number(toAccountId)
            if (!Number.isInteger(toId) || toId <= 0) {
                return { toAccountId, amount, error: "Please enter a valid recipient account ID." }
            }
            if (toId === accountId) {
                return { toAccountId, amount, error: "You can't transfer to the same account." }
            }

            const cents = Math.round(parseFloat(amount) * 100)
            if (!Number.isFinite(cents) || cents <= 0) {
                return { toAccountId, amount, error: "Please enter an amount greater than 0." }
            }

            try {
                await transfer(accountId, toId, cents)
            } catch (err) {
                if (err instanceof InsufficientFundsError) {
                    return { toAccountId, amount, error: "Insufficient funds. You can't transfer more than your current balance." }
                }
                if (err instanceof InvalidTransferError) {
                    return { toAccountId, amount, error: err.message || "Invalid transfer." }
                }
                return { toAccountId, amount, error: "Transfer failed. Please try again." }
            }

            onSuccess()
            return { toAccountId: "", amount: "", error: null }
        },
        { toAccountId: "", amount: "", error: null },
    )

    return (
        <form action={formAction} className="grid gap-4">
            <DialogHeader>
                <DialogTitle>Transfer Funds</DialogTitle>
                <DialogDescription>
                    Enter the recipient account and the amount you wish to transfer and click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-2">
                <Input
                    name="toAccountId"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    placeholder="Recipient account ID"
                    aria-label="Recipient account ID"
                    aria-invalid={state.error ? true : undefined}
                    defaultValue={state.toAccountId}
                    disabled={isPending}
                    required
                />
                <div className="relative">
                    <Input
                        name="amount"
                        type="number"
                        inputMode="decimal"
                        min="0.01"
                        step="0.01"
                        placeholder="0,00"
                        aria-label="Amount in euros"
                        aria-invalid={state.error ? true : undefined}
                        defaultValue={state.amount}
                        disabled={isPending}
                        required
                        className="pr-7"
                    />
                    <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-muted-foreground">€</span>
                </div>
                {state.error && <p className="text-sm text-destructive">{state.error}</p>}
            </div>
            <DialogFooter>
                <DialogClose render={<Button type="button" variant="outline" disabled={isPending} />}>
                    Cancel
                </DialogClose>
                <Button type="submit" disabled={isPending}>
                    {isPending ? "Saving..." : "Save"}
                </Button>
            </DialogFooter>
        </form>
    )
}

export default TransferDialog
