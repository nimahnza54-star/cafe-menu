'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { getClosed, type ClosedData } from '@/lib/api/closed'
import { setPreviewMode } from '@/components/OpenHoursGuard'

export default function ClosedPage() {
  const router = useRouter()
  const { currentBranch, branches, showToast } = useApp()
  const [data, setData] = useState<ClosedData | null>(null)
  const [loading, setLoading] = useState(true)
  const [reminderOn, setReminderOn] = useState(false)

  useEffect(() => {
    getClosed()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  const currentBranchObj = branches.find((b) => b.name === currentBranch)
  const branchAddress =
    currentBranchObj?.address || 'تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸'

  const handleToggleReminder = () => {
    setReminderOn((v) => {
      const next = !v
      showToast(
        next
          ? `فردا ساعت ۰۸:۰۰ به شما اطلاع می‌دهیم`
          : 'یادآور بازگشایی لغو شد'
      )
      return next
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at top right, rgba(140,63,69,0.06), transparent 50%), radial-gradient(ellipse at bottom left, rgba(86,57,45,0.05), transparent 50%)',
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setPreviewMode()
              router.push('/#coffee')
            }}
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            <span className="hidden sm:inline">مشاهده منو (فقط نمایش)</span>
            <span className="sm:hidden">منو</span>
          </button>

          <h1 className="text-[13px] md:text-[16px] font-bold text-cafe-ink text-center flex-1 min-w-0 truncate">
            وضعیت سرویس‌دهی کافه آورا
          </h1>

          <span className="hidden md:inline-block px-3 py-1.5 rounded-full bg-cafe-rose-soft border border-cafe-rose-border text-cafe-rose text-[11px] font-semibold shrink-0">
            خارج از ساعات کاری
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 flex items-center justify-center py-6 md:py-9 px-4 md:px-6">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-stretch">
          {/* Right card (7 col): Closed notice + CTA */}
          <section className="lg:col-span-7 p-5 md:p-6 lg:p-8 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong shadow-[0_0_32px_rgba(140,63,69,0.06)] flex flex-col justify-between gap-5 md:gap-7">
            <div className="flex items-start gap-3 md:gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-full bg-cafe-bg2 border border-cafe-line-strong shadow-[0_0_24px_rgba(140,63,69,0.14)] flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[28px] md:text-[32px] text-cafe-espresso2"
                  aria-hidden="true"
                >
                  nights_stay
                </span>
              </div>
              <div className="flex flex-col gap-1.5 min-w-0">
                <h2 className="text-[22px] md:text-[30px] font-bold text-cafe-ink leading-[1.2]">
                  در حال حاضر کافه آورا بسته است
                </h2>
                <p className="text-[14px] md:text-[16px] leading-[1.85] text-cafe-muted">
                  ساعت سرویس‌دهی شعبه {currentBranch} به پایان رسیده است. می‌توانید
                  منو را مرور کنید یا برای بازگشایی صبح فردا یادآور تنظیم کنید.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pt-1">
              <button
                type="button"
                onClick={handleToggleReminder}
                aria-pressed={reminderOn}
                className={`min-h-[48px] px-4 md:px-6 py-2.5 rounded-[12px] text-[11px] md:text-[12px] font-semibold flex items-center justify-center gap-1.5 transition ${
                  reminderOn
                    ? 'bg-cafe-rose text-cafe-card border border-cafe-rose shadow-[0_8px_22px_rgba(140,63,69,0.24)]'
                    : 'bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose shadow-[0_0_20px_rgba(140,63,69,0.18)] hover:bg-cafe-rose-dark'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {reminderOn ? 'check_circle' : 'notifications_active'}
                </span>
                <span>
                  {reminderOn
                    ? 'یادآور ساعت ۰۸:۰۰ تنظیم شد'
                    : 'یادآوری هنگام باز شدن کافه'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPreviewMode()
                  router.push('/#coffee')
                }}
                className="min-h-[48px] px-4 md:px-6 py-2.5 rounded-[12px] bg-cafe-bg border border-cafe-line text-cafe-rose text-[11px] md:text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  menu_book
                </span>
                <span>مشاهده منو (فقط نمایش)</span>
              </button>
            </div>
          </section>

          {/* Left card (5 col): Next opening + hours */}
          <section className="lg:col-span-5 p-5 md:p-6 lg:p-8 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line flex flex-col justify-between gap-5 md:gap-7">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose">
                شروع سرویس‌دهی بعدی
              </span>
              <span className="text-[22px] md:text-[30px] font-bold text-cafe-ink tabular-nums leading-[1.2]">
                {data.nextOpening}
              </span>
              <span className="text-[13px] md:text-[14px] text-cafe-muted">
                شعبه {currentBranch} • {branchAddress}
              </span>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-cafe-line-soft text-[14px] md:text-[16px]">
              {data.hours.map((h, i) => (
                <div key={i} className="flex items-center justify-between gap-2">
                  <span className="text-cafe-muted">{h.days}</span>
                  <span
                    className={`tabular-nums font-semibold ${
                      h.highlight ? 'text-cafe-rose' : 'text-cafe-ink'
                    }`}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}