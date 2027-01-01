'use client'
import Link from 'next/link'
import { useApp } from '@/lib/context'

export default function NotFoundPage() {
  const { currentBranch } = useApp()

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
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/#coffee"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            <span className="hidden sm:inline">بازگشت به منوی کافه</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <span className="text-[14px] md:text-[15px] font-extrabold text-cafe-ink flex items-center gap-2">
            <span className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] md:text-[13px]">
              ☕
            </span>
            <span>صفحه پیدا نشد</span>
          </span>

          <span className="hidden md:inline-block px-3 py-1.5 border border-cafe-line-strong bg-cafe-card text-cafe-rose text-[11px] font-bold rounded-full tabular-nums shrink-0">
            ۴۰۴
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 flex items-center justify-center py-6 md:py-9 px-4 md:px-6">
        <section className="w-full max-w-lg p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong flex flex-col items-center text-center gap-3 md:gap-4 shadow-[0_0_32px_rgba(140,63,69,0.06)]">
          <div className="w-16 h-16 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose">
            <span className="material-symbols-outlined text-[32px]">search_off</span>
          </div>
          <h1 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
            صفحه پیدا نشد
          </h1>
          <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.8]">
            آدرسی که وارد کرده‌اید وجود ندارد یا ممکن است جابه‌جا شده باشد.
            می‌توانید به منوی کافه برگردید یا در منو جست‌وجو کنید.
          </p>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto mt-1">
            <Link
              href="/#coffee"
              className="px-5 md:px-6 py-2.5 md:py-3 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-semibold hover:bg-cafe-rose-dark transition text-center shadow-[0_8px_22px_rgba(140,63,69,0.24)]"
            >
              بازگشت به منو
            </Link>
            <Link
              href="/search"
              className="px-5 md:px-6 py-2.5 md:py-3 rounded-[12px] bg-cafe-bg border border-cafe-line-strong text-cafe-rose text-[12px] md:text-[13px] font-semibold hover:border-cafe-rose hover:bg-cafe-rose-soft transition text-center"
            >
              جست‌وجو در منو
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}
