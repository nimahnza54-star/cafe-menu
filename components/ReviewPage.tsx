'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import { getReviewOrder, type ReviewOrderData } from '@/lib/api/review'

interface ReviewPageProps {
  orderId: string
}

export default function ReviewPage({ orderId }: ReviewPageProps) {
  const router = useRouter()
  const { isLoggedIn, mounted, showToast } = useApp()

  const [data, setData] = useState<ReviewOrderData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [rating, setRating] = useState(5)
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set())
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  // Login required
  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push(`/auth?redirect=/orders/${orderId}/review`)
    }
  }, [mounted, isLoggedIn, router, orderId])

  // Fetch data
  useEffect(() => {
    if (!mounted || !isLoggedIn) return
    getReviewOrder(orderId)
      .then(setData)
      .catch((e) => setError(e?.message || 'سفارش پیدا نشد'))
      .finally(() => setLoading(false))
  }, [mounted, isLoggedIn, orderId])

  if (!mounted || !isLoggedIn || loading) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">
          در حال بارگذاری...
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center px-4">
        <div className="text-center max-w-md p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong">
          <span className="material-symbols-outlined text-[48px] text-cafe-rose">
            error
          </span>
          <h1 className="text-[18px] md:text-xl font-bold text-cafe-ink mt-3 mb-2">
            سفارش پیدا نشد
          </h1>
          <p className="text-[13px] md:text-sm text-cafe-muted mb-6 leading-[1.8]">
            {error || 'سفارش با این شماره وجود ندارد.'}
          </p>
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 px-5 py-3 bg-cafe-rose text-cafe-card rounded-[12px] text-[13px] font-bold hover:bg-cafe-rose-dark transition"
          >
            بازگشت به تاریخچه سفارش‌ها
          </Link>
        </div>
      </div>
    )
  }

  const handleToggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      const next = new Set(prev)
      if (next.has(tag)) next.delete(tag)
      else next.add(tag)
      return next
    })
  }

  const handleSubmit = () => {
    // TODO: اتصال به بک‌اند واقعی برای ثبت نظر
    setSubmitted(true)
    showToast(`نظر شما ثبت شد و ${toFa(data.bonusPoints)} امتیاز هدیه گرفتید!`)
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

      {/* Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/orders"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
            <span className="hidden sm:inline">بازگشت به تاریخچه سفارش‌ها</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <h1 className="text-[13px] md:text-[16px] font-bold text-cafe-ink text-center flex-1 min-w-0 truncate">
            ثبت نظر و امتیازدهی به سفارش
          </h1>

          <span className="hidden md:inline-block px-3 py-1.5 rounded-full bg-cafe-rose-soft border border-cafe-rose-border text-cafe-espresso2 text-[11px] font-semibold tabular-nums shrink-0">
            +{toFa(data.bonusPoints)} امتیاز هدیه باشگاه
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1040px] w-full mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-start">
          {/* Order Context — Right column on desktop */}
          <section className="lg:col-span-5 p-4 md:p-6 lg:p-8 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong flex flex-col gap-4 md:gap-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span
                dir="ltr"
                className="font-mono text-[13px] text-cafe-rose tabular-nums"
              >
                #{data.orderId}
              </span>
              <span className="text-[12px] font-semibold text-cafe-muted tabular-nums">
                {data.dateLabel} • میز {data.table}
              </span>
            </div>

            <div className="relative w-full h-44 rounded-[12px] overflow-hidden border border-cafe-line-soft bg-cafe-photo">
              <img
                src={data.image}
                alt="سفارش کافه آورا"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                اقلام این سفارش
              </h2>
              <p className="text-[13px] md:text-[14px] text-cafe-muted leading-[1.8]">
                {data.items
                  .map((it) => `${toFa(it.qty)}× ${it.name}`)
                  .join('، ')}
              </p>
              <span className="text-[15px] md:text-[16px] font-bold text-cafe-rose tabular-nums mt-1">
                {toFa(data.total)} تومان
              </span>
            </div>
          </section>

          {/* Review Form — Left column on desktop */}
          <section className="lg:col-span-7 p-4 md:p-6 lg:p-8 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong shadow-[0_0_28px_rgba(140,63,69,0.06)] flex flex-col gap-5 md:gap-6">
            {/* Star rating */}
            <div className="flex flex-col gap-3">
              <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink leading-[1.3]">
                تجربه شما از کافه آورا چطور بود؟
              </h2>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-1" dir="ltr">
                  {[1, 2, 3, 4, 5].map((n) => {
                    const active = n <= rating
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`${toFa(n)} ستاره`}
                        className={`${
                          active ? 'text-cafe-rose' : 'text-cafe-line-strong'
                        } transition-colors`}
                      >
                        <span
                          className="material-symbols-outlined text-[32px] md:text-[36px]"
                          style={{
                            fontVariationSettings: active
                              ? "'FILL' 1"
                              : "'FILL' 0",
                          }}
                        >
                          star
                        </span>
                      </button>
                    )
                  })}
                </div>
                <span className="text-[12px] md:text-[14px] font-semibold text-cafe-rose">
                  {data.starLabels[String(rating)] || data.starLabels['5']}
                </span>
              </div>
            </div>

            {/* Strength tags */}
            <div className="flex flex-col gap-2.5 pt-3 border-t border-cafe-line-soft">
              <span className="text-[14px] md:text-[16px] font-semibold text-cafe-ink">
                نقاط قوت این سفارش
              </span>
              <div className="flex flex-wrap gap-2">
                {data.strengthTags.map((tag) => {
                  const active = selectedTags.has(tag)
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleToggleTag(tag)}
                      aria-pressed={active}
                      className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition-colors ${
                        active
                          ? 'bg-cafe-rose text-cafe-card border border-cafe-rose shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                          : 'bg-cafe-bg2 border border-cafe-line text-cafe-muted hover:border-cafe-rose hover:text-cafe-rose'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Note */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="d-review-txt"
                className="text-[14px] md:text-[16px] font-semibold text-cafe-ink"
              >
                یادداشت شما برای باریستا
              </label>
              <textarea
                id="d-review-txt"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="نظر یا پیشنهاد خود را بنویسید..."
                className="w-full rounded-[16px] bg-cafe-bg border border-cafe-line-soft/60 text-cafe-ink placeholder:text-cafe-muted text-[13px] md:text-[14px] p-3 md:p-4 outline-none focus:border-cafe-rose focus:ring-[3px] focus:ring-cafe-rose/12 transition resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full min-h-[48px] px-4 md:px-6 py-3 rounded-[12px] bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card text-[13px] md:text-[14px] font-bold shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
            >
              ثبت نظر و دریافت {toFa(data.bonusPoints)} امتیاز باشگاه
            </button>

            {/* Success */}
            {submitted && (
              <div className="p-4 rounded-[16px] bg-cafe-card/90 border border-cafe-rose/60 flex items-center justify-between">
                <span className="text-[14px] md:text-[15px] font-bold text-cafe-rose">
                  سپاسگزاریم! نظر شما ثبت شد و +{toFa(data.bonusPoints)} امتیاز
                  گرفتید.
                </span>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه فرشته
      </footer>
    </div>
  )
}