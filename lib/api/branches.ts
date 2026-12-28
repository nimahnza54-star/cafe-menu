import { apiFetch } from './client'

export interface Branch {
  name: string
  address: string
}

export function getBranches() {
  return apiFetch<Branch[]>('/branches')
}