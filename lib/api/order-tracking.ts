import { apiFetch } from './client'

export interface OrderTrackingItem {
  name: string
  qty: number
  price: number
}

export interface OrderTrackingStage {
  title: string
  desc: string
}

export interface OrderTracking {
  orderId: string
  table: string
  branch: string
  currentStage: number
  totalPaid: number
  paymentStatus: 'paid' | 'pending' | 'failed'
  baristaName: string
  items: OrderTrackingItem[]
  stages: OrderTrackingStage[]
  etas: string[]
}

export function getOrderTracking(orderId: string) {
  return apiFetch<OrderTracking>(`/orders/${encodeURIComponent(orderId)}`)
}