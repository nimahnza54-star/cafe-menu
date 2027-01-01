import type { Metadata } from 'next'
import SearchPage from '@/components/SearchPage'

export const metadata: Metadata = {
  title: 'جست‌وجو و فیلتر پیشرفته — کافه آورا',
}

export default function SearchRoute() {
  return <SearchPage />
}
