'use client'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'

export default function Header() {
  const {
    favorites,
    cart,
    promoDiscount,
    currentBranch,
    currentTable,
    orderSubmitted,
    openModal,
    ticker,
  } = useApp()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const finalTotal = Math.round(subtotal * (1 - promoDiscount))
  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      {/* Ticker */}
      <div className="h-7 md:h-[30px] flex items-center md:justify-center gap-4 md:gap-9 px-3.5 md:px-0 bg-cafe-espresso border-b border-white/14 text-[9px] md:text-[10px] text-[#e6dcd0] whitespace-nowrap overflow-hidden relative z-[21]">
        {ticker.length > 0 ? (
          <>
            <span>☕ {ticker[0]}</span>
            <span className="hidden md:inline">{ticker[1]}</span>
            <span className="hidden md:inline">{ticker[2]}</span>
          </>
        ) : (
          <span>☕ رُستری آورا · سرو تازه در فضای کلاسیک</span>
        )}
      </div>

      {/* Header */}
      <header className="h-16 md:h-[74px] bg-cafe-bg/94 sticky top-0 z-20 border-b border-cafe-line shadow-[0_6px_24px_rgba(45,33,28,0.08)] backdrop-blur-[14px]">
        <div className="wrap h-full flex items-center justify-between gap-2">
          {/* Brand */}
          <a
            className="flex items-center gap-1.5 md:gap-2 font-extrabold text-[13px] md:text-[15px] whitespace-nowrap text-cafe-ink shrink-0"
            href="#"
          >
            <span className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] md:text-[13px]">
              ☕
            </span>
            <span className="hidden md:inline">رُستری آورا</span>
            <span className="md:hidden">آورا</span>
          </a>

          {/* Nav — desktop only */}
          <nav className="hidden md:flex gap-[18px] text-cafe-espresso2 text-xs">
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#coffee">
              منو و سفارش
            </a>
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#story">
              داستان ما
            </a>
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#roastery">
              رُستری
            </a>
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#visit">
              شعبه و تماس
            </a>
          </nav>

          {/* Tools */}
          <div className="flex items-center gap-1 md:gap-2 text-cafe-espresso2 text-[11px] shrink-0">
            {/* Branch pill */}
            <button
              type="button"
              className="px-1.5 py-1 md:px-2.5 md:py-1 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[9px] md:text-[10px] cursor-pointer whitespace-nowrap hover:border-cafe-rose transition"
              onClick={() => openModal('branch-modal')}
            >
              <span className="hidden md:inline">
                شعبه {currentBranch} • میز {currentTable} ▾
              </span>
              <span className="md:hidden">
                {currentBranch} • {currentTable}
              </span>
            </button>

            {/* Favorites */}
            <button
              type="button"
              className="h-9 px-2 md:px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink inline-flex items-center justify-center gap-1 cursor-pointer text-[10px] md:text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-w-[36px]"
              onClick={() => openModal('fav-modal')}
            >
              <span>♥</span>
              <b className="bg-cafe-rose-soft text-cafe-rose px-1 md:px-1.5 py-px text-[9px] md:text-[10px] tabular-nums">
                {toFa(favorites.size)}
              </b>
            </button>

            {/* Service — desktop only */}
            <button
              type="button"
              className="hidden md:inline-flex h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('service-modal')}
            >
              سرویس میز
            </button>

            {/* Loyalty — desktop only */}
            <button
              type="button"
              className="hidden md:inline-flex h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('loyalty-modal')}
            >
              باشگاه
            </button>

            {/* Active order — desktop only */}
            {orderSubmitted && (
              <button
                type="button"
                className="hidden md:inline-flex h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('cart-modal')}
              >
                ♨ سفارش #BM-1042
              </button>
            )}

            {/* Cart — desktop only */}
            <button
              type="button"
              className="hidden md:inline-flex h-9 border border-cafe-line-strong bg-cafe-card text-cafe-ink px-3 text-[11px] cursor-pointer items-center gap-1.5 whitespace-nowrap hover:shadow-[0_4px_14px_rgba(45,33,28,0.1)] transition"
              onClick={() => openModal('cart-modal')}
            >
              <span>سبد</span>
              <b className="bg-cafe-rose text-cafe-card px-[7px] py-px text-[10px] tabular-nums">
                {toFa(count)}
              </b>
              <span className="tabular-nums">{toFa(finalTotal)} ت</span>
            </button>

            {/* Shop — desktop only */}
            <a
              className="hidden md:inline-flex h-9 items-center bg-cafe-espresso text-cafe-card px-3.5 font-bold text-[11px] whitespace-nowrap shadow-[0_4px_14px_rgba(52,35,29,0.22)] hover:bg-cafe-espresso2 transition"
              href="#coffee"
            >
              سفارش ↗
            </a>
          </div>
        </div>
      </header>
    </>
  )
}