const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || '/api'

export interface ApiResponse<T> {
  data: T
}

export interface ApiError {
  error: string
}

export async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
  })

  if (!res.ok) {
    let message = `API error: ${res.status}`
    try {
      const err = await res.json()
      if (err?.error) message = err.error
    } catch {}
    throw new Error(message)
  }

  const json: ApiResponse<T> = await res.json()
  return json.data
}