import type { Metadata } from 'next'
import ProductDetail from '@/components/ProductDetail'

export const metadata: Metadata = {
  title: 'جزئیات محصول — کافه آورا',
}

export default function ProductPage({ params }: { params: { id: string } }) {
  return <ProductDetail productId={Number(params.id)} />
}
