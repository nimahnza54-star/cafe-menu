import { apiFetch } from './client'
import type { MenuItem } from '@/lib/types'

export function getProducts() {
  return apiFetch<MenuItem[]>('/products')
}