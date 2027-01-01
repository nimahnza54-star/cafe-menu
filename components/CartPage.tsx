'use client'
import { useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import type { CartItem } from '@/lib/types'

const TAX_RATE = 0.09
const CROSS_SELL_IDS = [11, 6] // تیرامیسو + آیس آمریکانو

export default function CartPage() {
  const router = useRouter()
  const {
    cart, products, loading, error,
    promoDiscount, promoInput, setPromoInput, applyPromo,
    updateCartItem, removeCartItem, clearCart,
    orderMode, setOrderMode, currentBranch, currentTable,
    openModal, showToast, addToCart,
    isLoggedIn,
  } = useApp()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const discount = subtotal * promoDiscount
  const afterDiscount = subtotal - discount
  const tax = afterDiscount * TAX_RATE
  const grand = afterDiscount + tax
  const totalQty = cart.reduce((s, i) => s + i.qty, 0)

  const crossSell = useMemo(
    () => products.filter((p) => CROSS_SELL_IDS.includes(p.id) && p.available),
    [products]
  )

  const getImg = (item: CartItem) => {
    if (item.img) return item.img
    const p = products.find((x) => x.id === item.id)
    return p?.img || '/images/latte.jpg'
  }

  const restoreSampleCart = () => {
    ;[3, 10].forEach((id) => {
      const p = products.find((x) => x.id === id)
      if (p && p.available) {
        addToCart({
          id: p.id,
          name: p.name,
          price: p.price,
          qty: 1,
          note: '',
          img: p.img,
        })
      }
    })
  }

  const proceedCheckout = () => {
    if (!isLoggedIn) {
      router.push('/auth?redirect=/checkout')
      return
    }
    router.push('/checkout')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-xl font-bold text-cafe-ink mb-2">خطا در دریافت اطلاعات</h1>
          <p className="text-sm text-cafe-muted mb-4">{error}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cafe-rose text-cafe-card text-[12px] font-semibold"
          >
            بازگشت به خانه
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background gradient */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at top right, rgba(140,63,69,0.06), transparent 50%), radial-gradient(ellipse at bottom left, rgba(86,57,45,0.05), transparent 50%)',
        }}
      />

      {/* Custom Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/80 backdrop-blur-xl border-b border-cafe-line-soft/35">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
          <div className="flex items-center gap-2 md:gap-4 min-w-0">
            <Link
              href="/#coffee"
              className="inline-flex items-center gap-1 px-3 md:px-4 py-2 rounded-full bg-cafe-photo/75 border border-cafe-rose/45 text-cafe-rose hover:bg-cafe-photo transition-colors text-[11px] md:text-[12px] font-semibold whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px] md:text-[18px]">arrow_forward</span>
              <span className="hidden sm:inline">بازگشت به منوی کافه آورا</span>
            </Link>
            <h1 className="text-[14px] md:text-[18px] font-bold text-cafe-ink truncate">
              سبد خرید و بررسی نهایی سفارش
            </h1>
          </div>

          <button
            type="button"
            onClick={() => clearCart()}
            disabled={cart.length === 0}
            aria-label="خالی کردن سبد خرید"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 rounded-full bg-cafe-card border border-cafe-line text-cafe-rose text-[11px] md:text-[12px] font-semibold hover:border-cafe-rose hover:bg-cafe-rose-soft transition disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <span className="material-symbols-outlined text-[16px] md:text-[18px]">delete_sweep</span>
            <span className="hidden sm:inline">خالی کردن سبد</span>
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] max-w-[1200px] w-full mx-auto px-4 md:px-6 py-6 md:py-8">
        {cart.length === 0 ? (
          /* Empty state */
          <section className="p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong flex flex-col items-center text-center gap-3 md:gap-4 max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose">
              <span className="material-symbols-outlined text-[32px]">shopping_bag</span>
            </div>
            <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
              سبد خرید شما خالی است
            </h2>
            <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.7]">
              می‌توانید به منوی کافه آورا برگردید یا سفارش نمونه را بازیابی کنید.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Link
                href="/#coffee"
                className="px-4 md:px-6 py-2.5 md:py-3 rounded-[12px] bg-cafe-rose text-cafe-card text-[13px] md:text-[14px] font-semibold hover:bg-cafe-rose-dark transition text-center"
              >
                بازگشت به منو
              </Link>
              <button
                type="button"
                onClick={restoreSampleCart}
                className="px-4 md:px-6 py-2.5 md:py-3 rounded-[12px] bg-cafe-card border border-cafe-line-strong text-cafe-ink text-[13px] md:text-[14px] font-semibold hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              >
                بازگردانی سفارش نمونه
              </button>
            </div>
          </section>
        ) : (
          /* 12-col grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
            {/* Right (lg:7): Cart items + Cross-sell */}
            <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
              {/* Cart items */}
              <section className="flex flex-col gap-3 md:gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
                    اقلام سفارش شما
                  </h2>
                  <span className="text-[11px] md:text-[12px] font-semibold px-3 md:px-4 py-1 md:py-1.5 rounded-full bg-cafe-photo border border-cafe-rose/40 text-cafe-rose tabular-nums">
                    {toFa(totalQty)} قلم
                  </span>
                </div>

                <div className="flex flex-col gap-3 md:gap-4">
                  {cart.map((item, idx) => (
                    <article
                      key={idx}
                      className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-[24px] bg-cafe-card/70 backdrop-blur-xl border border-cafe-line-soft/50 hover:border-cafe-line-strong/50 transition-colors"
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-[12px] overflow-hidden bg-cafe-photo shrink-0 relative">
                        <img
                          src={getImg(item)}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[14px] md:text-[16px] font-bold text-cafe-ink truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeCartItem(idx)}
                            aria-label={`حذف ${item.name}`}
                            className="w-8 h-8 rounded-full bg-cafe-photo text-cafe-muted hover:text-cafe-rose flex items-center justify-center shrink-0 transition"
                          >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                          </button>
                        </div>
                        <span className="text-[12px] md:text-[14px] text-cafe-muted truncate">
                          {item.note || 'استاندارد'}
                        </span>
                        <div className="flex items-center justify-between pt-1 flex-wrap gap-2">
                          <span className="text-[13px] md:text-[14px] font-bold text-cafe-rose tabular-nums">
                            {toFa(item.price * item.qty)} تومان
                          </span>
                          <div className="flex items-center gap-2 bg-cafe-card/80 border border-cafe-line-soft/40 rounded-full px-2 py-1">
                            <button
                              type="button"
                              onClick={() => updateCartItem(idx, -1)}
                              aria-label="کاهش تعداد"
                              className="w-7 h-7 rounded-full bg-cafe-photo text-cafe-ink flex items-center justify-center"
                            >
                              <span className="material-symbols-outlined text-[16px]">remove</span>
                            </button>
                            <span className="text-[12px] font-semibold tabular-nums px-1 min-w-[20px] text-center">
                              {toFa(item.qty)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartItem(idx, 1)}
                              aria-label="افزایش تعداد"
                              className="w-7 h-7 rounded-full bg-cafe-photo text-cafe-rose flex items-center justify-center"
                            >
                              <span className="material-symbols-outlined text-[16px]">add</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Cross-sell */}
              {crossSell.length > 0 && (
                <section className="flex flex-col gap-3 md:gap-4 pt-2">
                  <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                    پیشنهاد باریستا کنار سفارش شما
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                    {crossSell.map((p) => (
                      <article
                        key={p.id}
                        onClick={() => router.push(`/menu/${p.id}`)}
                        className="p-3 md:p-4 rounded-[24px] bg-cafe-card/70 backdrop-blur-xl border border-cafe-line-soft/35 flex items-center gap-3 md:gap-4 cursor-pointer hover:border-cafe-line-strong/50 transition"
                      >
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-[12px] overflow-hidden bg-cafe-photo shrink-0 relative">
                          <img
                            src={p.img}
                            alt={p.name}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col gap-1 flex-1 min-w-0">
                          <h3 className="text-[13px] md:text-[14px] font-bold text-cafe-ink truncate">
                            {p.name}
                          </h3>
                          <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose tabular-nums">
                            {toFa(p.price)} تومان
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            addToCart({
                              id: p.id,
                              name: p.name,
                              price: p.price,
                              qty: 1,
                              note: '',
                              img: p.img,
                            })
                          }}
                          aria-label={`افزودن ${p.name}`}
                          className="w-9 h-9 rounded-full bg-cafe-rose text-cafe-card flex items-center justify-center shrink-0 hover:bg-cafe-rose-dark transition"
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Left (lg:5): Sticky summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4 md:gap-6">
              {/* Order mode card */}
              <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/70 backdrop-blur-xl border border-cafe-line-soft/40 flex flex-col gap-3 md:gap-4">
                <div className="grid grid-cols-2 gap-1 p-1 rounded-[16px] bg-cafe-card/80 border border-cafe-line-soft/50">
                  <button
                    type="button"
                    onClick={() => setOrderMode('dinein')}
                    className={`flex items-center justify-center gap-1 py-2 px-2 rounded-[12px] text-[11px] md:text-[12px] font-semibold transition-colors ${
                      orderMode === 'dinein'
                        ? 'bg-cafe-rose text-cafe-card shadow-[0_0_12px_rgba(140,63,69,0.18)]'
                        : 'text-cafe-muted hover:text-cafe-ink'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">table_restaurant</span>
                    حضوری (میز {currentTable})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderMode('takeaway')}
                    className={`flex items-center justify-center gap-1 py-2 px-2 rounded-[12px] text-[11px] md:text-[12px] font-semibold transition-colors ${
                      orderMode === 'takeaway'
                        ? 'bg-cafe-rose text-cafe-card shadow-[0_0_12px_rgba(140,63,69,0.18)]'
                        : 'text-cafe-muted hover:text-cafe-ink'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">takeout_dining</span>
                    بیرون‌بر
                  </button>
                </div>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] md:text-[12px] font-semibold text-cafe-rose">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    زمان آماده‌سازی: ۸ تا ۱۲ دقیقه
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal('branch-modal')}
                    className="text-[11px] md:text-[12px] font-semibold text-cafe-muted hover:text-cafe-rose transition"
                  >
                    کافه آورا • شعبه {currentBranch} ▾
                  </button>
                </div>
              </section>

              {/* Promo + Invoice */}
              <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/75 backdrop-blur-xl border border-cafe-line-strong/45 shadow-[0_0_28px_rgba(140,63,69,0.06)] flex flex-col gap-3 md:gap-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">
                    کد تخفیف و صورت‌حساب
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('AURA10')
                      applyPromo('AURA10')
                    }}
                    className="px-2 py-0.5 rounded-full bg-cafe-rose-soft border border-cafe-line-soft/40 text-cafe-espresso2 text-[11px] md:text-[12px] font-semibold"
                  >
                    AURA10 (۱۰٪)
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="کد تخفیف (مثلاً AURA10)"
                    className="flex-1 rounded-[12px] bg-cafe-card/85 border border-cafe-line-soft/60 px-3 md:px-4 py-2 text-[13px] md:text-[14px] text-cafe-ink outline-none focus:border-cafe-line-strong"
                  />
                  <button
                    type="button"
                    onClick={() => applyPromo()}
                    className="px-4 md:px-6 py-2 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[14px] font-semibold hover:bg-cafe-rose-dark transition"
                  >
                    اعمال
                  </button>
                </div>

                {promoDiscount > 0 && (
                  <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose">
                    کد تخفیف {toFa(Math.round(promoDiscount * 100))}٪ اعمال شد
                  </span>
                )}

                <div className="flex flex-col gap-2 pt-2 border-t border-cafe-line-soft/40">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] md:text-[14px] text-cafe-muted">جمع اقلام</span>
                    <span className="text-[14px] font-semibold text-cafe-ink tabular-nums">
                      {toFa(subtotal)} تومان
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] md:text-[14px] text-cafe-espresso2">
                        تخفیف شبانه ({toFa(Math.round(promoDiscount * 100))}٪)
                      </span>
                      <span className="text-[14px] font-semibold text-cafe-espresso2 tabular-nums">
                        {toFa(discount)}- تومان
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] md:text-[14px] text-cafe-muted">
                      مالیات و خدمات کافه (۹٪)
                    </span>
                    <span className="text-[14px] font-semibold text-cafe-ink tabular-nums">
                      {toFa(tax)} تومان
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-cafe-line-soft/40">
                    <span className="text-[14px] md:text-[16px] font-bold text-cafe-ink">
                      مبلغ قابل پرداخت
                    </span>
                    <span className="text-[16px] md:text-[18px] font-bold text-cafe-rose tabular-nums">
                      {toFa(grand)} تومان
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={proceedCheckout}
                  className="w-full min-h-12 px-4 md:px-8 py-3 rounded-[16px] bg-cafe-rose text-cafe-card shadow-[0_0_24px_rgba(140,63,69,0.18)] hover:bg-cafe-rose-dark flex items-center justify-between gap-3 transition-colors"
                >
                  <span className="text-[13px] md:text-[14px] font-bold">
                    ادامه و انتخاب روش پرداخت
                  </span>
                  <span className="text-[14px] md:text-[16px] font-bold tabular-nums">
                    {toFa(grand)} تومان
                  </span>
                </button>
              </section>
            </aside>
          </div>
        )}
      </main>
    </div>
  )
}