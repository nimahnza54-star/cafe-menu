import { NextResponse } from 'next/server'
import data from '@/mock/order-tracking.json'

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  await new Promise((r) => setTimeout(r, 200))

  // Demo: ignores actual order lookup, returns sample tracking if not already present.
  // همیشه سفارش نمونه رو برمی‌گردونه، ولی orderId رو با پارامتر URL هماهنگ می‌کنه
  return NextResponse.json({
    data: { ...data, orderId: params.id },
  })
}