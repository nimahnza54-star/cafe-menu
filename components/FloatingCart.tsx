'use client'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'

export default function FloatingCart() {
  const { cart, promoDiscount, openModal } = useApp()
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const finalTotal = Math.round(subtotal * (1 - promoDiscount))
  const count = cart.reduce((s, i) => s + i.qty, 0)

  if (count === 0) return null

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-gradient-to-t from-[rgba(246,241,232,0.96)] via-[rgba(246,241,232,0.96)] to-transparent">
      <button
        type="button"
        className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card font-bold text-xs border-0 cursor-pointer shadow-[0_8px_24px_rgba(140,63,69,0.3)] min-h-[48px]"
        onClick={() => openModal('cart-modal')}
      >
        <span className="flex items-center gap-2">
          <span>سبد خرید</span>
          <span className="bg-cafe-card text-cafe-rose px-2 py-0.5 text-[11px] tabular-nums">{toFa(count)}</span>
        </span>
        <span className="tabular-nums">{toFa(finalTotal)} ت</span>
      </button>
    </div>
  )
}