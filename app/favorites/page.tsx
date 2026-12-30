import type { Metadata } from 'next'
import FavoritesPage from '@/components/FavoritesPage'

export const metadata: Metadata = {
  title: 'علاقه‌مندی‌ها — کافه آورا',
}

export default function FavoritesRoute() {
  return <FavoritesPage />
}