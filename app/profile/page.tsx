import type { Metadata } from 'next'
import ProfilePage from '@/components/ProfilePage'

export const metadata: Metadata = {
  title: 'پروفایل و حریم خصوصی — کافه آورا',
}

export default function ProfileRoute() {
  return <ProfilePage />
}