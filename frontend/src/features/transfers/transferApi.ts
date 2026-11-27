import { InsufficientFundsError } from "@/features/services/accountsApi"

export class InvalidTransferError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "InvalidTransferError"
    }
}

export const transfer = async (fromAccountId: number, toAccountId: number, amount: number): Promise<void> => {
    const response = await fetch("http://localhost:8080/api/v1/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromAccountId, toAccountId, amount }),
    })
    if (response.status === 422) {
        throw new InsufficientFundsError()
    }
    if (response.status === 400) {
        throw new InvalidTransferError(await response.text())
    }
    if (!response.ok) {
        throw new Error("Failed to transfer")
    }
}
