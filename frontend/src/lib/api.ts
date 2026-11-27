
const API_BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:8080").replace(/\/+$/, "")

export const apiUrl = (path: string) => `${API_BASE_URL}/api/v1${path}`

export const problemDetail = async (response: Response): Promise<string> => {
    const body = await response.text()
    try {
        const parsed = JSON.parse(body)
        if (typeof parsed?.detail === "string") return parsed.detail
    } catch {
    }
    return body
}
