'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import {
  getOrderTracking,
  type OrderTracking,
} from '@/lib/api/order-tracking'

interface OrderTrackingPageProps {
  orderId: string
}

export default function OrderTrackingPage({ orderId }: OrderTrackingPageProps) {
  const { showToast } = useApp()
  const [order, setOrder] = useState<OrderTracking | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentStage, setCurrentStage] = useState(0)

  useEffect(() => {
    getOrderTracking(orderId)
      .then((data) => {
        setOrder(data)
        setCurrentStage(data.currentStage)
      })
      .catch((e) => setError(e?.message || 'سفارش پیدا نشد'))
      .finally(() => setLoading(false))
  }, [orderId])

  if (loading) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">
          در حال بارگذاری...
        </div>
      </div>
    )
  }

  if (error || !order) {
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
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-cafe-rose text-cafe-card rounded-[12px] text-[13px] font-bold hover:bg-cafe-rose-dark transition"
          >
            بازگشت به منو
          </Link>
        </div>
      </div>
    )
  }

  const stages = order.stages
  const etas = order.etas
  const isServed = currentStage === stages.length - 1
  const currentStageData = stages[currentStage]

  // Demo: در production این دکمه حذف می‌شه و stage از polling/WebSocket میاد
  const advanceStage = () => {
    setCurrentStage((prev) => (prev + 1) % stages.length)
  }

  const etaTitle = isServed
    ? 'سفارش شما سرو شد!'
    : `حدود ${etas[currentStage]} آماده است`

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
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
            <span className="hidden sm:inline">بازگشت به منوی کافه</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <span className="text-[14px] md:text-[15px] font-extrabold text-cafe-ink flex items-center gap-2">
            <span className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] md:text-[13px]">
              ☕
            </span>
            <span className="hidden sm:inline">پیگیری زنده سفارش</span>
            <span className="sm:hidden">پیگیری</span>
          </span>

          <div className="hidden md:flex gap-2 items-center">
            <span className="px-3 py-1.5 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] rounded-full tabular-nums">
              میز {order.table} • شعبه {order.branch}
            </span>
            <span
              dir="ltr"
              className="px-3 py-1.5 border border-cafe-line-strong bg-cafe-card text-cafe-rose text-[11px] font-bold rounded-full tabular-nums"
            >
              #{order.orderId}
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5 md:gap-7 items-start">
          {/* Left column: Hero + Timeline */}
          <div className="flex flex-col gap-4 md:gap-5">
            {/* Hero */}
            <section className="rounded-[24px] border border-cafe-line-strong bg-cafe-card p-4 md:p-6 flex flex-col gap-3 md:gap-4 shadow-[0_8px_22px_rgba(140,63,69,0.22)]">
              <div className="flex justify-between items-center gap-3 flex-wrap">
                <span className="px-3 py-1.5 bg-cafe-rose text-cafe-card text-[11px] font-bold rounded-full">
                  {currentStageData.title}
                </span>
                <button
                  type="button"
                  onClick={advanceStage}
                  title="حالت دمو"
                  aria-label="شبیه‌سازی مرحله بعد (دمو)"
                  className="px-3 md:px-4 py-2 border border-cafe-line-strong bg-cafe-bg text-cafe-rose text-[11px] font-semibold rounded-full hover:bg-cafe-rose-soft transition tabular-nums"
                >
                  شبیه‌سازی مرحله بعد ({toFa(currentStage + 1)} از {toFa(stages.length)})
                </button>
              </div>
              <h1 className="text-[22px] sm:text-[26px] md:text-[30px] font-extrabold text-cafe-ink leading-[1.2] tabular-nums">
                {etaTitle}
              </h1>
              <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.85]">
                باریستا {order.baristaName} در حال عصاره‌گیری لاته آورا و آماده‌سازی
                شیرینی‌های میز {order.table} است.
              </p>
            </section>

            {/* Timeline */}
            <section className="rounded-[24px] border border-cafe-line bg-cafe-card p-4 md:p-6 flex flex-col gap-3 md:gap-4">
              <h2 className="text-[15px] md:text-[16px] font-bold text-cafe-ink">
                روند ۶ مرحله‌ای سفارش
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stages.map((stage, i) => {
                  const isDone = i < currentStage
                  const isCurrent = i === currentStage
                  return (
                    <div
                      key={i}
                      className={`border rounded-[12px] p-3.5 flex items-center gap-3 transition ${
                        isCurrent
                          ? 'border-cafe-rose bg-cafe-rose-soft shadow-[0_4px_14px_rgba(140,63,69,0.14)]'
                          : isDone
                          ? 'border-cafe-line-strong bg-cafe-card'
                          : 'border-cafe-line bg-cafe-bg opacity-60'
                      }`}
                    >
                      <span
                        className={`w-[30px] h-[30px] rounded-full border grid place-items-center text-[12px] font-bold flex-shrink-0 ${
                          isDone || isCurrent
                            ? 'bg-cafe-rose border-cafe-rose text-cafe-card'
                            : 'border-cafe-line text-cafe-muted'
                        }`}
                      >
                        {isDone ? '✓' : toFa(i + 1)}
                      </span>
                      <div className="min-w-0">
                        <b className="block text-[13px] text-cafe-ink truncate">
                          {stage.title}
                        </b>
                        <small className="block text-[10px] text-cafe-muted mt-0.5 leading-[1.6]">
                          {stage.desc}
                        </small>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>

          {/* Sticky sidebar */}
          <aside className="lg:sticky lg:top-24 rounded-[24px] border border-cafe-line-strong bg-cafe-card p-4 md:p-6 flex flex-col gap-3 md:gap-4 shadow-[0_10px_28px_rgba(45,33,28,0.08)]">
            <div className="flex justify-between items-center">
              <h3 className="text-[15px] md:text-[16px] font-bold text-cafe-ink">
                جزئیات سفارش
              </h3>
              <span className="text-[11px] font-bold text-cafe-rose">
                {order.paymentStatus === 'paid' ? 'پرداخت‌شده' : order.paymentStatus}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between text-[12px] pb-2 border-b border-cafe-line-soft"
                >
                  <span className="text-cafe-ink truncate pl-2">
                    {toFa(item.qty)}× {item.name}
                  </span>
                  <b className="text-cafe-ink tabular-nums shrink-0">
                    {toFa(item.price * item.qty)} تومان
                  </b>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2.5 border-t border-cafe-line-soft">
              <span className="text-[14px] md:text-[15px] font-bold text-cafe-ink">
                مبلغ کل پرداخت‌شده
              </span>
              <span className="text-[14px] md:text-[15px] font-bold text-cafe-rose tabular-nums">
                {toFa(order.totalPaid)} تومان
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                showToast(`سالن‌دار برای میز ${order.table} فراخوانده شد`)
              }
              className="w-full h-12 bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] flex items-center justify-center min-h-[48px]"
            >
              فراخوانی سالن‌دار به میز {order.table}
            </button>

            <Link
              href="/orders"
              className="w-full h-12 bg-cafe-bg border border-cafe-line-strong text-cafe-ink text-[12px] md:text-[13px] font-bold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition flex items-center justify-center min-h-[48px]"
            >
              مشاهده تاریخچه سفارش‌ها
            </Link>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {order.branch}
      </footer>
    </div>
  )
}