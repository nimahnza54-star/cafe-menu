import type { Metadata } from 'next'
import LoyaltyPage from '@/components/LoyaltyPage'

export const metadata: Metadata = {
  title: 'باشگاه مشتریان و جوایز — کافه آورا',
}

export default function LoyaltyRoute() {
  return <LoyaltyPage />
}