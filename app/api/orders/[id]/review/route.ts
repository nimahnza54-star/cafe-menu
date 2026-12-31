import { NextResponse } from 'next/server'
import ordersData from '@/mock/order-history.json'
import meta from '@/mock/review.json'

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  await new Promise((r) => setTimeout(r, 200))

  const order = ordersData.orders.find((o) => o.id === params.id)
  if (!order) {
    return NextResponse.json(
      { error: 'سفارش پیدا نشد' },
      { status: 404 }
    )
  }

  return NextResponse.json({
    data: {
      orderId: order.id,
      dateLabel: order.dateLabel,
      table: order.table,
      items: order.items,
      total: order.total,
      image: meta.image,
      bonusPoints: meta.bonusPoints,
      strengthTags: meta.strengthTags,
      starLabels: meta.starLabels,
    },
  })
}