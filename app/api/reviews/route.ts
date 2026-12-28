import { NextResponse } from 'next/server'
import reviews from '@/mock/reviews.json'

export async function GET() {
  await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: reviews })
}