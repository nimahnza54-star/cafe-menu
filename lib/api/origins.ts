import { apiFetch } from './client'
import type { OriginCard } from '@/lib/types'

export function getOrigins() {
  return apiFetch<OriginCard[]>('/origins')
}