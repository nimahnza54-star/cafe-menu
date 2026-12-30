import { apiFetch } from './client'

export interface ProductOption {
  id: string
  label: string
  extra: number
  note?: string
}

export interface ProductOptions {
  sizes: ProductOption[]
  milks: ProductOption[]
  sweetness: ProductOption[]
  temperature: ProductOption[]
  addons: ProductOption[]
}

export function getProductOptions() {
  return apiFetch<ProductOptions>('/product-options')
}