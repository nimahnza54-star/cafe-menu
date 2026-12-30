'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import {
  getPaymentMethods,
  type PaymentMethodsData,
} from '@/lib/api/payment-methods'

const TAX_RATE = 0.09

const TIP_OPTIONS = [
  { value: 0, label: 'بدون انعام' },
  { value: 25000, label: '۲۵٬۰۰۰ تومان' },
  { value: 50000, label: '۵۰٬۰۰۰ تومان' },
  { value: 80000, label: '۸۰٬۰۰۰ تومان' },
]

type PaymentMethod = 'online' | 'wallet' | 'pos'
type DeliveryMode = 'table' | 'pickup'

export default function CheckoutPage() {
  const router = useRouter()
  const {
    cart,
    currentBranch,
    currentTable,
    isLoggedIn,
    userPhone,
    mounted,
    showToast,
  } = useApp()

  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('table')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('online')
  const [gateway, setGateway] = useState('')
  const [useLoyalty, setUseLoyalty] = useState(true)
  const [tip, setTip] = useState(0)
  const [paymentData, setPaymentData] = useState<PaymentMethodsData | null>(null)
  const [loading, setLoading] = useState(true)

  // Redirect if not logged in
  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push('/auth?redirect=/checkout')
    }
  }, [mounted, isLoggedIn, router])

  // Fetch payment methods
  useEffect(() => {
    if (!mounted) return
    getPaymentMethods()
      .then((data) => setPaymentData(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [mounted])

  // Default gateway
  useEffect(() => {
    if (!gateway && paymentData && paymentData.gateways.length > 0) {
      setGateway(paymentData.gateways[0].id)
    }
  }, [paymentData, gateway])

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-cafe-bg">
        <CheckoutHeader
          title="تسویه حساب و پرداخت"
          branch={`میز ${currentTable} • شعبه ${currentBranch}`}
        />
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="text-center max-w-md p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong">
            <span className="material-symbols-outlined text-[48px] text-cafe-rose">
              shopping_cart
            </span>
            <h1 className="text-[18px] md:text-xl font-bold text-cafe-ink mt-3 mb-2">
              سبد خرید شما خالی است
            </h1>
            <p className="text-[13px] md:text-sm text-cafe-muted mb-6 leading-[1.8]">
              برای تسویه حساب، ابتدا باید محصولی به سبد اضافه کنید.
            </p>
            <Link
              href="/#coffee"
              className="inline-flex items-center gap-2 px-5 py-3 bg-cafe-rose text-cafe-card rounded-[12px] text-[13px] font-bold hover:bg-cafe-rose-dark transition"
            >
              بازگشت به منو
            </Link>
          </div>
        </main>
      </div>
    )
  }

  // Calculations
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const tax = Math.round(subtotal * TAX_RATE)
  const loyaltyDiscount = useLoyalty
    ? Math.min(paymentData?.loyalty.maxDiscount ?? 24000, subtotal)
    : 0
  const total = Math.max(0, subtotal + tax - loyaltyDiscount + tip)

  const maskedPhone = userPhone
    ? `${userPhone.slice(0, 4)}***${userPhone.slice(7)}`
    : ''

  const handlePay = () => {
    showToast('در حال انتقال به درگاه پرداخت...')
    // TODO: router.push('/payment-result') وقتی صفحه‌ش ساخته شد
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

      <CheckoutHeader
        title="تسویه حساب و پرداخت"
        branch={`میز ${currentTable} • شعبه ${currentBranch}`}
      />

      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-5 md:gap-7 items-start">
          {/* Left column */}
          <div className="flex flex-col gap-4 md:gap-5">
            {/* Account + Delivery Mode */}
            <section className="rounded-[24px] border border-cafe-line-soft bg-cafe-card p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
              <div>
                <b className="block text-[13px] md:text-[14px] mb-1 text-cafe-ink">
                  حساب تأییدشده:{' '}
                  <span dir="ltr" className="text-cafe-rose tabular-nums">
                    {maskedPhone}
                  </span>
                </b>
                <small className="text-[11px] md:text-[12px] text-cafe-muted">
                  {paymentData?.loyalty.points
                    ? `${toFa(paymentData.loyalty.points)} امتیاز باشگاه مشتریان کافه آورا فعال است`
                    : 'امتیاز باشگاه مشتریان فعال است'}
                </small>
              </div>

              <div className="inline-grid grid-cols-2 p-1 bg-cafe-bg border border-cafe-line gap-1 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('table')}
                  className={`px-3 py-2 text-[11px] font-semibold border-0 cursor-pointer whitespace-nowrap transition min-h-[40px] ${
                    deliveryMode === 'table'
                      ? 'bg-cafe-rose text-cafe-card shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                      : 'bg-transparent text-cafe-muted'
                  }`}
                >
                  سرو در میز {currentTable}
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode('pickup')}
                  className={`px-3 py-2 text-[11px] font-semibold border-0 cursor-pointer whitespace-nowrap transition min-h-[40px] ${
                    deliveryMode === 'pickup'
                      ? 'bg-cafe-rose text-cafe-card shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                      : 'bg-transparent text-cafe-muted'
                  }`}
                >
                  تحویل از بار
                </button>
              </div>
            </section>

            {/* Payment Methods */}
            <section className="rounded-[24px] border border-cafe-line-soft bg-cafe-card p-4 md:p-5 flex flex-col gap-3 md:gap-4">
              <h2 className="text-[15px] md:text-[16px] font-bold text-cafe-ink">
                روش پرداخت
              </h2>

              {/* Online */}
              <div
                onClick={() => setPaymentMethod('online')}
                className={`border rounded-[16px] p-3.5 md:p-4 cursor-pointer flex flex-col gap-2.5 transition ${
                  paymentMethod === 'online'
                    ? 'border-cafe-rose bg-cafe-rose-soft shadow-[0_4px_14px_rgba(140,63,69,0.14)]'
                    : 'border-cafe-line bg-cafe-bg'
                }`}
              >
                <div className="flex justify-between items-center gap-3">
                  <div>
                    <b className="block text-[13px] md:text-[14px] text-cafe-ink mb-1">
                      پرداخت آنلاین از طریق درگاه بانکی
                    </b>
                    <small className="text-[11px] md:text-[12px] text-cafe-muted">
                      پشتیبانی از تمام کارت‌های عضو شبکه شتاب با تأیید آنی
                    </small>
                  </div>
                  <span
                    className={`w-[18px] h-[18px] rounded-full border-2 grid place-items-center flex-shrink-0 ${
                      paymentMethod === 'online'
                        ? 'border-cafe-rose'
                        : 'border-cafe-muted'
                    }`}
                  >
                    {paymentMethod === 'online' && (
                      <span className="w-2 h-2 rounded-full bg-cafe-rose" />
                    )}
                  </span>
                </div>

                {paymentMethod === 'online' && paymentData && (
                  <div
                    className="grid grid-cols-3 gap-2 pt-2.5 border-t border-cafe-line-soft"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {paymentData.gateways.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGateway(g.id)}
                        className={`p-2 rounded-[10px] border text-[10px] md:text-[11px] cursor-pointer transition ${
                          gateway === g.id
                            ? 'border-cafe-rose bg-cafe-rose-soft text-cafe-rose font-bold'
                            : 'border-cafe-line bg-cafe-card text-cafe-muted'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Wallet */}
              {paymentData?.wallet && (
                <div
                  onClick={() => setPaymentMethod('wallet')}
                  className={`border rounded-[16px] p-3.5 md:p-4 cursor-pointer flex flex-col gap-2.5 transition ${
                    paymentMethod === 'wallet'
                      ? 'border-cafe-rose bg-cafe-rose-soft shadow-[0_4px_14px_rgba(140,63,69,0.14)]'
                      : 'border-cafe-line bg-cafe-bg'
                  }`}
                >
                  <div className="flex justify-between items-center gap-3">
                    <div>
                      <b className="block text-[13px] md:text-[14px] text-cafe-ink mb-1">
                        کیف پول کافه آورا
                      </b>
                      <small className="text-[11px] md:text-[12px] text-cafe-rose tabular-nums">
                        موجودی فعلی: {toFa(paymentData.wallet.balance)} تومان — پرداخت فوری
                      </small>
                    </div>
                    <span
                      className={`w-[18px] h-[18px] rounded-full border-2 grid place-items-center flex-shrink-0 ${
                        paymentMethod === 'wallet'
                          ? 'border-cafe-rose'
                          : 'border-cafe-muted'
                      }`}
                    >
                      {paymentMethod === 'wallet' && (
                        <span className="w-2 h-2 rounded-full bg-cafe-rose" />
                      )}
                    </span>
                  </div>
                </div>
              )}

              {/* POS */}
              <div
                onClick={() => setPaymentMethod('pos')}
                className={`border rounded-[16px] p-3.5 md:p-4 cursor-pointer flex flex-col gap-2.5 transition ${
                  paymentMethod === 'pos'
                    ? 'border-cafe-rose bg-cafe-rose-soft shadow-[0_4px_14px_rgba(140,63,69,0.14)]'
                    : 'border-cafe-line bg-cafe-bg'
                }`}
              >
                <div className="flex justify-between items-center gap-3">
                  <div>
                    <b className="block text-[13px] md:text-[14px] text-cafe-ink mb-1">
                      پرداخت با کارت‌خوان سیار روی میز
                    </b>
                    <small className="text-[11px] md:text-[12px] text-cafe-muted">
                      همکار ما دستگاه کارت‌خوان را همراه سفارش به میز {currentTable} می‌آورد
                    </small>
                  </div>
                  <span
                    className={`w-[18px] h-[18px] rounded-full border-2 grid place-items-center flex-shrink-0 ${
                      paymentMethod === 'pos'
                        ? 'border-cafe-rose'
                        : 'border-cafe-muted'
                    }`}
                  >
                    {paymentMethod === 'pos' && (
                      <span className="w-2 h-2 rounded-full bg-cafe-rose" />
                    )}
                  </span>
                </div>
              </div>
            </section>

            {/* Loyalty + Tip */}
            <section className="rounded-[24px] border border-cafe-line-soft bg-cafe-card p-4 md:p-5 flex flex-col gap-3 md:gap-4">
              {paymentData?.loyalty && (
                <div className="flex justify-between items-center gap-3">
                  <div>
                    <b className="block text-[13px] md:text-[14px] text-cafe-ink mb-1">
                      کسر از امتیاز باشگاه مشتریان
                    </b>
                    <small className="text-[11px] md:text-[12px] text-cafe-muted tabular-nums">
                      استفاده از {toFa(paymentData.loyalty.points)} امتیاز برای دریافت{' '}
                      {toFa(paymentData.loyalty.maxDiscount)} تومان تخفیف مستقیم
                    </small>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUseLoyalty((v) => !v)}
                    aria-pressed={useLoyalty}
                    className={`w-12 h-7 rounded-full border p-0.5 cursor-pointer flex items-center transition ${
                      useLoyalty
                        ? 'bg-cafe-rose border-cafe-rose justify-start'
                        : 'bg-cafe-bg border-cafe-line justify-end'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full ${
                        useLoyalty ? 'bg-cafe-card' : 'bg-cafe-muted'
                      }`}
                    />
                  </button>
                </div>
              )}

              <div className="pt-3 border-t border-cafe-line-soft flex flex-col gap-2">
                <span className="text-[12px] font-semibold text-cafe-espresso2">
                  انعام اختیاری باریستا
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIP_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTip(opt.value)}
                      className={`p-2 md:p-2.5 rounded-[12px] border text-[11px] md:text-[12px] font-semibold cursor-pointer transition tabular-nums ${
                        tip === opt.value
                          ? 'bg-cafe-rose text-cafe-card border-cafe-rose'
                          : 'bg-cafe-bg border-cafe-line text-cafe-muted hover:border-cafe-rose'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right sticky summary */}
          <aside className="lg:sticky lg:top-24 rounded-[24px] border border-cafe-line-strong bg-cafe-card p-4 md:p-5 flex flex-col gap-3 md:gap-4 shadow-[0_10px_28px_rgba(45,33,28,0.08)]">
            <div className="flex justify-between items-center">
              <h2 className="text-[15px] md:text-[16px] font-bold text-cafe-ink">
                خلاصه سفارش
              </h2>
              <span className="text-[11px] text-cafe-rose">
                آماده‌سازی ~۱۲ دقیقه
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {cart.map((item, idx) => (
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

            <div className="flex flex-col gap-2 pt-1">
              <div className="flex justify-between text-[12px] text-cafe-muted">
                <span>جمع کل سفارش</span>
                <span className="tabular-nums">{toFa(subtotal)} تومان</span>
              </div>
              {loyaltyDiscount > 0 && (
                <div className="flex justify-between text-[12px] text-cafe-rose">
                  <span>تخفیف باشگاه مشتریان</span>
                  <span className="tabular-nums">
                    -{toFa(loyaltyDiscount)} تومان
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[12px] text-cafe-muted">
                <span>مالیات بر ارزش افزوده (۹٪)</span>
                <span className="tabular-nums">{toFa(tax)} تومان</span>
              </div>
              {tip > 0 && (
                <div className="flex justify-between text-[12px] text-cafe-espresso2">
                  <span>انعام باریستا</span>
                  <span className="tabular-nums">{toFa(tip)} تومان</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-2.5 border-t border-cafe-line-soft">
                <span className="text-[14px] md:text-[16px] font-bold text-cafe-ink">
                  مبلغ قابل پرداخت
                </span>
                <span className="text-[14px] md:text-[16px] font-bold text-cafe-rose tabular-nums">
                  {toFa(total)} تومان
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePay}
              className="w-full h-12 bg-cafe-rose text-cafe-card text-[13px] font-bold rounded-[12px] hover:bg-cafe-rose-dark transition shadow-[0_8px_22px_rgba(140,63,69,0.24)] flex items-center justify-center min-h-[48px]"
            >
              پرداخت و ثبت نهایی سفارش
            </button>

            <p className="text-[10px] text-cafe-muted text-center">
              تراکنش امن بانکی تحت شبکه شاپرک
            </p>
          </aside>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه فرشته
      </footer>
    </div>
  )
}

function CheckoutHeader({
  title,
  branch,
}: {
  title: string
  branch?: string
}) {
  return (
    <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line-strong">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-4">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          <span className="hidden sm:inline">بازگشت به سبد خرید</span>
          <span className="sm:hidden">بازگشت</span>
        </Link>

        <span className="text-[14px] md:text-[15px] font-extrabold text-cafe-ink flex items-center gap-2">
          <span className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] md:text-[13px]">
            ☕
          </span>
          <span className="hidden sm:inline">{title}</span>
          <span className="sm:hidden">پرداخت</span>
        </span>

        {branch ? (
          <span className="hidden md:inline-block px-3 py-1.5 border border-cafe-line-strong bg-cafe-card text-cafe-rose text-[11px] font-semibold rounded-full tabular-nums shrink-0">
            {branch}
          </span>
        ) : (
          <span className="w-20 shrink-0" aria-hidden="true" />
        )}
        {branch && <span className="md:hidden w-7 shrink-0" aria-hidden="true" />}
      </div>
    </header>
  )
}