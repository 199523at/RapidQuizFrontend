import axios, { isAxiosError } from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1',
  timeout: 10_000,
})

/** Sunucunun {"error": {"code"}} govdesindeki kod; ag hatasinda "network". */
export function errorCode(error: unknown): string {
  if (isAxiosError(error)) return error.response?.data?.error?.code ?? 'network'
  return 'network'
}
