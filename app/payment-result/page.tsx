import type { Metadata } from 'next'
import { Suspense } from 'react'
import PaymentResultPage from '@/components/PaymentResultPage'

export const metadata: Metadata = {
  title: 'نتیجه پرداخت — کافه آورا',
}

export default function PaymentResultRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
          <div className="text-cafe-muted text-sm animate-pulse">
            در حال بارگذاری...
          </div>
        </div>
      }
    >
      <PaymentResultPage />
    </Suspense>
  )
}
