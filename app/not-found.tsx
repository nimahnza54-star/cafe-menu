import type { Metadata } from 'next'
import NotFoundPage from '@/components/NotFoundPage'

export const metadata: Metadata = {
  title: 'صفحه پیدا نشد — کافه آورا',
}

export default function NotFound() {
  return <NotFoundPage />
}
