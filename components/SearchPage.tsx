'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import type { CategoryKey } from '@/lib/types'

const CATEGORIES: { key: 'all' | CategoryKey; label: string }[] = [
  { key: 'all', label: 'همه موارد' },
  { key: 'espresso', label: 'اسپرسو بار' },
  { key: 'brew', label: 'دم‌آوری تخصصی' },
  { key: 'cold', label: 'نوشیدنی سرد' },
  { key: 'tea', label: 'دمنوش و چای' },
  { key: 'pastry', label: 'کیک و شیرینی' },
  { key: 'food', label: 'صبحانه و غذا' },
]

const QUICK_TERMS = ['اسپرسو', 'ماچا', 'زعفران', 'کروسان', 'پنی‌نی']

export default function SearchPage() {
  const router = useRouter()
  const { products, loading, error, currentBranch } = useApp()

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCat, setActiveCat] = useState<'all' | CategoryKey>('all')
  const [decafOnly, setDecafOnly] = useState(false)
  const [veganOnly, setVeganOnly] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(true)
  const [maxPrice, setMaxPrice] = useState('all')
  const [sort, setSort] = useState<'featured' | 'asc' | 'desc'>('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let res = products.filter((item) => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false
      if (decafOnly && item.caffeine !== 'none') return false
      if (veganOnly && !item.vegan) return false
      if (inStockOnly && !item.available) return false
      if (maxPrice !== 'all' && item.price > Number(maxPrice)) return false
      if (searchQuery.trim()) {
        const q = searchQuery.trim()
        if (
          !item.name.includes(q) &&
          !item.desc.includes(q) &&
          !item.catTitle.includes(q)
        )
          return false
      }
      return true
    })

    if (sort === 'asc') res = [...res].sort((a, b) => a.price - b.price)
    if (sort === 'desc') res = [...res].sort((a, b) => b.price - a.price)

    return res
  }, [products, activeCat, decafOnly, veganOnly, inStockOnly, maxPrice, searchQuery, sort])

  const resetAll = () => {
    setSearchQuery('')
    setActiveCat('all')
    setDecafOnly(false)
    setVeganOnly(false)
    setInStockOnly(true)
    setMaxPrice('all')
    setSort('featured')
  }

  const quickTerm = (term: string) => {
    setSearchQuery(term)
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
              جست‌وجو و فیلتر پیشرفته
            </h1>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 px-3 md:px-4 py-2 rounded-full bg-cafe-photo/75 border border-cafe-line-strong/45 text-cafe-rose hover:bg-cafe-photo transition-colors text-[11px] md:text-[12px] font-semibold shrink-0"
          >
            <span className="material-symbols-outlined text-[16px] md:text-[18px]">restart_alt</span>
            <span className="hidden sm:inline">بازنشانی فیلترها</span>
          </button>
        </div>
      </header>

      {/* Main 12-col grid */}
      <main className="relative z-[1] max-w-[1200px] w-full mx-auto px-4 md:px-6 py-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 p-4 md:p-6 rounded-[24px] bg-cafe-card/70 backdrop-blur-xl border border-cafe-line-soft/40 shadow-[0_0_24px_rgba(140,63,69,0.14)]">
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden flex items-center justify-between w-full mb-3 p-2 rounded-[16px] bg-cafe-rose/10"
          >
            <span className="text-[14px] font-bold text-cafe-ink">فیلترهای هوشمند</span>
            <span className="flex items-center gap-2 text-cafe-rose text-[12px] font-semibold">
              <span className="tabular-nums">{toFa(filtered.length)} مورد</span>
              <span className="material-symbols-outlined text-[18px]">
                {filtersOpen ? 'expand_less' : 'expand_more'}
              </span>
            </span>
          </button>

          <div className={`${filtersOpen ? 'flex' : 'hidden lg:flex'} flex-col gap-4 md:gap-6`}>
            {/* Desktop header */}
            <div className="hidden lg:flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-cafe-ink">فیلترهای هوشمند</h2>
              <span className="text-[12px] font-semibold px-2 py-0.5 rounded-full bg-cafe-photo border border-cafe-rose/40 text-cafe-rose tabular-nums">
                {toFa(filtered.length)} مورد
              </span>
            </div>

            {/* Category */}
            <div className="flex flex-col gap-2">
              <span className="text-[13px] md:text-[14px] font-semibold text-cafe-ink">
                دسته‌بندی منو
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const active = activeCat === cat.key
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCat(cat.key)}
                      className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition-colors ${
                        active
                          ? 'bg-cafe-rose text-cafe-card'
                          : 'bg-cafe-photo/75 border border-cafe-line-soft/60 text-cafe-muted hover:border-cafe-line-strong/55'
                      }`}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Dietary */}
            <div className="flex flex-col gap-2 pt-2 border-t border-cafe-line-soft/40">
              <span className="text-[13px] md:text-[14px] font-semibold text-cafe-ink">
                رژیم و ویژگی‌ها
              </span>
              <div className="flex flex-col gap-1.5">
                <label className="flex items-center justify-between p-2 rounded-[16px] bg-cafe-card/75 border border-cafe-line-soft/50 cursor-pointer">
                  <span className="text-[13px] md:text-[14px] text-cafe-ink">بدون کافئین</span>
                  <input
                    type="checkbox"
                    checked={decafOnly}
                    onChange={(e) => setDecafOnly(e.target.checked)}
                    className="rounded border-cafe-line-strong/60 bg-cafe-photo text-cafe-rose focus:ring-0"
                  />
                </label>
                <label className="flex items-center justify-between p-2 rounded-[16px] bg-cafe-card/75 border border-cafe-line-soft/50 cursor-pointer">
                  <span className="text-[13px] md:text-[14px] text-cafe-ink">
                    گیاهی / مناسب وگان
                  </span>
                  <input
                    type="checkbox"
                    checked={veganOnly}
                    onChange={(e) => setVeganOnly(e.target.checked)}
                    className="rounded border-cafe-line-strong/60 bg-cafe-photo text-cafe-rose focus:ring-0"
                  />
                </label>
                <label className="flex items-center justify-between p-2 rounded-[16px] bg-cafe-card/75 border border-cafe-line-soft/50 cursor-pointer">
                  <span className="text-[13px] md:text-[14px] text-cafe-ink">
                    فقط آیتم‌های موجود
                  </span>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="rounded border-cafe-rose/60 bg-cafe-photo text-cafe-rose focus:ring-0"
                  />
                </label>
              </div>
            </div>

            {/* Price & Sort */}
            <div className="flex flex-col gap-2 pt-2 border-t border-cafe-line-soft/40">
              <label className="text-[13px] md:text-[14px] font-semibold text-cafe-ink">
                محدوده قیمت
              </label>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="rounded-[12px] bg-cafe-card/85 border border-cafe-line-soft/60 text-[13px] md:text-[14px] text-cafe-ink py-2 px-3 outline-none focus:border-cafe-line-strong"
              >
                <option value="all">همه قیمت‌ها</option>
                <option value="130000">تا ۱۳۰,۰۰۰ تومان</option>
                <option value="185000">تا ۱۸۵,۰۰۰ تومان</option>
                <option value="300000">تا ۳۰۰,۰۰۰ تومان</option>
              </select>

              <label className="text-[13px] md:text-[14px] font-semibold text-cafe-ink pt-2">
                مرتب‌سازی نتایج
              </label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as 'featured' | 'asc' | 'desc')}
                className="rounded-[12px] bg-cafe-card/85 border border-cafe-line-soft/60 text-[13px] md:text-[14px] text-cafe-ink py-2 px-3 outline-none focus:border-cafe-line-strong"
              >
                <option value="featured">پیشنهاد ویژه کافه آورا</option>
                <option value="asc">قیمت: از کم به زیاد</option>
                <option value="desc">قیمت: از زیاد به کم</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-8 flex flex-col gap-4 md:gap-6">
          {/* Search + Quick Tags */}
          <section className="flex flex-col gap-3 md:gap-4">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 w-full px-3 md:px-4 py-2 md:py-3 rounded-[16px] bg-cafe-card/85 backdrop-blur-xl border border-cafe-line-strong/50 shadow-[0_0_20px_rgba(140,63,69,0.06)]"
            >
              <span className="material-symbols-outlined text-[20px] md:text-[22px] text-cafe-rose">
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="جست‌وجو در منوی کافه آورا"
                placeholder="جست‌وجوی نام نوشیدنی، دمنوش، کیک، سالاد یا طعم..."
                className="w-full border-0 bg-transparent p-1 text-[14px] md:text-[16px] text-cafe-ink outline-none placeholder:text-cafe-muted"
              />
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] md:text-[12px] font-semibold text-cafe-muted">
                پرتکرارها:
              </span>
              {QUICK_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => quickTerm(term)}
                  className="px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-cafe-card/80 border border-cafe-line-soft/40 text-cafe-espresso2 text-[11px] md:text-[12px] font-semibold hover:border-cafe-line-strong/60 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </section>

          {/* Results */}
          {filtered.length === 0 ? (
            <section className="p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose">
                <span className="material-symbols-outlined text-[32px]">
                  search_off
                </span>
              </div>
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                محصولی با این مشخصات پیدا نشد
              </h2>
              <p className="text-[12px] md:text-[13px] text-cafe-muted">
                فیلترها را تغییر دهید یا همه محصولات کافه آورا را نمایش دهید.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-1 px-5 md:px-6 py-2.5 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-semibold hover:bg-cafe-rose-dark transition"
              >
                نمایش همه محصولات
              </button>
            </section>
          ) : (
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 items-stretch">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className={`h-full flex flex-col justify-between gap-3 md:gap-4 p-3 md:p-4 rounded-[24px] bg-cafe-card/70 backdrop-blur-xl border transition-colors ${
                    item.available
                      ? 'border-cafe-line-soft/50 hover:border-cafe-line-strong/60'
                      : 'border-cafe-line-soft/30 opacity-65'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="relative h-32 md:h-40 rounded-[12px] overflow-hidden bg-cafe-photo">
                      <img
                        src={item.img}
                        alt={item.name}
                        className={`absolute inset-0 w-full h-full object-cover ${
                          item.available ? '' : 'grayscale'
                        }`}
                      />
                      {item.tag && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-cafe-card/90 border border-cafe-line-soft/50 text-cafe-espresso2 text-[10px] md:text-[12px] font-semibold">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[14px] md:text-[16px] font-bold text-cafe-ink">
                        {item.name}
                      </h3>
                      <p className="text-[12px] md:text-[14px] text-cafe-muted leading-[1.7]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <footer className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[13px] md:text-[14px] font-bold text-cafe-rose tabular-nums">
                      {toFa(item.price)} تومان
                    </span>
                    {item.available ? (
                      <button
                        type="button"
                        onClick={() => router.push(`/menu/${item.id}`)}
                        className="inline-flex items-center gap-1 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-cafe-rose text-cafe-card text-[11px] md:text-[12px] font-semibold hover:bg-cafe-rose-dark transition"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                        افزودن
                      </button>
                    ) : (
                      <span className="text-[11px] md:text-[12px] font-semibold text-cafe-muted">
                        ناموجود
                      </span>
                    )}
                  </footer>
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