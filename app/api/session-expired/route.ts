import { NextResponse } from 'next/server'
import data from '@/mock/session-expired.json'

export async function GET() {
  await new Promise((r) => setTimeout(r, 200))
  return NextResponse.json({ data })
}