import type { Metadata } from 'next'
import BranchTablePage from '@/components/BranchTablePage'

export const metadata: Metadata = {
  title: 'انتخاب شعبه و تغییر میز — کافه آورا',
}

export default function BranchRoute() {
  return <BranchTablePage />
}