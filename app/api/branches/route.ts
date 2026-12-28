import { NextResponse } from 'next/server'
import branches from '@/mock/branches.json'

export async function GET() {
  await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: branches })
}