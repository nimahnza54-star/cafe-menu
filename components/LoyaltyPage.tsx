'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import { getLoyalty, type LoyaltyData, type LoyaltyReward } from '@/lib/api/loyalty'
import { readLS, writeLS } from '@/lib/storage'

export default function LoyaltyPage() {
  const router = useRouter()
  const { isLoggedIn, mounted, showToast, currentBranch } = useApp()

  const [data, setData] = useState<LoyaltyData | null>(null)
  const [points, setPoints] = useState(0)
  const [redeemed, setRedeemed] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(true)

  // Login required
  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push('/auth?redirect=/loyalty')
    }
  }, [mounted, isLoggedIn, router])

  // Load loyalty data
  useEffect(() => {
    if (!mounted || !isLoggedIn) return
    getLoyalty()
      .then((d) => {
        setData(d)
        // Restore locally-redeemed rewards (no POST endpoint yet).
        const saved = readLS<unknown>('aura_loyalty_state', null)
        if (saved && typeof saved === 'object') {
          const s = saved as Record<string, unknown>
          if (
            typeof s.points === 'number' &&
            Number.isFinite(s.points) &&
            s.points >= 0 &&
            Array.isArray(s.redeemed) &&
            s.redeemed.every((x) => typeof x === 'number')
          ) {
            setPoints(s.points)
            setRedeemed(new Set(s.redeemed as number[]))
            return
          }
        }
        setPoints(d.points)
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

  const progressPct = Math.min(
    100,
    Math.round((points / data.nextTierThreshold) * 100)
  )
  const cashValue = points * data.pointValue

  const handleRedeem = (reward: LoyaltyReward) => {
    if (points < reward.cost) {
      showToast('امتیاز کافی برای این جایزه ندارید')
      return
    }
    const nextPoints = points - reward.cost
    const nextRedeemed = new Set<number>(redeemed)
    nextRedeemed.add(reward.id)
    setPoints(nextPoints)
    setRedeemed(nextRedeemed)
    writeLS('aura_loyalty_state', {
      points: nextPoints,
      redeemed: Array.from(nextRedeemed),
    })
    showToast(`کد جایزه «${reward.title}» به سفارش بعدی اضافه شد!`)
  }

  const handleCopyReferral = () => {
    try {
      navigator.clipboard.writeText(data.referralCode)
    } catch {
      // ignore
    }
    showToast(`کد دعوت ${data.referralCode} کپی شد`)
  }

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

          <h1 className="text-[14px] md:text-[18px] font-bold text-cafe-ink truncate">
            باشگاه مشتریان و جوایز کافه آورا
          </h1>

          <span className="hidden md:inline-block px-3 py-1.5 rounded-full bg-cafe-rose-soft border border-cafe-rose-border text-cafe-espresso2 text-[11px] font-semibold shrink-0">
            سطح {data.tier}
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-start">
          {/* Right (lg:5): Membership card + history */}
          <div className="lg:col-span-5 flex flex-col gap-4 md:gap-5">
            {/* Digital membership card */}
            <section className="rounded-[24px] bg-cafe-card border border-cafe-line-strong p-5 md:p-6 flex flex-col gap-4 md:gap-5 shadow-[0_8px_32px_rgba(140,63,69,0.18)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-[13px] md:text-[14px] font-semibold text-cafe-espresso2">
                    امتیاز فعلی شما
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[32px] md:text-[42px] font-extrabold text-cafe-ink tabular-nums leading-none">
                      {toFa(points)}
                    </span>
                    <span className="text-[16px] md:text-[18px] font-bold text-cafe-rose">
                      امتیاز
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose shrink-0">
                  <span
                    className="material-symbols-outlined text-[26px] md:text-[30px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    stars
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[11px] md:text-[12px] font-semibold text-cafe-muted">
                  <span>تا سطح {data.nextTier}</span>
                  <span className="tabular-nums">
                    {toFa(points)} / {toFa(data.nextTierThreshold)} امتیاز
                  </span>
                </div>
                <div className="w-full h-2.5 md:h-3 rounded-full bg-cafe-bg overflow-hidden border border-cafe-line-soft">
                  <div
                    className="h-full rounded-full bg-cafe-rose transition-all"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[12px] md:text-[13px] text-cafe-rose tabular-nums">
                  معادل {toFa(cashValue)} تومان اعتبار تخفیف در سفارش بعدی
                </span>
              </div>

              <div className="p-3 md:p-4 rounded-[16px] bg-cafe-bg border border-cafe-line-soft flex items-center justify-between gap-3">
                <span className="text-[11px] md:text-[12px] font-semibold text-cafe-muted">
                  کد دعوت دوستان ({toFa(data.referralBonus)} امتیاز هدیه)
                </span>
                <button
                  type="button"
                  onClick={handleCopyReferral}
                  className="inline-flex items-center gap-1.5 text-[12px] md:text-[13px] font-mono font-bold text-cafe-rose hover:underline"
                  dir="ltr"
                >
                  <span>{data.referralCode}</span>
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                </button>
              </div>
            </section>

            {/* History */}
            <section className="rounded-[24px] bg-cafe-card border border-cafe-line p-4 md:p-6 flex flex-col gap-3 md:gap-4">
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                تاریخچه اخیر امتیازات
              </h2>
              <div className="flex flex-col gap-2">
                {data.history.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-[16px] bg-cafe-bg border border-cafe-line-soft flex items-center justify-between gap-3"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="text-[13px] md:text-[14px] font-semibold text-cafe-ink truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] md:text-[11px] text-cafe-muted truncate">
                        {item.subtitle}
                      </span>
                    </div>
                    <span
                      className={`text-[14px] md:text-[16px] font-bold tabular-nums shrink-0 ${
                        item.delta > 0 ? 'text-cafe-rose' : 'text-cafe-muted'
                      }`}
                    >
                      {item.delta > 0 ? '+' : ''}
                      {toFa(Math.abs(item.delta))}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Left (lg:7): Rewards grid */}
          <div className="lg:col-span-7 flex flex-col gap-4 md:gap-5">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
                جوایز قابل دریافت
              </h2>
              <span className="text-[11px] md:text-[12px] font-semibold text-cafe-muted">
                با هر ۱۰٬۰۰۰ تومان خرید، ۵ امتیاز می‌گیرید
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 items-stretch">
              {data.rewards.map((reward) => {
                const isRedeemed = redeemed.has(reward.id)
                const canAfford = points >= reward.cost
                const isLocked = !isRedeemed && !canAfford
                const remaining = Math.max(0, reward.cost - points)

                const displayDesc =
                  reward.desc ||
                  (isLocked
                    ? `${toFa(remaining)} امتیاز دیگر تا آزاد شدن این جایزه فاصله دارید.`
                    : '')

                return (
                  <article
                    key={reward.id}
                    className={`p-3 md:p-4 rounded-[24px] bg-cafe-card backdrop-blur-xl flex flex-col justify-between gap-3 md:gap-4 transition ${
                      isLocked || isRedeemed
                        ? 'border border-cafe-line-soft/50 opacity-90'
                        : 'border border-cafe-rose/45 hover:border-cafe-rose/70'
                    }`}
                  >
                    <div className="flex flex-col gap-2.5 md:gap-3">
                      {/* Media */}
                      {reward.img ? (
                        <div className="relative w-full h-36 md:h-40 rounded-[12px] overflow-hidden bg-cafe-photo border border-cafe-rose/35">
                          <img
                            src={reward.img}
                            alt={reward.title}
                            className={`absolute inset-0 w-full h-full object-cover ${
                              isLocked || isRedeemed ? 'brightness-75' : ''
                            }`}
                          />
                        </div>
                      ) : (
                        <div className="w-full h-36 md:h-40 rounded-[12px] bg-cafe-photo/80 border border-cafe-line-soft flex items-center justify-center text-cafe-espresso2">
                          <span className="material-symbols-outlined text-[42px]">
                            {reward.icon || 'redeem'}
                          </span>
                        </div>
                      )}

                      {/* Title + cost */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-[14px] md:text-[16px] font-bold text-cafe-ink flex-1 min-w-0">
                          {reward.title}
                        </h3>
                        <span className="px-2 py-0.5 rounded-full bg-cafe-photo text-cafe-rose text-[10px] md:text-[12px] font-semibold tabular-nums shrink-0">
                          {toFa(reward.cost)} امتیاز
                        </span>
                      </div>

                      {displayDesc && (
                        <p className="text-[11px] md:text-[13px] text-cafe-muted leading-[1.75]">
                          {displayDesc}
                        </p>
                      )}
                    </div>

                    {/* Action */}
                    {isRedeemed ? (
                      <span className="w-full h-11 px-4 rounded-[12px] bg-cafe-photo text-cafe-muted text-[12px] md:text-[13px] font-semibold flex items-center justify-center">
                        جایزه فعال شد
                      </span>
                    ) : canAfford ? (
                      <button
                        type="button"
                        onClick={() => handleRedeem(reward)}
                        className="w-full h-11 px-4 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-bold hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] min-h-[44px]"
                      >
                        دریافت جایزه
                      </button>
                    ) : (
                      <span className="w-full h-11 px-4 rounded-[12px] bg-cafe-photo text-cafe-muted text-[12px] md:text-[13px] font-semibold flex items-center justify-center">
                        {toFa(remaining)} امتیاز مانده
                      </span>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}