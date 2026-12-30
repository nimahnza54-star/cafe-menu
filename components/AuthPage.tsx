'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'

type Step = 'phone' | 'otp' | 'success' | 'already-logged-in'

const OTP_DURATION = 120

export default function AuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawRedirect = searchParams.get('redirect') || '/cart'
  const redirect =
    rawRedirect.startsWith('/') && !rawRedirect.startsWith('//')
      ? rawRedirect
      : '/cart'

  const { isLoggedIn, userPhone, login, logout, showToast } = useApp()

  const [step, setStep] = useState<Step>(
    isLoggedIn ? 'already-logged-in' : 'phone'
  )
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState(false)
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  const [countdown, setCountdown] = useState(OTP_DURATION)
  const [sending, setSending] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const otpRefs = useRef<(HTMLInputElement | null)[]>([])

  // Countdown
  useEffect(() => {
    if (step !== 'otp') return
    const timer = setInterval(() => {
      setCountdown((c) => (c > 0 ? c - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [step])

  // Focus first OTP
  useEffect(() => {
    if (step === 'otp') {
      const t = setTimeout(() => otpRefs.current[0]?.focus(), 100)
      return () => clearTimeout(t)
    }
  }, [step])

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sending) return
    const val = phone.trim()
    if (!/^09\d{9}$/.test(val)) {
      setPhoneError(true)
      return
    }
    setPhoneError(false)
    setSending(true)
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: val }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => null)
        throw new Error(err?.error || 'خطا در ارسال کد')
      }
      setStep('otp')
      setCountdown(OTP_DURATION)
      setOtp(['', '', '', '', '', ''])
      showToast('کد تأیید ۶ رقمی به موبایل شما ارسال شد')
    } catch (err: any) {
      showToast(err?.message || 'خطا در ارسال کد')
    } finally {
      setSending(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (verifying) return
    const code = otp.join('')
    if (code.length !== 6) {
      showToast('کد ۶ رقمی را کامل وارد کنید')
      return
    }
    setVerifying(true)
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim(), code }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data?.data?.verified) {
        login(phone.trim())
        setStep('success')
        showToast('ورود موفق! در حال انتقال...')
        // 2200ms → بعد از Toast
        setTimeout(() => router.push(redirect), 2200)
      } else {
        showToast(data?.error || 'کد تأیید نامعتبر است')
      }
    } catch {
      showToast('خطا در تأیید کد')
    } finally {
      setVerifying(false)
    }
  }

  const handleOtpChange = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return
    const newOtp = [...otp]
    newOtp[idx] = val
    setOtp(newOtp)
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus()
  }

  const handleOtpKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus()
    }
  }

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6)
    if (!pasted) return
    const newOtp = pasted
      .split('')
      .concat(Array(6 - pasted.length).fill(''))
      .slice(0, 6)
    setOtp(newOtp)
    // همیشه از input 0 شروع کن
    otpRefs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const backToPhone = () => {
    setStep('phone')
    setOtp(['', '', '', '', '', ''])
    setCountdown(OTP_DURATION)
  }

  const handleResend = async () => {
    if (countdown > 0 || sending) return
    setSending(true)
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phone.trim() }),
      })
      if (!res.ok) throw new Error()
      setCountdown(OTP_DURATION)
      setOtp(['', '', '', '', '', ''])
      showToast('کد جدید پیامک شد')
      otpRefs.current[0]?.focus()
    } catch {
      showToast('خطا در ارسال کد')
    } finally {
      setSending(false)
    }
  }

  const handleChangeAccount = () => {
    logout()
    setStep('phone')
    setPhone('')
    setOtp(['', '', '', '', '', ''])
    setCountdown(OTP_DURATION)
    showToast('حساب خارج شد. می‌توانید با شماره جدید وارد شوید')
  }

  const handleLogout = () => {
    logout()
    showToast('از حساب خارج شدید')
    router.push('/')
  }

  const maskedPhone = phone
    ? phone.slice(0, 4) + '***' + phone.slice(7)
    : ''

  const formatCountdown = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    const secStr = sec < 10 ? `۰${toFa(sec)}` : toFa(sec)
    return `${toFa(m)}:${secStr}`
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 36% at 50% 0%, rgba(140, 63, 69, 0.06), transparent 65%)',
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1160px] mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
            <span className="hidden sm:inline">بازگشت به کافه آورا</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 font-extrabold text-[14px] md:text-[15px] text-cafe-ink"
          >
            <span className="w-7 h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[13px]">
              ☕
            </span>
            <span className="hidden md:inline">رُستری آورا</span>
            <span className="md:hidden">آورا</span>
          </Link>

          <span className="hidden md:inline-block px-3 py-1.5 border border-cafe-line bg-cafe-card text-cafe-muted text-[11px] rounded-full shrink-0">
            شعبه فرشته • میز ۰۴
          </span>
          <span className="md:hidden w-7" aria-hidden="true" />
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-8 md:py-12">
        <div className="w-[min(1040px,91%)] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-9 items-stretch">
          {/* Visual */}
          <section className="hero-anim-2 relative hidden lg:flex flex-col justify-end rounded-[24px] overflow-hidden border border-cafe-line-strong shadow-[0_8px_32px_rgba(140,63,69,0.18)] min-h-[460px] bg-cafe-espresso">
            <div className="absolute inset-0">
              <img
                src="/images/cafe-snow.jpg"
                alt="فضای زمستانی کافه آورا"
                className="absolute inset-0 w-full h-full object-cover brightness-[.55] saturate-[.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-espresso via-cafe-espresso/75 to-transparent" />
            </div>
            <div className="relative z-[2] p-6 md:p-8">
              <span className="inline-block px-3 py-1 border border-cafe-rose bg-cafe-espresso/90 text-cafe-card text-[10px] font-bold rounded-full mb-3">
                باشگاه زمستانی کافه آورا
              </span>
              <h2 className="text-[22px] md:text-[26px] font-extrabold leading-[1.3] text-cafe-card mb-2">
                امتیاز بگیرید، نوشیدنی هدیه بنوشید
              </h2>
              <p className="text-[12px] md:text-[13px] text-cafe-bg/90 leading-[1.85]">
                با ورود سریع پیامکی، وضعیت آماده شدن سفارش را لحظه‌ای ببینید و در هر
                خرید ۵٪ امتیاز نقدی برای سفارش بعدی دریافت کنید.
              </p>
            </div>
          </section>

          {/* Form card */}
          <section className="hero-anim relative rounded-[24px] border border-cafe-line-strong bg-cafe-card p-6 md:p-9 flex flex-col justify-center gap-5 md:gap-6 shadow-[0_6px_28px_rgba(45,33,28,0.06)]">
            {/* Already logged in */}
            {step === 'already-logged-in' && (
              <>
                <div>
                  <h1 className="text-[24px] md:text-[32px] font-extrabold text-cafe-ink mb-2 leading-[1.2]">
                    شما <em className="not-italic text-cafe-rose">وارد شده‌اید</em>
                  </h1>
                  <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.8]">
                    با شماره زیر وارد حساب کافه آورا هستید.
                  </p>
                </div>

                <div className="flex items-center justify-between p-3.5 border border-cafe-rose bg-cafe-rose-soft rounded-[16px]">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[24px] text-cafe-rose">
                      account_circle
                    </span>
                    <div className="flex flex-col">
                      <span
                        dir="ltr"
                        className="text-[15px] font-bold text-cafe-rose tabular-nums"
                      >
                        {userPhone || maskedPhone}
                      </span>
                      <span className="text-[10px] text-cafe-muted">
                        عضو باشگاه مشتریان
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-[20px] text-cafe-rose">
                    verified
                  </span>
                </div>

                <Link
                  href={redirect}
                  className="w-full h-12 bg-cafe-rose text-cafe-card text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition flex items-center justify-center gap-2 min-h-[48px] shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
                >
                  ادامه به {redirect === '/cart' ? 'سبد خرید' : 'صفحه قبل'}
                  <span className="material-symbols-outlined text-[16px]">
                    arrow_back
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={handleChangeAccount}
                  className="w-full h-12 bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] font-semibold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition flex items-center justify-center gap-2 min-h-[48px]"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    swap_horiz
                  </span>
                  تغییر حساب کاربری
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full h-11 bg-cafe-bg border border-cafe-line text-cafe-muted text-[11px] font-semibold rounded-[12px] hover:border-cafe-rose hover:text-cafe-rose transition flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    logout
                  </span>
                  خروج کامل از حساب
                </button>
              </>
            )}

            {/* Phone step */}
            {step === 'phone' && (
              <>
                <div>
                  <h1 className="text-[24px] md:text-[32px] font-extrabold text-cafe-ink mb-2 leading-[1.2]">
                    ورود با <em className="not-italic text-cafe-rose">شماره موبایل</em>
                  </h1>
                  <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.8]">
                    کد تأیید یک‌بارمصرف در چند ثانیه برایتان ارسال می‌شود.
                  </p>
                </div>

                <form onSubmit={handleSendOtp} className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone-input"
                      className="text-[12px] font-semibold text-cafe-espresso2"
                    >
                      شماره موبایل
                    </label>
                    <div className="flex items-center gap-2.5 px-3.5 h-12 bg-cafe-bg border border-cafe-line rounded-[12px] focus-within:border-cafe-rose focus-within:ring-[3px] focus-within:ring-cafe-rose/12 transition">
                      <span className="material-symbols-outlined text-[18px] text-cafe-rose">
                        call
                      </span>
                      <input
                        id="phone-input"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value)
                          if (phoneError) setPhoneError(false)
                        }}
                        placeholder="09123456789"
                        className="w-full bg-transparent border-0 text-cafe-ink text-[14px] outline-none tracking-[1px] tabular-nums placeholder:text-cafe-muted"
                      />
                    </div>
                    {phoneError && (
                      <span className="text-[11px] text-cafe-rose">
                        لطفاً شماره موبایل معتبر ۱۱ رقمی وارد کنید.
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full h-12 bg-cafe-rose text-cafe-card text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_8px_22px_rgba(140,63,69,0.24)] min-h-[48px]"
                  >
                    {sending ? 'در حال ارسال...' : 'ارسال کد تأیید ۶ رقمی'}
                  </button>

                  <Link
                    href={redirect}
                    className="w-full h-12 bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] font-semibold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition flex items-center justify-center min-h-[48px]"
                  >
                    ادامه سفارش به‌عنوان مهمان
                  </Link>
                </form>
              </>
            )}

            {/* OTP step */}
            {step === 'otp' && (
              <>
                <div>
                  <h1 className="text-[24px] md:text-[32px] font-extrabold text-cafe-ink mb-2 leading-[1.2]">
                    کد <em className="not-italic text-cafe-rose">تأیید</em> را وارد کنید
                  </h1>
                  <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.8]">
                    کد ۶ رقمی به شماره شما پیامک شد.
                  </p>
                </div>

                <form onSubmit={handleVerifyOtp} className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between p-3 border border-cafe-line bg-cafe-bg rounded-[12px] text-[12px]">
                    <span dir="ltr" className="text-cafe-rose font-bold tabular-nums">
                      {maskedPhone}
                    </span>
                    <button
                      type="button"
                      onClick={backToPhone}
                      className="bg-transparent border-0 text-cafe-rose text-[11px] font-bold cursor-pointer hover:underline"
                    >
                      تغییر شماره
                    </button>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[12px] font-semibold text-cafe-espresso2">
                      کد ۶ رقمی ارسال‌شده
                    </label>
                    <div dir="ltr" className="grid grid-cols-6 gap-1.5 md:gap-2">
                      {otp.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpRefs.current[idx] = el
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          onPaste={handleOtpPaste}
                          className="h-12 md:h-14 text-center bg-cafe-bg border border-cafe-line-strong rounded-[12px] text-cafe-ink text-[20px] md:text-[22px] font-bold outline-none focus:border-cafe-rose focus:ring-[3px] focus:ring-cafe-rose/12 transition tabular-nums"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-cafe-muted">
                      برای تست: کد را{' '}
                      <b className="text-cafe-rose">۱۲۳۴۵۶</b> وارد کنید
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-cafe-muted">
                    <span className="tabular-nums">
                      {countdown > 0
                        ? `ارسال مجدد تا ${formatCountdown(countdown)}`
                        : 'کد منقضی شده'}
                    </span>
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={countdown > 0 || sending}
                      className="bg-transparent border-0 text-cafe-rose text-[11px] font-bold cursor-pointer hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ارسال مجدد کد
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={verifying}
                    className="w-full h-12 bg-cafe-rose text-cafe-card text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_8px_22px_rgba(140,63,69,0.24)] min-h-[48px]"
                  >
                    {verifying ? 'در حال تأیید...' : 'تأیید و ورود'}
                  </button>
                </form>
              </>
            )}

            {/* Success */}
            {step === 'success' && (
              <>
                <div>
                  <h1 className="text-[24px] md:text-[32px] font-extrabold text-cafe-ink mb-2 leading-[1.2]">
                    <em className="not-italic text-cafe-rose">ورود</em> موفق
                  </h1>
                  <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.8]">
                    در حال انتقال به صفحه بعدی...
                  </p>
                </div>

                <div className="flex flex-col gap-3.5 p-4 border border-cafe-rose bg-cafe-rose-soft rounded-[16px]">
                  <div className="flex items-start gap-2.5">
                    <span className="material-symbols-outlined text-[24px] text-cafe-rose shrink-0">
                      check_circle
                    </span>
                    <div className="flex flex-col gap-1">
                      <b className="text-cafe-rose text-[14px] md:text-[15px]">
                        خوش آمدید!
                      </b>
                      <span className="text-cafe-muted text-[12px] leading-[1.7]">
                        ۱۲۰ امتیاز باشگاه مشتریان کافه آورا آماده استفاده است.
                      </span>
                    </div>
                  </div>
                  <Link
                    href={redirect}
                    className="w-full h-11 bg-cafe-rose text-cafe-card text-[12px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    ادامه به صفحه بعدی
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_back
                    </span>
                  </Link>
                </div>
              </>
            )}

            <p className="text-[11px] text-cafe-muted text-center leading-[1.8]">
              شماره شما محرمانه می‌ماند و فقط برای پیگیری سفارش و امتیاز باشگاه
              استفاده می‌شود.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه فرشته
      </footer>
    </div>
  )
}