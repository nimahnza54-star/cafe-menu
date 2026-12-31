import { apiFetch } from './client'

export interface Branch {
  name: string
  address: string
  closingTime?: string
}

export function getBranches() {
  return apiFetch<Branch[]>('/branches')
}