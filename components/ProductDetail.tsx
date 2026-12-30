'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import type { CartItem } from '@/lib/types'

interface ProductDetailProps {
  productId: number
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const {
    products, productOptions, loading, error,
    addToCart, favorites, toggleFav, showToast, openModal, cart,
  } = useApp()

  const [sizeId, setSizeId] = useState<string>('medium')
  const [milkId, setMilkId] = useState<string>('whole')
  const [sweetnessId, setSweetnessId] = useState<string>('low')
  const [tempId, setTempId] = useState<string>('hot')
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set())
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')

  const product = products.find(p => p.id === productId)

  if (loading) return <LoadingSkeleton />
  if (error || !product || !productOptions) return <NotFoundState />

  const size = productOptions.sizes.find(s => s.id === sizeId)
  const milk = productOptions.milks.find(m => m.id === milkId)
  const sweetness = productOptions.sweetness.find(s => s.id === sweetnessId)
  const temperature = productOptions.temperature.find(t => t.id === tempId)

  const addonsTotal = Array.from(selectedAddons).reduce((sum, id) => {
    const a = productOptions.addons.find(x => x.id === id)
    return sum + (a?.extra || 0)
  }, 0)

  const unitPrice = product.price + (size?.extra || 0) + (milk?.extra || 0) + addonsTotal
  const totalPrice = unitPrice * qty
  const isFav = favorites.has(product.id)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleAddToCart = () => {
    if (!product.available) return
    const parts = [
      size?.label,
      milk && milk.id !== productOptions.milks[0]?.id ? milk.label : null,
      sweetness && sweetness.id !== productOptions.sweetness[0]?.id ? sweetness.label : null,
      temperature && temperature.id !== productOptions.temperature[0]?.id ? temperature.label : null,
      ...Array.from(selectedAddons).map(id =>
        productOptions.addons.find(a => a.id === id)?.label
      ),
      note,
    ].filter(Boolean) as string[]
    const item: CartItem = {
  id: product.id,
  name: product.name,
  price: unitPrice,
  qty,
  note: parts.join(' • '),
  img: product.img,
}
addToCart(item)
    addToCart(item)
    showToast(`${toFa(qty)} عدد ${product.name} به سبد اضافه شد`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(140,63,69,0.06), transparent 50%), radial-gradient(ellipse at bottom left, rgba(86,57,45,0.05), transparent 50%)',
        }}
      />

      {/* Custom Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/75 backdrop-blur-xl border-b border-cafe-line-soft/35">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-3 md:gap-6">
          <div className="flex items-center gap-2 md:gap-4 min-w-0">
            <Link
              href="/#coffee"
              className="inline-flex items-center gap-1 px-3 md:px-4 py-2 rounded-full bg-cafe-photo/70 backdrop-blur-md border border-cafe-rose/45 text-cafe-rose hover:bg-cafe-photo transition-colors text-[11px] md:text-[12px] font-semibold whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px] md:text-[18px]">arrow_forward</span>
              <span className="hidden sm:inline">بازگشت به منو</span>
            </Link>
            <div className="flex items-center gap-1 text-cafe-muted min-w-0">
              <span className="font-body text-[12px] md:text-[14px] hidden md:inline whitespace-nowrap">
                {product.catTitle}
              </span>
              <span className="material-symbols-outlined text-[16px] hidden md:inline">chevron_left</span>
              <span className="font-title text-[13px] md:text-[16px] font-semibold text-cafe-ink truncate">
                {product.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openModal('cart-modal')}
              className="inline-flex items-center gap-1 px-3 md:px-4 py-2 rounded-full bg-cafe-photo/70 backdrop-blur-md border border-cafe-line-soft/45 text-cafe-espresso2 hover:border-cafe-rose/55 transition-colors text-[11px] md:text-[12px] font-semibold"
            >
              <span className="material-symbols-outlined text-[16px] md:text-[18px]">shopping_bag</span>
              <span className="hidden sm:inline">سبد</span>
              {cartCount > 0 && (
                <b className="bg-cafe-rose text-cafe-card px-1.5 py-px rounded-full text-[10px] tabular-nums">
                  {toFa(cartCount)}
                </b>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleFav(product.id)}
              aria-pressed={isFav}
              className="inline-flex items-center gap-1 px-3 md:px-4 py-2 rounded-full bg-cafe-photo/70 backdrop-blur-md border border-cafe-line-strong/45 text-cafe-rose hover:shadow-[0_0_16px_rgba(140,63,69,0.18)] transition-colors text-[11px] md:text-[12px] font-semibold"
            >
              <span
                className="material-symbols-outlined text-[16px] md:text-[18px]"
                style={{ fontVariationSettings: isFav ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
              <span className="hidden md:inline">ذخیره</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main 12-col grid */}
      <main className="relative z-[1] max-w-[1200px] w-full mx-auto px-4 md:px-6 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* Right column: Image + Nutrition */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4 md:gap-6">
          <section className="relative rounded-[24px] overflow-hidden border border-cafe-line-strong/50 shadow-[0_0_36px_rgba(140,63,69,0.18)] bg-cafe-card">
            <div className="relative h-[260px] sm:h-[340px] md:h-[400px] w-full bg-cafe-photo">
              <img
                src={product.img}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-card via-cafe-card/35 to-transparent pointer-events-none" />

              {/* Top badges */}
              <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2 flex-wrap">
                {product.detailBadge || product.tag ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cafe-card/75 backdrop-blur-md border border-cafe-line-soft/55 text-cafe-espresso2 text-[11px] md:text-[12px] font-semibold">
                    <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                    {product.detailBadge || product.tag}
                  </span>
                ) : <span />}
                {product.rating && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cafe-card/75 backdrop-blur-md border border-cafe-rose/50 text-cafe-rose text-[11px] md:text-[12px] font-semibold tabular-nums">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    {toFa(product.rating)} ({toFa(product.reviewCount || 0)} نظر)
                  </span>
                )}
              </div>

              {/* Bottom glass caption */}
              <div className="absolute bottom-4 right-4 left-4 p-3 md:p-4 rounded-[24px] bg-cafe-card/75 backdrop-blur-xl border border-cafe-line-strong/40 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] md:text-[12px] font-semibold text-cafe-muted">زمان آماده‌سازی</span>
                  <span className="text-[14px] md:text-[16px] font-bold text-cafe-ink tabular-nums">
                    {product.prepTime ? `${toFa(product.prepTime)} دقیقه` : '—'}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[11px] md:text-[12px] font-semibold text-cafe-muted">قیمت پایه</span>
                  <span className="text-[16px] md:text-[18px] font-bold text-cafe-rose tabular-nums">
                    {toFa(product.price)} تومان
                  </span>
                </div>
              </div>
            </div>
          </section>

          {product.longDescription && (
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/65 backdrop-blur-xl border border-cafe-line-soft/35 flex flex-col gap-3 md:gap-4">
              <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">ترکیبات و ارزش غذایی</h2>
              <p className="text-[13px] md:text-[14px] leading-[1.85] text-cafe-muted">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {product.calories && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cafe-photo/80 border border-cafe-rose/40 text-cafe-rose text-[11px] md:text-[12px] font-semibold tabular-nums">
                    <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                    {toFa(product.calories)} کالری
                  </span>
                )}
                {product.caffeine && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cafe-photo/80 border border-cafe-line-soft/40 text-cafe-espresso2 text-[11px] md:text-[12px] font-semibold">
                    <span className="material-symbols-outlined text-[16px]">bolt</span>
                    {caffeineLabel(product.caffeine)}
                  </span>
                )}
                {product.hasPlantMilk && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cafe-photo/80 border border-cafe-line-soft/60 text-cafe-muted text-[11px] md:text-[12px] font-semibold">
                    <span className="material-symbols-outlined text-[16px]">eco</span>
                    گزینه شیر گیاهی
                  </span>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Left column: Details + Options */}
        <div className="lg:col-span-7 flex flex-col gap-4 md:gap-6">
          <section className="flex flex-col gap-1.5">
            <h1 className="text-[28px] sm:text-[32px] md:text-[38px] font-extrabold leading-[1.15] md:leading-[1.2] text-cafe-ink drop-shadow-[0_2px_12px_rgba(140,63,69,0.18)]">
              {product.name}
            </h1>
            <p className="text-[14px] md:text-[16px] leading-[1.7] text-cafe-muted">
              سفارش خود را دقیقاً مطابق سلیقه شبانه‌تان تنظیم کنید و به سبد بیفزایید.
            </p>
          </section>

          {/* Size */}
          <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/65 backdrop-blur-xl border border-cafe-line-strong/35 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">۱. انتخاب اندازه سرو</h2>
              <span className="text-[11px] md:text-[12px] font-semibold px-2 py-0.5 rounded-full bg-cafe-rose/20 text-cafe-rose border border-cafe-line-strong/40">
                الزامی
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
              {productOptions.sizes.map(s => {
                const active = sizeId === s.id
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeId(s.id)}
                    className={`flex flex-col items-start gap-1 p-3 md:p-4 rounded-[16px] text-right transition-colors ${
                      active
                        ? 'bg-cafe-rose text-cafe-card shadow-[0_0_16px_rgba(140,63,69,0.18)]'
                        : 'bg-cafe-photo/70 border border-cafe-line-soft/60 text-cafe-ink hover:border-cafe-line-strong/55'
                    }`}
                  >
                    <span className="text-[14px] md:text-[16px] font-bold">{s.label}</span>
                    <span className={`text-[11px] md:text-[12px] font-semibold tabular-nums ${active ? '' : 'text-cafe-rose'}`}>
                      {s.note}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Milk */}
          <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/65 backdrop-blur-xl border border-cafe-line-soft/35 flex flex-col gap-3 md:gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">۲. نوع شیر</h2>
              <span className="text-[11px] md:text-[12px] font-semibold text-cafe-espresso2">انتخاب یک گزینه</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {productOptions.milks.map(m => {
                const active = milkId === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMilkId(m.id)}
                    className={`flex items-center justify-between p-3 md:p-4 rounded-[16px] text-right transition-colors ${
                      active
                        ? 'bg-cafe-rose-soft/75 border border-cafe-line-soft/60 text-cafe-espresso2'
                        : 'bg-cafe-photo/70 border border-cafe-line-soft/60 text-cafe-ink hover:border-cafe-line-soft/55'
                    }`}
                  >
                    <span className="text-[13px] md:text-[14px] font-bold">{m.label}</span>
                    <span className={`text-[11px] md:text-[12px] font-semibold tabular-nums ${active ? 'text-cafe-espresso2' : 'text-cafe-rose'}`}>
                      {m.note}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Sweetness + Temp | Addons */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/65 backdrop-blur-xl border border-cafe-rose/35 flex flex-col gap-3 md:gap-4">
              <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">۳. شیرینی و دما</h2>
              <div className="flex flex-wrap gap-2">
                {productOptions.sweetness.map(s => {
                  const active = sweetnessId === s.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSweetnessId(s.id)}
                      className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition-colors ${
                        active
                          ? 'bg-cafe-rose text-cafe-card shadow-[0_0_12px_rgba(140,63,69,0.16)]'
                          : 'bg-cafe-photo/70 border border-cafe-line-soft/60 text-cafe-muted hover:border-cafe-line-soft/55'
                      }`}
                    >
                      {s.label}
                    </button>
                  )
                })}
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-cafe-line-soft/40">
                {productOptions.temperature.map(t => {
                  const active = tempId === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTempId(t.id)}
                      className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition-colors ${
                        active
                          ? 'bg-cafe-rose text-cafe-card'
                          : 'bg-cafe-photo/70 border border-cafe-line-soft/60 text-cafe-muted hover:border-cafe-line-soft/55'
                      }`}
                    >
                      {t.label}
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/65 backdrop-blur-xl border border-cafe-line-strong/35 flex flex-col gap-2">
              <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">۴. افزودنی‌های ویژه</h2>
              {productOptions.addons.map(a => {
                const active = selectedAddons.has(a.id)
                return (
                  <label
                    key={a.id}
                    className={`flex items-center justify-between p-2 rounded-[16px] cursor-pointer transition-colors ${
                      active
                        ? 'bg-cafe-rose-soft/75 border border-cafe-rose/40'
                        : 'bg-cafe-card/70 border border-cafe-line-soft/50 hover:border-cafe-line-strong/50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggleAddon(a.id)}
                        className="rounded border-cafe-line-strong/60 bg-cafe-photo text-cafe-rose focus:ring-0"
                      />
                      <span className="text-[13px] md:text-[14px] text-cafe-ink">{a.label}</span>
                    </span>
                    <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose tabular-nums">
                      +{toFa(a.extra)}
                    </span>
                  </label>
                )
              })}
            </section>
          </div>

          {/* Note + Action Bar */}
          <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card/75 backdrop-blur-xl border border-cafe-line-strong/45 shadow-[0_0_28px_rgba(140,63,69,0.06)] flex flex-col gap-3 md:gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="barista-note" className="text-[12px] md:text-[14px] font-semibold text-cafe-ink">
                یادداشت برای باریستا (اختیاری)
              </label>
              <input
                id="barista-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="مثلاً دمای ملایم‌تر، فوم کمتر یا سرو در لیوان بیرون‌بر..."
                className="w-full rounded-[12px] bg-cafe-card/80 border border-cafe-line-soft/60 px-3 md:px-4 py-2 text-[13px] md:text-[14px] text-cafe-ink outline-none focus:border-cafe-line-strong placeholder:text-cafe-muted"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 md:gap-4 pt-3 border-t border-cafe-line-soft/40">
              <div className="flex items-center gap-2 bg-cafe-photo/80 border border-cafe-line-soft/40 rounded-[16px] px-2 py-1 self-start">
                <button
                  type="button"
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  aria-label="کاهش تعداد"
                  className="w-9 h-9 rounded-full bg-cafe-card text-cafe-ink flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[18px]">remove</span>
                </button>
                <span className="text-[14px] md:text-[16px] font-bold text-cafe-ink tabular-nums px-2 min-w-[28px] text-center">
                  {toFa(qty)}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(q => q + 1)}
                  aria-label="افزایش تعداد"
                  className="w-9 h-9 rounded-full bg-cafe-card text-cafe-rose flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.available}
                className="flex-1 min-h-12 px-4 md:px-8 py-2 rounded-[16px] bg-cafe-rose text-cafe-card shadow-[0_0_24px_rgba(140,63,69,0.18)] hover:bg-cafe-rose-dark flex items-center justify-between gap-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-[13px] md:text-[14px] font-bold">
                  {product.available ? 'افزودن به سبد خرید' : 'ناموجود'}
                </span>
                <span className="text-[14px] md:text-[16px] font-bold tabular-nums">
                  {toFa(totalPrice)} تومان
                </span>
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

function caffeineLabel(level: 'high' | 'medium' | 'low' | 'none'): string {
  switch (level) {
    case 'high': return 'کافئین بالا'
    case 'medium': return 'کافئین متوسط'
    case 'low': return 'کافئین کم'
    case 'none': return 'بدون کافئین'
  }
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
      <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
    </div>
  )
}

function NotFoundState() {
  return (
    <div className="min-h-screen bg-cafe-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold text-cafe-ink mb-3">محصول پیدا نشد</h1>
        <p className="text-sm text-cafe-muted mb-6">
          ممکن است این محصول حذف شده باشد یا آدرس اشتباه باشد.
        </p>
        <Link
          href="/#coffee"
          className="inline-flex items-center gap-2 px-5 py-3 bg-cafe-rose text-cafe-card rounded-[16px] text-[13px] font-bold hover:bg-cafe-rose-dark transition"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          بازگشت به منو
        </Link>
      </div>
    </div>
  )
}