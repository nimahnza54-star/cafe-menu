import type { Metadata } from 'next'
import OfflinePage from '@/components/OfflinePage'

export const metadata: Metadata = {
  title: 'حالت آفلاین — کافه آورا',
}

export default function OfflineRoute() {
  return <OfflinePage />
}