import { apiFetch } from './client'
import type { Review } from '@/lib/types'

export function getReviews() {
  return apiFetch<Review[]>('/reviews')
}