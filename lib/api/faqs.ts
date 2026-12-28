import { apiFetch } from './client'
import type { FaqItem } from '@/lib/types'

export function getFaqs() {
  return apiFetch<FaqItem[]>('/faqs')
}