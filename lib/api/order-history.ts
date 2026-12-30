import { apiFetch } from './client'

export type OrderStatus = 'active' | 'done' | 'cancelled'

export interface OrderHistoryItem {
  name: string
  qty: number
}

export interface OrderHistoryOrder {
  id: string
  status: OrderStatus
  statusLabel: string
  dateLabel: string
  table: string
  items: OrderHistoryItem[]
  total: number
}

export interface OrderHistoryData {
  account: {
    phone: string
  }
  orders: OrderHistoryOrder[]
}

export function getOrderHistory() {
  return apiFetch<OrderHistoryData>('/order-history')
}