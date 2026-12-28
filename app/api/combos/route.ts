import { NextResponse } from 'next/server'
import combos from '@/mock/combos.json'

export async function GET() {
  await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: combos })
}