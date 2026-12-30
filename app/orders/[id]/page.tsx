import type { Metadata } from 'next'
import OrderTrackingPage from '@/components/OrderTrackingPage'

export const metadata: Metadata = {
  title: 'پیگیری زنده سفارش — کافه آورا',
}

export default function OrderTrackingRoute({
  params,
}: {
  params: { id: string }
}) {
  return <OrderTrackingPage orderId={params.id} />
}