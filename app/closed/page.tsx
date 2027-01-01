import type { Metadata } from 'next'
import ClosedPage from '@/components/ClosedPage'

export const metadata: Metadata = {
  title: 'کافه بسته است — کافه آورا',
}

export default function ClosedRoute() {
  return <ClosedPage />
}