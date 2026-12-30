import type { Metadata } from 'next'
import NotificationsPage from '@/components/NotificationsPage'

export const metadata: Metadata = {
  title: 'اعلان‌ها و پیام‌ها — کافه آورا',
}

export default function NotificationsRoute() {
  return <NotificationsPage />
}