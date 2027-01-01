'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import { getFavorites, type FavoriteItem } from '@/lib/api/favorites'
import { readLS, writeLS } from '@/lib/storage'

function isFavoriteItem(v: unknown): v is FavoriteItem {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (
    typeof o.id === 'number' &&
    typeof o.name === 'string' &&
    typeof o.savedSettings === 'string' &&
    typeof o.price === 'number' &&
    typeof o.img === 'string'
  )
}

export default function FavoritesPage() {
  const { addToCart, showToast, currentBranch } = useApp()
  const [items, setItems] = useState<FavoriteItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Prefer the locally-persisted list when it is non-empty.
    const saved = readLS<unknown>('aura_favorites_page', null)
    if (saved && typeof saved === 'object') {
      const s = saved as Record<string, unknown>
      if (Array.isArray(s.items)) {
        const valid = s.items.filter(isFavoriteItem)
        if (valid.length) {
          setItems(valid)
          setLoading(false)
          return
        }
      }
    }
    getFavorites()
      .then((data) => setItems(data.items))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleRemove = (id: number) => {
    const next = items.filter((i) => i.id !== id)
    setItems(next)
    writeLS('aura_favorites_page', { items: next })
    showToast('از علاقه‌مندی‌ها حذف شد')
  }

  // Note: mock favorite ids (101–104) differ from product ids (1–15).
  // Kept as-is for the demo; images come from item.img / getImg fallback.
  const handleAdd = (item: FavoriteItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
      note: item.savedSettings,
      img: item.img,
    })
    showToast(`«${item.name}» به سبد خرید اضافه شد`)
  }

  const handleAddAll = () => {
    items.forEach((item) => {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        qty: 1,
        note: item.savedSettings,
        img: item.img,
      })
    })
    showToast(`${toFa(items.length)} آیتم محبوب به سبد خرید اضافه شد`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background */}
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

          <h1 className="text-[14px] md:text-[16px] font-bold text-cafe-ink hidden md:block">
            علاقه‌مندی‌ها و نوشیدنی‌های محبوب
          </h1>
          <h1 className="text-[14px] font-bold text-cafe-ink md:hidden">علاقه‌مندی‌ها</h1>

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleAddAll}
              className="px-3 md:px-4 py-2 rounded-full bg-cafe-rose text-cafe-card text-[11px] md:text-[12px] font-semibold hover:bg-cafe-rose-dark transition shadow-[0_4px_14px_rgba(140,63,69,0.22)] tabular-nums shrink-0"
            >
              افزودن همه به سبد ({toFa(items.length)})
            </button>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6">
          {items.length === 0 ? (
            /* Empty state */
            <section className="max-w-lg mx-auto p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong flex flex-col items-center text-center gap-3 md:gap-4">
              <div className="w-16 h-16 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose">
                <span className="material-symbols-outlined text-[32px]">favorite_border</span>
              </div>
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                لیست علاقه‌مندی‌ها خالی است
              </h2>
              <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.8]">
                نوشیدنی‌ها و شیرینی‌های محبوبتان را از منوی کافه آورا نشانه‌گذاری کنید تا با یک کلیک سفارش دهید.
              </p>
              <Link
                href="/#coffee"
                className="px-6 md:px-8 py-2.5 md:py-3 bg-cafe-rose text-cafe-card rounded-[12px] text-[13px] md:text-[14px] font-bold hover:bg-cafe-rose-dark transition"
              >
                بازگشت به منوی کافه
              </Link>
            </section>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 items-stretch">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="p-3 md:p-4 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong hover:border-cafe-rose/70 flex flex-col justify-between gap-3 md:gap-4 transition"
                >
                  <div className="flex flex-col gap-2.5 md:gap-3">
                    <div className="relative">
                      <div className="relative w-full h-44 rounded-[12px] overflow-hidden bg-cafe-photo border border-cafe-line-strong">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label="حذف از علاقه‌مندی‌ها"
                        className="absolute top-2 left-2 w-9 h-9 rounded-full bg-cafe-card/85 backdrop-blur-md border border-cafe-line-strong flex items-center justify-center text-cafe-rose hover:border-cafe-rose transition"
                      >
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                    <h2 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">
                      {item.name}
                    </h2>
                    <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.7]">
                      تنظیم ذخیره: {item.savedSettings}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 border-t border-cafe-line-soft gap-2">
                    <span className="text-[14px] md:text-[16px] font-bold text-cafe-rose tabular-nums">
                      {toFa(item.price)} تومان
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="px-3 md:px-4 py-2 rounded-[12px] bg-cafe-rose text-cafe-card text-[11px] md:text-[12px] font-semibold hover:bg-cafe-rose-dark transition min-h-[40px]"
                    >
                      افزودن
                    </button>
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