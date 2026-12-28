import { apiFetch } from './client'

export function getTicker() {
  return apiFetch<string[]>('/ticker')
}