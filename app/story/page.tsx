import type { Metadata } from 'next'
import StoryPage from '@/components/StoryPage'

export const metadata: Metadata = {
  title: 'داستان قهوه و رویدادها — کافه آورا',
}

export default function StoryRoute() {
  return <StoryPage />
}