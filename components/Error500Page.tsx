'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { getError500, type Error500Data } from '@/lib/api/error-500'

const FALLBACK_DATA: Error500Data = {
  code: 'ERR-500-AURA-092',
  httpCode: '500',
  noticeTitle: 'اختلال موقت در ارتباط با سرور',
  noticeText:
    'سفارش‌های فعال و سبد خرید شما محفوظ مانده‌اند. تیم فنی در حال رفع مشکل است؛ لطفاً چند لحظه بعد دوباره تلاش کنید.',
}

interface Error500PageProps {
  onReset?: () => void
}

export default function Error500Page({ onReset }: Error500PageProps) {
  const { showToast, currentTable } = useApp()
  const [data, setData] = useState<Error500Data | null>(null)
  const [loading, setLoading] = useState(true)
  const [retrying, setRetrying] = useState(false)

  useEffect(() => {
    getError500()
      .then(setData)
      .catch(() => setData(FALLBACK_DATA))
      .finally(() => setLoading(false))
  }, [])

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  const handleRetry = () => {
    // اگر در error boundary هستیم، reset رو صدا بزن
    if (onReset) {
      onReset()
      return
    }
    // صفحه عادی: شبیه‌سازی تلاش مجدد
    setRetrying(true)
    showToast('در حال برقراری مجدد ارتباط با سرور...')
    setTimeout(() => {
      setRetrying(false)
      showToast('ارتباط هنوز برقرار نشده — دوباره تلاش کنید')
    }, 1200)
  }

  const handleCallWaiter = () => {
    showToast(`سالن‌دار برای میز ${currentTable} فراخوانده شد`)
  }

  const handleCopyCode = () => {
    try {
      navigator.clipboard.writeText(data.code)
    } catch {
      // ignore
    }
    showToast('کد خطا کپی شد')
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at top right, rgba(140,63,69,0.06), transparent 50%), radial-gradient(ellipse at bottom left, rgba(86,57,45,0.05), transparent 50%)',
        }}
      />

      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/#coffee"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            <span className="hidden sm:inline">بازگشت به منوی کافه</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <h1 className="text-[13px] md:text-[16px] font-bold text-cafe-ink text-center flex-1 min-w-0 truncate">
            اختلال موقت سیستم کافه آورا
          </h1>

          <span className="inline-block px-3 py-1.5 rounded-full bg-cafe-rose-soft border border-cafe-rose-border text-cafe-rose text-[12px] md:text-[13px] font-mono font-medium shrink-0">
            {data.httpCode}
          </span>
        </div>
      </header>

      <main className="relative z-[1] flex-1 flex items-center justify-center py-6 md:py-9 px-4 md:px-6">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-stretch">
          <section className="lg:col-span-7 p-5 md:p-6 lg:p-8 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong shadow-[0_0_32px_rgba(140,63,69,0.06)] flex flex-col justify-between gap-5 md:gap-7">
            <div className="flex items-start gap-3 md:gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-full bg-cafe-bg2 border border-cafe-rose/55 shadow-[0_0_24px_rgba(186,26,26,0.12)] flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[28px] md:text-[32px] text-cafe-rose"
                  aria-hidden="true"
                >
                  cloud_off
                </span>
              </div>
              <div className="flex flex-col gap-1.5 min-w-0">
                <h2 className="text-[22px] md:text-[30px] font-bold text-cafe-ink leading-[1.2]">
                  {data.noticeTitle}
                </h2>
                <p className="text-[14px] md:text-[16px] leading-[1.85] text-cafe-muted">
                  {data.noticeText}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                disabled={retrying}
                className="min-h-[48px] px-4 md:px-6 py-2.5 rounded-[12px] bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose text-[11px] md:text-[12px] font-bold flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(140,63,69,0.18)] hover:bg-cafe-rose-dark transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${retrying ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                >
                  refresh
                </span>
                <span>{retrying ? 'در حال تلاش...' : 'تلاش مجدد'}</span>
              </button>

              <button
                type="button"
                onClick={handleCallWaiter}
                className="min-h-[48px] px-4 md:px-6 py-2.5 rounded-[12px] bg-cafe-bg border border-cafe-line text-cafe-rose text-[11px] md:text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:border-cafe-rose hover:bg-cafe-rose-soft transition tabular-nums"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  support_agent
                </span>
                <span>فراخوانی سالن‌دار میز {currentTable}</span>
              </button>
            </div>
          </section>

          <section className="lg:col-span-5 p-5 md:p-6 lg:p-8 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line flex flex-col justify-between gap-5 md:gap-7">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose">
                گزارش وضعیت
              </span>
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                کد پیگیری خطا
              </h2>
              <p className="text-[12px] md:text-[14px] text-cafe-muted leading-[1.85]">
                در صورت ادامه اختلال، این کد را به پذیرش یا پشتیبانی کافه آورا
                اعلام کنید.
              </p>
            </div>

            <div className="p-3 md:p-4 rounded-[16px] bg-cafe-bg/85 flex items-center justify-between gap-2">
              <span
                dir="ltr"
                className="font-mono text-[12px] md:text-[13px] font-medium text-cafe-rose"
              >
                {data.code}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-2 md:px-3 py-1.5 rounded-[12px] bg-cafe-bg2 border border-cafe-line text-cafe-rose text-[11px] md:text-[12px] font-semibold hover:border-cafe-rose hover:bg-cafe-rose-soft transition shrink-0"
              >
                کپی کد
              </button>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب
      </footer>
    </div>
  )
}