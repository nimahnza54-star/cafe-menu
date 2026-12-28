'use client'
import { useApp } from '@/lib/context'
import { TICKER_ITEMS, MENU_ITEMS } from '@/lib/data'
import { toFa } from '@/lib/utils'

export default function Header() {
  const { favorites, cart, promoDiscount, currentBranch, currentTable, orderSubmitted, openModal } = useApp()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const finalTotal = Math.round(subtotal * (1 - promoDiscount))
  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <div className="h-[30px] flex items-center justify-center gap-9 bg-cafe-espresso border-b border-white/14 text-[10px] text-[#e6dcd0] whitespace-nowrap overflow-hidden relative z-[21]">
        <span>☕ {TICKER_ITEMS[0]}</span>
        <span>{TICKER_ITEMS[1]}</span>
        <span>{TICKER_ITEMS[2]}</span>
      </div>

      <header className="h-[74px] bg-cafe-bg/94 sticky top-0 z-20 border-b border-cafe-line shadow-[0_6px_24px_rgba(45,33,28,0.08)] backdrop-blur-[14px]">
        <div className="wrap h-full flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <a className="flex items-center gap-2 font-extrabold text-[15px] whitespace-nowrap text-cafe-ink" href="#">
              <span className="w-7 h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[13px]">☕</span>
              رُستری آورا
            </a>
            <button
              type="button"
              className="px-2.5 py-1 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[10px] cursor-pointer whitespace-nowrap hover:border-cafe-rose transition"
              onClick={() => openModal('branch-modal')}
            >
              شعبه {currentBranch} • میز {currentTable} ▾
            </button>
          </div>

          <nav className="flex gap-[18px] text-cafe-espresso2 text-xs">
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#coffee">منو و سفارش</a>
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#story">داستان ما</a>
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#roastery">رُستری</a>
            <a className="whitespace-nowrap hover:text-cafe-rose transition" href="#visit">شعبه و تماس</a>
          </nav>

          <div className="flex items-center gap-2 text-cafe-espresso2 text-[11px]">
            <button
              type="button"
              className="h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink inline-flex items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('fav-modal')}
            >
              ♥ علاقه‌مندی‌ها <b className="bg-cafe-rose-soft text-cafe-rose px-1.5 py-px text-[10px] tabular-nums">{toFa(favorites.size)}</b>
            </button>
            <button
              type="button"
              className="h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink inline-flex items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('service-modal')}
            >
              سرویس میز
            </button>
            <button
              type="button"
              className="h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink inline-flex items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('loyalty-modal')}
            >
              باشگاه
            </button>
            {orderSubmitted && (
              <button
                type="button"
                className="h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink inline-flex items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('cart-modal')}
              >
                ♨ سفارش #BM-1042
              </button>
            )}
            <button
              type="button"
              className="h-9 border border-cafe-line-strong bg-cafe-card text-cafe-ink px-3 text-[11px] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap hover:shadow-[0_4px_14px_rgba(45,33,28,0.1)] transition"
              onClick={() => openModal('cart-modal')}
            >
              <span>سبد</span>
              <b className="bg-cafe-rose text-cafe-card px-[7px] py-px text-[10px] tabular-nums">{toFa(count)}</b>
              <span className="tabular-nums">{toFa(finalTotal)} ت</span>
            </button>
            <a
              className="h-9 inline-flex items-center bg-cafe-espresso text-cafe-card px-3.5 font-bold text-[11px] whitespace-nowrap shadow-[0_4px_14px_rgba(52,35,29,0.22)] hover:bg-cafe-espresso2 hover:shadow-[0_6px_18px_rgba(52,35,29,0.28)] transition"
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