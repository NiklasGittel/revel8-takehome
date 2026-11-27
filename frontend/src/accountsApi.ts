import type { Account } from "./features/accounts/types"

export const fetchAccounts = async (): Promise<Account[]> => {
    const response = await fetch("http://localhost:8080/api/v1/accounts")
    if (!response.ok) {
        throw new Error("Failed to fetch accounts")
    }
    const data = await response.json()
    return data.accounts
}