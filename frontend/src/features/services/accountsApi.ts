import type { AccountsPage } from "../accounts/types"

export class InsufficientFundsError extends Error {
    constructor() {
        super("Insufficient funds")
        this.name = "InsufficientFundsError"
    }
}

export const fetchAccounts = async (offset: number, limit: number): Promise<AccountsPage> => {
    const params = new URLSearchParams({ offset: String(offset), limit: String(limit) })
    const response = await fetch(`http://localhost:8080/api/v1/accounts?${params}`)
    if (!response.ok) {
        throw new Error("Failed to fetch accounts")
    }
    return response.json()
}

export const createAccount = async (): Promise<number> => {
    const response = await fetch("http://localhost:8080/api/v1/accounts", { method: "POST" })
    if (!response.ok) {
        throw new Error("Failed to create account")
    }
    const data = await response.json()
    return data.accountId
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
