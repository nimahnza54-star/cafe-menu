import { NextResponse } from 'next/server'
import products from '@/mock/products.json'

export async function GET() {
  await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: products })
}