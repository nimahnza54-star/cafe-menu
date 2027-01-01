import type { Metadata } from 'next'
import Error500Page from '@/components/Error500Page'

export const metadata: Metadata = {
  title: 'خطای سرور — کافه آورا',
}

export default function Error500Route() {
  return <Error500Page />
}