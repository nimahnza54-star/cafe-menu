import { NextResponse } from 'next/server'
import origins from '@/mock/origins.json'

export async function GET() {
  await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: origins })
}