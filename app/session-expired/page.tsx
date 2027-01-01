import type { Metadata } from 'next'
import SessionExpiredPage from '@/components/SessionExpiredPage'

export const metadata: Metadata = {
  title: 'نشست منقضی‌شده — کافه آورا',
}

export default function SessionExpiredRoute() {
  return <SessionExpiredPage />
}