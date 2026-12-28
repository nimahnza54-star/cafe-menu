import { apiFetch } from './client'
import type { Combo } from '@/lib/types'

export function getCombos() {
  return apiFetch<Combo[]>('/combos')
}