import type { Metadata } from 'next'
import AboutPage from '@/components/AboutPage'

export const metadata: Metadata = {
  title: 'درباره کافه و ساعات کاری — کافه آورا',
}

export default function AboutRoute() {
  return <AboutPage />
}