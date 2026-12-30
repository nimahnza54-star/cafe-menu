import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  await new Promise((r) => setTimeout(r, 300))

  try {
    const body = await req.json()
    const { phone } = body || {}

    if (!phone || typeof phone !== 'string' || !/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: 'شماره موبایل نامعتبر است' },
        { status: 400 }
      )
    }

    return NextResponse.json({ data: { sent: true, expiresIn: 120 } })
  } catch {
    return NextResponse.json(
      { error: 'اطلاعات ارسالی نامعتبر است' },
      { status: 400 }
    )
  }
}