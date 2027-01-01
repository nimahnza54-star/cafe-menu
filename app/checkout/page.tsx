import type { Metadata } from 'next'
import CheckoutPage from '@/components/CheckoutPage'

export const metadata: Metadata = {
  title: 'تسویه حساب و پرداخت — کافه آورا',
}

export default function CheckoutRoute() {
  return <CheckoutPage />
}
