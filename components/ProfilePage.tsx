'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { getProfile, type ProfileData } from '@/lib/api/profile'

export default function ProfilePage() {
  const router = useRouter()
  const { isLoggedIn, userPhone, mounted, showToast, logout, currentBranch } = useApp()

  const [data, setData] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [milk, setMilk] = useState('')
  const [sugar, setSugar] = useState('')
  const [orderStatusNotif, setOrderStatusNotif] = useState(true)
  const [weeklyOffersNotif, setWeeklyOffersNotif] = useState(true)

  // Login required
  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push('/auth?redirect=/profile')
    }
  }, [mounted, isLoggedIn, router])

  // Fetch profile
  useEffect(() => {
    if (!mounted || !isLoggedIn) return
    getProfile()
      .then((d) => {
        setData(d)
        setName(d.name)
        setEmail(d.email)
        setMilk(d.preferences.milk)
        setSugar(d.preferences.sugar)
        setOrderStatusNotif(d.notifications.orderStatus)
        setWeeklyOffersNotif(d.notifications.weeklyOffers)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [mounted, isLoggedIn])

  if (!mounted || !isLoggedIn || loading || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  const phone = userPhone || data.phone

  const handleSaveProfile = () => {
    // TODO: اتصال به بک‌اند واقعی برای ذخیره
    showToast('تغییرات پروفایل ذخیره شد')
  }

  const handleLogout = () => {
    logout()
    showToast('از حساب خارج شدید')
    router.push('/')
  }

  const handleDeleteAccount = () => {
    showToast('درخواست حذف حساب ثبت شد')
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
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line-strong shadow-[0_4px_18px_rgba(45,33,28,0.06)]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-2 md:gap-4 flex-wrap">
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
            <span className="hidden sm:inline">پروفایل و حریم خصوصی</span>
            <span className="sm:hidden">پروفایل</span>
          </span>

          <span className="hidden md:inline-block px-3 py-1.5 border border-cafe-line-strong bg-cafe-card text-cafe-rose text-[11px] font-bold rounded-full tabular-nums shrink-0">
            سطح {data.tier}
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-5 md:gap-7 items-start">
          {/* Left column */}
          <div className="flex flex-col gap-4 md:gap-5">
            <section className="rounded-[24px] bg-cafe-card border border-cafe-line-strong p-5 md:p-6 flex flex-col gap-4 md:gap-5 shadow-[0_8px_22px_rgba(140,63,69,0.18)]">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-14 h-14 rounded-full bg-cafe-rose text-cafe-card text-[22px] font-extrabold grid place-items-center shrink-0">
                  {data.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <b className="block text-[15px] md:text-[16px] text-cafe-ink">
                    {data.name}
                  </b>
                  <span dir="ltr" className="block text-[12px] text-cafe-rose tabular-nums my-0.5">
                    {phone}
                  </span>
                  <small className="block text-[10px] text-cafe-muted">
                    عضو باشگاه مشتریان از {data.memberSince}
                  </small>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="d-name" className="text-[11px] font-semibold text-cafe-espresso2">
                  نام و نام خانوادگی
                </label>
                <input
                  id="d-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 px-3 rounded-[12px] bg-cafe-bg border border-cafe-line text-cafe-ink text-[12px] md:text-[13px] outline-none focus:border-cafe-rose focus:ring-[3px] focus:ring-cafe-rose/12 transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="d-email" className="text-[11px] font-semibold text-cafe-espresso2">
                  ایمیل دریافت فاکتور دیجیتال
                </label>
                <input
                  id="d-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 px-3 rounded-[12px] bg-cafe-bg border border-cafe-line text-cafe-ink text-[12px] md:text-[13px] outline-none focus:border-cafe-rose focus:ring-[3px] focus:ring-cafe-rose/12 transition"
                />
              </div>

              <button
                type="button"
                onClick={handleSaveProfile}
                className="w-full h-12 px-4 md:px-6 rounded-[12px] bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card text-[12px] md:text-[13px] font-bold shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition min-h-[48px]"
              >
                ذخیره تغییرات پروفایل
              </button>
            </section>

            <section className="rounded-[24px] bg-cafe-card border border-cafe-line p-4 md:p-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full h-12 px-4 md:px-6 rounded-[12px] bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] md:text-[13px] font-semibold hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-h-[48px]"
              >
                خروج از حساب کاربری
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="w-full h-12 px-4 md:px-6 rounded-[12px] bg-cafe-rose-soft border border-cafe-rose-border text-cafe-rose text-[12px] md:text-[13px] font-semibold hover:bg-cafe-rose hover:text-cafe-card transition min-h-[48px]"
              >
                حذف دائمی حساب کاربری
              </button>
            </section>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4 md:gap-5">
            <section className="rounded-[24px] bg-cafe-card border border-cafe-line p-4 md:p-6 flex flex-col gap-4 md:gap-5">
              <h2 className="text-[15px] md:text-[16px] font-bold text-cafe-ink">
                ترجیحات همیشگی سفارش
              </h2>

              <div className="flex flex-col gap-2">
                <small className="text-cafe-muted text-[11px]">
                  شیر پیش‌فرض نوشیدنی‌ها
                </small>
                <div className="flex gap-2 flex-wrap">
                  {data.milkOptions.map((opt) => {
                    const active = milk === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMilk(opt.id)}
                        className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition-colors ${
                          active
                            ? 'bg-cafe-rose text-cafe-card border border-cafe-rose shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                            : 'bg-cafe-bg border border-cafe-line text-cafe-muted hover:border-cafe-rose hover:text-cafe-rose'
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-cafe-line-soft">
                <small className="text-cafe-muted text-[11px]">
                  میزان شیرینی پیش‌فرض
                </small>
                <div className="flex gap-2 flex-wrap">
                  {data.sugarOptions.map((opt) => {
                    const active = sugar === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSugar(opt.id)}
                        className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition-colors ${
                          active
                            ? 'bg-cafe-rose text-cafe-card border border-cafe-rose shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                            : 'bg-cafe-bg border border-cafe-line text-cafe-muted hover:border-cafe-rose hover:text-cafe-rose'
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </section>

            <section className="rounded-[24px] bg-cafe-card border border-cafe-line p-4 md:p-6 flex flex-col gap-1">
              <h2 className="text-[15px] md:text-[16px] font-bold text-cafe-ink mb-2">
                اعلان‌ها و حریم خصوصی
              </h2>

              <div className="flex items-center justify-between gap-3 py-3 border-b border-cafe-line-soft">
                <div className="min-w-0">
                  <b className="block text-[13px] text-cafe-ink">
                    پیامک وضعیت آماده‌سازی سفارش
                  </b>
                  <small className="block text-[11px] text-cafe-muted mt-0.5">
                    اطلاع‌رسانی لحظه‌ای هنگام سرو روی میز
                  </small>
                </div>
                <ToggleBtn active={orderStatusNotif} onToggle={() => setOrderStatusNotif((v) => !v)} />
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <b className="block text-[13px] text-cafe-ink">
                    پیشنهادهای ویژه رُست هفتگی
                  </b>
                  <small className="block text-[11px] text-cafe-muted mt-0.5">
                    دریافت کد تخفیف و رویدادهای کاپینگ
                  </small>
                </div>
                <ToggleBtn active={weeklyOffersNotif} onToggle={() => setWeeklyOffersNotif((v) => !v)} />
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}

function ToggleBtn({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      className={`w-12 h-7 rounded-full border p-0.5 cursor-pointer flex items-center transition shrink-0 ${
        active
          ? 'bg-cafe-rose border-cafe-rose justify-start'
          : 'bg-cafe-bg border-cafe-line justify-end'
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full ${
          active ? 'bg-cafe-card' : 'bg-cafe-muted'
        }`}
      />
    </button>
  )
}