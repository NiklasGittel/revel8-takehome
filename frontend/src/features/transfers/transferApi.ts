import { InsufficientFundsError } from "@/features/services/accountsApi"
import { apiUrl, problemDetail } from "@/lib/api"

export class InvalidTransferError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "InvalidTransferError"
    }
}

export const transfer = async (fromAccountId: number, toAccountId: number, amount: number): Promise<void> => {
    const response = await fetch(apiUrl("/transfer"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fromAccountId, toAccountId, amount }),
    })
    if (response.status === 422) {
        throw new InsufficientFundsError()
    }
    if (response.status === 400) {
        throw new InvalidTransferError(await problemDetail(response))
    }
    if (!response.ok) {
        throw new Error("Failed to transfer")
    }
}
