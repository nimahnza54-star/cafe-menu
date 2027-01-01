'use client'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import {
  getOrderHistory,
  type OrderHistoryData,
  type OrderHistoryOrder,
  type OrderStatus,
} from '@/lib/api/order-history'

type FilterKey = 'all' | OrderStatus

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'همه سفارش‌ها' },
  { key: 'active', label: 'در حال انجام' },
  { key: 'done', label: 'تکمیل‌شده' },
  { key: 'cancelled', label: 'لغوشده' },
]

const STATUS_BADGE: Record<OrderStatus, string> = {
  active: 'bg-cafe-rose text-cafe-card border-cafe-rose',
  done: 'bg-cafe-card text-cafe-espresso2 border-cafe-line-strong',
  cancelled: 'bg-cafe-rose-soft text-cafe-rose border-cafe-rose-border',
}

const STATUS_CARD: Record<OrderStatus, string> = {
  active: 'border-cafe-rose shadow-[0_8px_22px_rgba(140,63,69,0.22)]',
  done: 'border-cafe-line',
  cancelled: 'border-cafe-line',
}

export default function OrderHistoryPage() {
  const router = useRouter()
  const {
    isLoggedIn,
    userPhone,
    mounted,
    showToast,
    products,
    addToCart,
    currentBranch,
  } = useApp()

  const [data, setData] = useState<OrderHistoryData | null>(null)
  const [filter, setFilter] = useState<FilterKey>('all')
  const [loading, setLoading] = useState(true)

  // Login required
  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push('/auth?redirect=/orders')
    }
  }, [mounted, isLoggedIn, router])

  // Fetch data
  useEffect(() => {
    if (!mounted || !isLoggedIn) return
    getOrderHistory()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [mounted, isLoggedIn])

  const filteredOrders = useMemo(() => {
    if (!data) return []
    return filter === 'all'
      ? data.orders
      : data.orders.filter((o) => o.status === filter)
  }, [data, filter])

  if (!mounted || !isLoggedIn || loading || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  const phone = userPhone || data.account.phone
  const maskedPhone = `${phone.slice(0, 4)}***${phone.slice(7)}`

  const handleReorder = (order: OrderHistoryOrder) => {
    let added = 0
    order.items.forEach((it) => {
      const product = products.find((p) => p.name === it.name)
      if (!product) return // آیتم‌های قدیمی که در منوی فعلی نیستند نادیده گرفته می‌شوند
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: it.qty,
        note: '',
        img: product.img,
      })
      added++
    })
    if (added === 0) {
      showToast('اقلام این سفارش در منوی فعلی پیدا نشد')
      return
    }
    showToast('اقلام سفارش به سبد اضافه شد')
    router.push('/cart')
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

          <span className="text-[14px] md:text-[15px] font-extrabold text-cafe-ink flex items-center gap-2">
            <span className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] md:text-[13px]">
              ☕
            </span>
            <span className="hidden sm:inline">تاریخچه سفارش‌ها</span>
            <span className="sm:hidden">سفارش‌ها</span>
          </span>

          <span className="hidden md:inline-block px-3 py-1.5 border border-cafe-line-strong bg-cafe-card text-cafe-rose text-[11px] font-bold rounded-full tabular-nums shrink-0">
            {toFa(data.orders.length)} سفارش ثبت‌شده
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6">
          {/* Filter bar */}
          <div className="flex justify-between items-center gap-3 md:gap-4 mb-5 md:mb-6 flex-wrap">
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`px-3.5 md:px-4 py-2 border text-[11px] font-semibold transition rounded-full ${
                    filter === f.key
                      ? 'bg-cafe-rose text-cafe-card border-cafe-rose shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                      : 'bg-cafe-card border-cafe-line text-cafe-muted hover:border-cafe-rose hover:text-cafe-rose'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] md:text-[12px] text-cafe-muted">
              حساب:{' '}
              <b dir="ltr" className="text-cafe-rose tabular-nums">
                {maskedPhone}
              </b>
            </span>
          </div>

          {/* Orders grid or empty */}
          {filteredOrders.length === 0 ? (
            <section className="rounded-[24px] bg-cafe-card border border-cafe-line-strong p-6 md:p-8 flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose">
                <span className="material-symbols-outlined text-[32px]">
                  receipt_long
                </span>
              </div>
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                سفارشی با این فیلتر پیدا نشد
              </h2>
              <p className="text-[12px] md:text-[13px] text-cafe-muted">
                می‌توانید فیلتر را تغییر دهید یا به منوی کافه برگردید.
              </p>
              <Link
                href="/#coffee"
                className="px-5 md:px-6 py-2.5 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-semibold hover:bg-cafe-rose-dark transition"
              >
                بازگشت به منو
              </Link>
            </section>
          ) : (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {filteredOrders.map((order) => (
                <article
                  key={order.id}
                  className={`rounded-[24px] bg-cafe-card p-4 md:p-5 flex flex-col justify-between gap-4 border transition ${
                    STATUS_CARD[order.status]
                  }`}
                >
                  <div className="flex flex-col gap-2.5">
                    {/* Top row */}
                    <div className="flex justify-between items-center gap-2.5 flex-wrap">
                      <div className="flex gap-2.5 items-center flex-wrap">
                        <b
                          dir="ltr"
                          className={`tabular-nums text-[13px] ${
                            order.status === 'active'
                              ? 'text-cafe-rose'
                              : order.status === 'cancelled'
                              ? 'text-cafe-muted'
                              : 'text-cafe-espresso2'
                          }`}
                        >
                          #{order.id}
                        </b>
                        <small
                          className="text-cafe-muted text-[11px] tabular-nums"
                        >
                          {order.dateLabel} • میز {order.table}
                        </small>
                      </div>
                      <span
                        className={`px-2.5 py-1 text-[10px] font-bold border rounded-full ${STATUS_BADGE[order.status]}`}
                      >
                        {order.statusLabel}
                      </span>
                    </div>

                    {/* Items */}
                    <p className="text-[13px] text-cafe-ink leading-[1.8]">
                      {order.items
                        .map((it) => `${toFa(it.qty)}× ${it.name}`)
                        .join('، ')}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center gap-3 pt-3 border-t border-cafe-line-soft flex-wrap">
                    <b
                      className={`tabular-nums text-[15px] ${
                        order.status === 'cancelled'
                          ? 'text-cafe-muted'
                          : 'text-cafe-ink'
                      }`}
                    >
                      {toFa(order.total)} تومان
                    </b>

                    {order.status === 'active' ? (
                      <Link
                        href={`/orders/${order.id}`}
                        className="px-4 py-2.5 bg-cafe-rose text-cafe-card text-[11px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] min-h-[44px] flex items-center justify-center"
                      >
                        پیگیری زنده سفارش
                      </Link>
                    ) : (
                      <div className="flex gap-2 flex-wrap">
                        {order.status === 'done' && (
                          <Link
                            href={`/orders/${order.id}/review`}
                            className="px-4 py-2.5 bg-cafe-rose text-cafe-card text-[11px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] min-h-[44px] flex items-center justify-center"
                          >
                            ثبت نظر
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="px-4 py-2.5 bg-cafe-bg border border-cafe-line-strong text-cafe-rose text-[11px] font-bold rounded-[12px] hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-h-[44px]"
                        >
                          سفارش مجدد
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}