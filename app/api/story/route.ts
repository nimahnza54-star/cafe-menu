import { NextResponse } from 'next/server'
import data from '@/mock/story.json'

export async function GET() {
  await new Promise((r) => setTimeout(r, 200))
  return NextResponse.json({ data })
}