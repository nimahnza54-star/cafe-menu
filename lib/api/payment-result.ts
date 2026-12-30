import { apiFetch } from './client'

export interface PaymentResult {
  orderId: string
  referenceNumber: string
  amount: number
  gateway: string
  time: string
  bonusPoints: number
  table: string
  estimatedTime: number
  failureReason: string
}

export function getPaymentResult() {
  return apiFetch<PaymentResult>('/payment-result')
}