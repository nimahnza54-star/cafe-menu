import { NextResponse } from 'next/server'
import options from '@/mock/product-options.json'


export async function GET(){
    await new Promise(r => setTimeout(r, 200))
  return NextResponse.json({ data: options })
}