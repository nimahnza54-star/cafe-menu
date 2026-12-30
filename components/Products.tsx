'use client'
import { useRouter } from 'next/navigation'
import { useApp } from '@/lib/context'
import { CATEGORY_LABELS } from '@/lib/data'
import { toFa } from '@/lib/utils'
import type { FilterCat } from '@/lib/types'

const CHIPS: FilterCat[] = ['all', 'espresso', 'brew', 'cold', 'tea', 'pastry', 'food', 'fav']

export default function Products() {
  const router = useRouter()
  const {
    products, loading, activeCat, setActiveCat, onlyAvailable, setOnlyAvailable,
    searchQuery, setSearchQuery, favorites, toggleFav,
    setOrderMode, orderMode, currentTable, resetFilters,
  } = useApp()

  const filtered = products.filter((item) => {
    const matchCat = activeCat === 'all' || (activeCat === 'fav' ? favorites.has(item.id) : item.cat === activeCat)
    const matchQ = !searchQuery || item.name.includes(searchQuery) || item.desc.includes(searchQuery)
    const matchAvail = !onlyAvailable || item.available
    return matchCat && matchQ && matchAvail
  })

  const allCount = products.length

  return (
    <section className="bg-cafe-bg2 border-y border-cafe-line py-12 md:py-[92px] reveal" id="coffee">
      <div className="wrap">
        <div className="flex justify-between items-end mb-5 md:mb-[38px] gap-6">
          <div>
            <div className="text-[10px] font-bold text-cafe-rose mb-2.5">منوی کامل و سفارش آنلاین</div>
            <h2 className="text-[26px] sm:text-[32px] md:text-[clamp(36px,3.2vw,46px)] leading-[1.2] md:leading-[1.15] font-bold text-cafe-ink">انتخاب، شخصی‌سازی و سفارش.</h2>
          </div>
          <p className="hidden md:block text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
            نوع سفارش را انتخاب کنید، در منو جست‌وجو کنید یا روی هر آیتم بزنید.
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-4 md:grid md:grid-cols-[auto_1fr_auto] md:gap-3.5 md:items-center md:mb-[18px]">
          <div className="inline-grid grid-cols-2 p-1 bg-cafe-card border border-cafe-line gap-1 w-full md:w-auto">
            <button
              type="button"
              className={`px-3 md:px-4 py-2 md:py-[9px] text-[11px] font-bold border-0 cursor-pointer whitespace-nowrap transition min-h-[40px] ${orderMode === 'dinein' ? 'bg-cafe-rose text-cafe-card shadow-[0_4px_12px_rgba(140,63,69,0.22)]' : 'bg-transparent text-cafe-muted'}`}
              onClick={() => setOrderMode('dinein')}
            >
              حضوری (میز {currentTable})
            </button>
            <button
              type="button"
              className={`px-3 md:px-4 py-2 md:py-[9px] text-[11px] font-bold border-0 cursor-pointer whitespace-nowrap transition min-h-[40px] ${orderMode === 'takeaway' ? 'bg-cafe-rose text-cafe-card shadow-[0_4px_12px_rgba(140,63,69,0.22)]' : 'bg-transparent text-cafe-muted'}`}
              onClick={() => setOrderMode('takeaway')}
            >
              بیرون‌بر
            </button>
          </div>

          <div className="flex gap-2 md:contents">
            <form className="flex-1 flex items-center gap-2.5 px-3.5 h-11 bg-cafe-card border border-cafe-line focus-within:border-cafe-rose focus-within:ring-[3px] focus-within:ring-cafe-rose/12 transition" role="search" onSubmit={(e) => e.preventDefault()}>
              <span className="text-cafe-rose text-sm">⌕</span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جست‌وجو..."
                aria-label="جست‌وجو در منوی کافه"
                className="w-full bg-transparent border-0 text-cafe-ink text-xs outline-none placeholder:text-cafe-muted/75"
              />
            </form>
            <button
              type="button"
              className={`h-11 px-3 md:px-3.5 border text-[10px] md:text-[11px] cursor-pointer whitespace-nowrap transition ${onlyAvailable ? 'border-cafe-rose text-cafe-rose bg-cafe-rose-soft' : 'border-cafe-line bg-cafe-card text-cafe-muted'}`}
              onClick={() => setOnlyAvailable(!onlyAvailable)}
            >
              فقط موجودها
            </button>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 md:flex-wrap md:overflow-x-visible md:pb-0 md:mb-7 [&::-webkit-scrollbar]:hidden">
          {CHIPS.map((cat) => {
            const isActive = activeCat === cat
            const label = cat === 'fav' ? `♥ علاقه‌مندی‌ها (${toFa(favorites.size)})` : cat === 'all' ? `${CATEGORY_LABELS[cat]} (${toFa(allCount)})` : CATEGORY_LABELS[cat]
            return (
              <button
                key={cat}
                type="button"
                data-cat={cat}
                className={`px-3.5 md:px-4 py-2 text-[11px] font-bold border cursor-pointer transition whitespace-nowrap min-h-[36px] ${isActive ? 'bg-cafe-rose text-cafe-card border-cafe-rose shadow-[0_4px_12px_rgba(140,63,69,0.22)]' : 'bg-cafe-card border-cafe-line text-cafe-espresso2 hover:border-cafe-rose hover:text-cafe-rose'}`}
                onClick={() => setActiveCat(cat)}
              >
                {label}
              </button>
            )
          })}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-[18px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border border-cafe-line p-2.5 md:p-3 bg-cafe-card animate-pulse">
                <div className="h-[185px] md:h-[200px] bg-cafe-bg2" />
                <div className="mt-3 h-3 w-1/3 bg-cafe-bg2 rounded" />
                <div className="mt-2 h-4 w-2/3 bg-cafe-bg2 rounded" />
                <div className="mt-2 h-3 w-full bg-cafe-bg2 rounded" />
                <div className="mt-3 pt-2.5 border-t border-cafe-line flex justify-between">
                  <div className="h-4 w-1/3 bg-cafe-bg2 rounded" />
                  <div className="h-8 w-1/3 bg-cafe-bg2 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center px-4 py-9 md:py-12 border border-cafe-line bg-cafe-card">
            <h3 className="text-base md:text-lg mb-2 text-cafe-ink">موردی پیدا نشد</h3>
            <p className="text-[11px] md:text-xs text-cafe-muted mb-3.5 md:mb-[18px]">عبارت جست‌وجو را تغییر دهید.</p>
            <button
              type="button"
              className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] min-h-[44px]"
              onClick={resetFilters}
            >
              نمایش کل منو
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-[18px]" id="menu-container">
            {filtered.map((item) => {
              const isFav = favorites.has(item.id)
              return (
                <article
                  key={item.id}
                  className={`border border-cafe-line p-2.5 md:p-3 bg-cafe-card flex flex-col shadow-[0_4px_14px_rgba(45,33,28,0.04)] transition hover:-translate-y-[3px] hover:border-cafe-rose hover:shadow-[0_12px_28px_rgba(45,33,28,0.1)] ${item.available ? '' : 'opacity-70'}`}
                >
                  <div className="relative overflow-hidden h-[185px] md:h-[200px] bg-cafe-photo">
                    <img
                      src={item.img}
                      alt={item.name}
                      className={`absolute inset-0 w-full h-full object-cover ${item.available ? 'brightness-[.96] saturate-[.96]' : 'grayscale-[.85] brightness-[.75] opacity-70'}`}
                    />
                    {item.tag && (
                      <span className="absolute top-2 left-2 z-[1] bg-cafe-card/94 border border-cafe-line-soft text-cafe-espresso2 px-2 py-1 text-[9px] md:text-[10px] font-bold">
                        {item.tag}
                      </span>
                    )}
                    <button
                      type="button"
                      className={`absolute top-2 right-2 z-[1] w-8 h-8 rounded-full border grid place-items-center cursor-pointer text-sm transition ${isFav ? 'border-cafe-rose bg-cafe-rose-soft text-cafe-rose' : 'border-cafe-line-soft bg-cafe-card text-cafe-espresso2'}`}
                      onClick={() => toggleFav(item.id)}
                      aria-label="علاقه‌مندی"
                    >
                      {isFav ? '♥' : '♡'}
                    </button>
                  </div>
                  <div className="px-1 pt-3 pb-1 flex flex-col flex-1">
                    <small className="text-cafe-rose text-[10px] font-bold">{item.catTitle}</small>
                    <h3 className="text-[15px] md:text-base font-bold my-1 text-cafe-ink">{item.name}</h3>
                    <p className="text-[11px] md:text-xs text-cafe-muted leading-[1.65] flex-1">{item.desc}</p>
                    <div className="border-t border-cafe-line mt-3 pt-2.5 flex justify-between items-center gap-2.5">
                      <b className="text-xs md:text-[13px] text-cafe-ink tabular-nums">{toFa(item.price)} تومان</b>
                      {item.available ? (
                        <button
                          type="button"
                          className="bg-transparent text-cafe-rose border border-cafe-rose px-3 py-2 text-[10px] font-bold cursor-pointer hover:bg-cafe-rose hover:text-cafe-card transition min-h-[36px]"
                          onClick={() => router.push(`/menu/${item.id}`)}
                        >
                          افزودن به سبد +
                        </button>
                      ) : (
                        <span className="text-[10px] text-cafe-muted border border-cafe-line px-2.5 py-1.5">امروز تمام شد</span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}