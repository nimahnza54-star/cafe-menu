import type { Metadata } from 'next'
import OrderHistoryPage from '@/components/OrderHistoryPage'

export const metadata: Metadata = {
  title: 'تاریخچه سفارش‌ها — کافه آورا',
}

export default function OrdersRoute() {
  return <OrderHistoryPage />
}