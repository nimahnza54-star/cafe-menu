import { apiFetch } from './client'

export interface PaymentGateway {
  id: string
  label: string
}

export interface PaymentWallet {
  balance: number
  currency: string
}

export interface PaymentLoyalty {
  points: number
  maxDiscount: number
}

export interface PaymentMethodsData {
  gateways: PaymentGateway[]
  wallet: PaymentWallet
  loyalty: PaymentLoyalty
}

export function getPaymentMethods() {
  return apiFetch<PaymentMethodsData>('/payment-methods')
}