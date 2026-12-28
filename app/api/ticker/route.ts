import { NextResponse } from 'next/server'
import ticker from '@/mock/ticker.json'

export async function GET() {
  await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: ticker })
}