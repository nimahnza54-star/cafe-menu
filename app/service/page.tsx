import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = {
  title: 'سرویس میز و وای‌فای — کافه آورا',
}

export default function ServiceRoute() {
  return <ServicePage />
}