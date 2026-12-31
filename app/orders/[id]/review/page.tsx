import type { Metadata } from 'next'
import ReviewPage from '@/components/ReviewPage'

export const metadata: Metadata = {
  title: 'ثبت نظر و امتیازدهی — کافه آورا',
}

export default function ReviewRoute({
  params,
}: {
  params: { id: string }
}) {
  return <ReviewPage orderId={params.id} />
}