'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import { getPaymentResult, type PaymentResult } from '@/lib/api/payment-result'

type Status = 'success' | 'failed' | 'pending'

const TABS: { key: Status; label: string }[] = [
  { key: 'success', label: 'تراکنش موفق' },
  { key: 'failed', label: 'تراکنش ناموفق' },
  { key: 'pending', label: 'در حال استعلام' },
]

const STATUS_STYLES: Record<
  Status,
  { badge: string; border: string }
> = {
  success: {
    badge: 'border-cafe-sage bg-cafe-sage/12 text-cafe-sage',
    border: 'border-cafe-line-strong',
  },
  failed: {
    badge: 'border-cafe-rose bg-cafe-rose-soft text-cafe-rose',
    border: 'border-cafe-rose/40',
  },
  pending: {
    badge: 'border-cafe-line-strong bg-cafe-bg text-cafe-muted',
    border: 'border-cafe-line-strong',
  },
}

export default function PaymentResultPage() {
  const searchParams = useSearchParams()
  const { showToast, clearCart } = useApp()

  const urlStatus = searchParams.get('status') as Status | null
  const initialStatus: Status =
    urlStatus && ['success', 'failed', 'pending'].includes(urlStatus)
      ? urlStatus
      : 'success'

  const [status, setStatus] = useState<Status>(initialStatus)
  const [result, setResult] = useState<PaymentResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPaymentResult()
      .then(setResult)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  // Clear cart ONLY when URL explicitly says status=success (i.e. came from payment)
  useEffect(() => {
    if (urlStatus === 'success') {
      clearCart(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const copyCode = () => {
    if (result?.orderId && navigator.clipboard) {
      navigator.clipboard.writeText(`#${result.orderId}`)
    }
    showToast('کد پیگیری کپی شد')
  }

  if (loading || !result) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">
          در حال بارگذاری...
        </div>
      </div>
    )
  }

  const styles = STATUS_STYLES[status]

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background gradient */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 36% at 50% 0%, rgba(140, 63, 69, 0.06), transparent 65%)',
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1040px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/"
            className="flex items-center gap-1.5 md:gap-2 font-extrabold text-[13px] md:text-[15px] text-cafe-ink"
          >
            <span className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] md:text-[13px]">
              ☕
            </span>
            <span className="hidden sm:inline">کافه آورا • میز {result.table}</span>
            <span className="sm:hidden">آورا</span>
          </Link>

          <div className="inline-flex gap-1 p-1 border border-cafe-line bg-cafe-card rounded-full">
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setStatus(t.key)}
                className={`px-2 md:px-3.5 py-1.5 md:py-2 border-0 rounded-full text-[10px] md:text-[11px] font-semibold cursor-pointer transition whitespace-nowrap ${
                  status === t.key
                    ? 'bg-cafe-rose text-cafe-card'
                    : 'bg-transparent text-cafe-muted hover:text-cafe-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-8 md:py-11">
        <section
          className={`w-[min(920px,91%)] mx-auto rounded-[24px] border bg-cafe-card p-5 md:p-9 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6 md:gap-8 items-center shadow-[0_8px_28px_rgba(140,63,69,0.18)] ${styles.border}`}
        >
          {/* Left (content) */}
          <div>
            <div
              className={`w-14 h-14 rounded-full border grid place-items-center text-[24px] ${styles.badge}`}
            >
              {status === 'success' && '✓'}
              {status === 'failed' && '✕'}
              {status === 'pending' && '⏳'}
            </div>

            {status === 'success' && (
              <>
                <h1 className="text-[24px] md:text-[32px] font-extrabold mt-3.5 mb-2 text-cafe-ink leading-[1.2]">
                  پرداخت با موفقیت انجام شد
                </h1>
                <p className="text-[13px] text-cafe-muted leading-[1.85]">
                  سفارش شما به باریستا ارسال شد و تا حدود{' '}
                  {toFa(result.estimatedTime)} دقیقه دیگر روی میز {result.table}{' '}
                  سرو می‌شود.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-5 md:mt-6">
                  <Link
                    href={`/orders/${result.orderId}`}
                    className="flex-1 h-12 bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] flex items-center justify-center min-h-[48px]"
                  >
                    پیگیری زنده سفارش
                  </Link>
                  <Link
                    href="/"
                    className="flex-1 h-12 bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] md:text-[13px] font-bold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition flex items-center justify-center min-h-[48px]"
                  >
                    بازگشت به منو
                  </Link>
                </div>
              </>
            )}

            {status === 'failed' && (
              <>
                <h1 className="text-[24px] md:text-[32px] font-extrabold mt-3.5 mb-2 text-cafe-ink leading-[1.2]">
                  پرداخت انجام نشد
                </h1>
                <p className="text-[13px] text-cafe-muted leading-[1.85]">
                  تراکنش توسط بانک صادرکننده لغو شد یا با خطای موقت شبکه همراه بود.
                  در صورت کسر مبلغ، بازگشت خودکار وجه حداکثر تا ۷۲ ساعت انجام
                  می‌شود.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-5 md:mt-6">
                  <Link
                    href="/checkout"
                    className="flex-1 h-12 bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] flex items-center justify-center min-h-[48px]"
                  >
                    تلاش مجدد برای پرداخت
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `درخواست کارت‌خوان سیار برای میز ${result.table} ثبت شد`
                      )
                    }
                    className="flex-1 h-12 bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] md:text-[13px] font-bold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition flex items-center justify-center min-h-[48px]"
                  >
                    کارت‌خوان روی میز
                  </button>
                </div>
              </>
            )}

            {status === 'pending' && (
              <>
                <h1 className="text-[24px] md:text-[32px] font-extrabold mt-3.5 mb-2 text-cafe-ink leading-[1.2]">
                  در حال استعلام تراکنش
                </h1>
                <p className="text-[13px] text-cafe-muted leading-[1.85]">
                  پاسخ نهایی از شبکه شاپرک هنوز دریافت نشده است. لطفاً چند لحظه صبر
                  کنید یا وضعیت تراکنش را دوباره استعلام بگیرید.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-5 md:mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('success')
                      showToast('تراکنش تأیید شد!')
                    }}
                    className="flex-1 h-12 bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] flex items-center justify-center min-h-[48px]"
                  >
                    استعلام مجدد وضعیت
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(`صندوق‌دار برای بررسی میز ${result.table} مطلع شد`)
                    }
                    className="flex-1 h-12 bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] md:text-[13px] font-bold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition flex items-center justify-center min-h-[48px]"
                  >
                    بررسی از صندوق
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right (receipt) */}
          <div className="border border-cafe-line bg-cafe-bg p-4 md:p-5 rounded-[16px] flex flex-col gap-3">
            {status === 'success' && (
              <>
                <div className="flex justify-between items-center pb-2.5 border-b border-cafe-line-soft gap-2">
                  <strong className="text-[13px] md:text-[14px] text-cafe-ink">
                    رسید دیجیتال تراکنش
                  </strong>
                  <button
                    type="button"
                    onClick={copyCode}
                    dir="ltr"
                    className="bg-transparent border-0 text-cafe-rose text-[12px] md:text-[13px] font-bold cursor-pointer tabular-nums hover:underline shrink-0"
                  >
                    #{result.orderId} ❐
                  </button>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>شماره مرجع شاپرک</span>
                  <b dir="ltr" className="text-cafe-ink tabular-nums">
                    {result.referenceNumber}
                  </b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>مبلغ پرداخت‌شده</span>
                  <b className="text-cafe-ink tabular-nums">
                    {toFa(result.amount)} تومان
                  </b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>درگاه پرداخت</span>
                  <b className="text-cafe-ink">{result.gateway}</b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>زمان ثبت</span>
                  <b className="text-cafe-ink tabular-nums">{result.time}</b>
                </div>
                <div className="flex justify-between text-[12px] pt-2.5 border-t border-cafe-line-soft text-cafe-rose font-semibold">
                  <span>امتیاز باشگاه مشتریان</span>
                  <span className="tabular-nums">
                    +{toFa(result.bonusPoints)} امتیاز افزوده شد
                  </span>
                </div>
              </>
            )}

            {status === 'failed' && (
              <>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>شماره سفارش</span>
                  <b dir="ltr" className="text-cafe-ink tabular-nums">
                    #{result.orderId}
                  </b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>مبلغ سفارش</span>
                  <b className="text-cafe-ink tabular-nums">
                    {toFa(result.amount)} تومان
                  </b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted gap-2">
                  <span>وضعیت تراکنش</span>
                  <b className="text-cafe-rose text-left">
                    {result.failureReason}
                  </b>
                </div>
              </>
            )}

            {status === 'pending' && (
              <>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>شماره سفارش</span>
                  <b dir="ltr" className="text-cafe-rose tabular-nums">
                    #{result.orderId}
                  </b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>مبلغ</span>
                  <b className="text-cafe-ink tabular-nums">
                    {toFa(result.amount)} تومان
                  </b>
                </div>
                <div className="flex justify-between text-[12px] text-cafe-muted">
                  <span>وضعیت</span>
                  <b className="text-cafe-espresso2">در انتظار تأیید شاپرک</b>
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه فرشته
      </footer>
    </div>
  )
}