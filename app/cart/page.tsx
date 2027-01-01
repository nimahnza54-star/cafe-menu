import type { Metadata } from 'next'
import CartPage from '@/components/CartPage'

export const metadata: Metadata = {
  title: 'سبد خرید — کافه آورا',
}

export default function CartRoute() {
  return <CartPage />
}
