import { apiFetch } from './client'

export interface ReviewOrderItem {
  name: string
  qty: number
}

export interface ReviewOrderData {
  orderId: string
  dateLabel: string
  table: string
  items: ReviewOrderItem[]
  total: number
  image: string
  bonusPoints: number
  strengthTags: string[]
  starLabels: Record<string, string>
}

export function getReviewOrder(orderId: string) {
  return apiFetch<ReviewOrderData>(
    `/orders/${encodeURIComponent(orderId)}/review`
  )
}