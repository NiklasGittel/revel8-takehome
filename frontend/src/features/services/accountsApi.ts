import type { Account } from "../accounts/types"

export class InsufficientFundsError extends Error {
    constructor() {
        super("Insufficient funds")
        this.name = "InsufficientFundsError"
    }
}

export const fetchAccounts = async (): Promise<Account[]> => {
    const response = await fetch("http://localhost:8080/api/v1/accounts")
    if (!response.ok) {
        throw new Error("Failed to fetch accounts")
    }
    const data = await response.json()
    return data.accounts
}

export const deposit = async (accountId: number, amount: number): Promise<void> => {
    const response = await fetch(`http://localhost:8080/api/v1/accounts/${accountId}/deposit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amount }),
    })
    if (!response.ok) {
        throw new Error("Failed to deposit")
    }
}

export const withdraw = async (accountId: number, amount: number): Promise<void> => {
    const response = await fetch(`http://localhost:8080/api/v1/accounts/${accountId}/withdraw`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amount }),
    })
    if (response.status === 422) {
        throw new InsufficientFundsError()
    }
    if (!response.ok) {
        throw new Error("Failed to withdraw")
    }
}
