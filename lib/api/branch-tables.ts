import { apiFetch } from './client'

export interface TableItem {
  id: string
  zone: string
  seats: string
  status: 'free' | 'busy'
}

export interface BranchTablesData {
  zones: string[]
  tables: TableItem[]
}

export function getBranchTables() {
  return apiFetch<BranchTablesData>('/branch-tables')
}