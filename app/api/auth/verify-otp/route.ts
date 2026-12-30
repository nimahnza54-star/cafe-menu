import { NextResponse } from 'next/server'

const VALID_CODE = '123456' // کد تست

export async function POST(req: Request) {
  await new Promise((r) => setTimeout(r, 300))

  try {
    const body = await req.json()
    const { phone, code } = body || {}

    if (!phone || !code) {
      return NextResponse.json({ error: 'اطلاعات ناقص است' }, { status: 400 })
    }

    if (code !== VALID_CODE) {
      return NextResponse.json(
        { error: 'کد تأیید نامعتبر است' },
        { status: 400 }
      )
    }

    return NextResponse.json({ data: { verified: true, phone } })
  } catch {
    return NextResponse.json(
      { error: 'اطلاعات ارسالی نامعتبر است' },
      { status: 400 }
    )
  }
}