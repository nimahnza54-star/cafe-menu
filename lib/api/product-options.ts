import { apiFetch } from './client'
import type { ProductOptions } from '@/lib/types'

export type { ProductOptions }

export function getProductOptions() {
  return apiFetch<ProductOptions>('/product-options')
}
