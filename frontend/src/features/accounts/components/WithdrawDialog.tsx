import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { InsufficientFundsError, withdraw } from "@/features/services/accountsApi"

type WithdrawDialogProps = {
    accountId: number
    open: boolean
    onOpenChange: (open: boolean) => void
    onWithdrawn: () => void
}

type WithdrawFormState = {
    amount: string
    error: string | null
}

const WithdrawDialog = ({ accountId, open, onOpenChange, onWithdrawn: onWithdrawn }: WithdrawDialogProps) => {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-sm">
                <WithdrawForm
                    accountId={accountId}
                    onSuccess={() => {
                        onWithdrawn()
                        onOpenChange(false)
                    }}
                />
            </DialogContent>
        </Dialog>
    )
}

const WithdrawForm = ({ accountId, onSuccess }: { accountId: number; onSuccess: () => void }) => {
    const [state, formAction, isPending] = useActionState(
        async (_prev: WithdrawFormState, formData: FormData): Promise<WithdrawFormState> => {
            const amount = String(formData.get("amount") ?? "")
            const cents = Math.round(parseFloat(amount) * 100)
            if (!Number.isFinite(cents) || cents <= 0) {
                return { amount, error: "Please enter an amount greater than 0." }
            }

            try {
                await withdraw(accountId, cents)
            } catch (err) {
                if (err instanceof InsufficientFundsError) {
                    return { amount, error: "Insufficient funds. You can't withdraw more than your current balance." }
                }
                return { amount, error: "Withdrawal failed. Please try again." }
            }

            onSuccess()
            return { amount: "", error: null }
        },
        { amount: "", error: null },
    )

    return (
        <form action={formAction} className="grid gap-4">
            <DialogHeader>
                <DialogTitle>Withdraw Funds</DialogTitle>
                <DialogDescription>
                    Enter the amount you wish to withdraw and click save when you're done.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-1">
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

export default WithdrawDialog
