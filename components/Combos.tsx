'use client'
import { useApp } from '@/lib/context'
import { COMBOS } from '@/lib/data'
import { toFa } from '@/lib/utils'

export default function Combos() {
  const { addComboToCart } = useApp()
  return (
    <section className="bg-cafe-bg2 border-y border-cafe-line py-[92px] reveal" id="combos">
      <div className="wrap">
        <div className="flex justify-between items-end mb-[38px] gap-6">
          <div>
            <div className="text-[10px] font-bold text-cafe-rose mb-2.5">پیشنهاد ویژه سرآشپز و باریستا</div>
            <h2 className="text-[clamp(36px,3.2vw,46px)] leading-[1.15] font-bold text-cafe-ink">ست‌های گرم زمستانی.</h2>
          </div>
          <p className="text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
            ترکیب‌های محبوب مهمانان آورا با قیمت ویژه؛ با یک کلیک به سبد خرید اضافه کنید.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-[22px]">
          {COMBOS.map((combo) => (
            <div
              key={combo.id}
              className="grid grid-cols-[200px_1fr] gap-5 items-center border border-cafe-line-soft bg-cafe-card p-4 transition hover:-translate-y-[3px] hover:border-cafe-rose hover:shadow-[0_12px_28px_rgba(45,33,28,0.1)]"
            >
              <img
                src={combo.img}
                alt={combo.title}
                className="w-full h-[190px] object-cover border border-cafe-line brightness-[.96] saturate-[.96]"
              />
              <div>
                <span className="inline-block px-2.5 py-1 text-[10px] font-bold bg-cafe-rose-soft border border-cafe-rose-border text-cafe-rose mb-2.5">
                  {combo.badge}
                </span>
                <h3 className="text-[19px] font-bold text-cafe-ink mb-2">{combo.title}</h3>
                <p className="text-xs text-cafe-muted leading-[1.8] mb-3.5">{combo.desc}</p>
                <div className="flex justify-between items-center gap-3 border-t border-cafe-line pt-3">
                  <div className="flex flex-col">
                    <s className="text-[11px] text-cafe-muted tabular-nums">{toFa(combo.oldPrice)} تومان</s>
                    <b className="text-[15px] text-cafe-ink tabular-nums">{toFa(combo.newPrice)} تومان</b>
                  </div>
                  <button
                    type="button"
                    className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
                    onClick={() => addComboToCart(combo.cartName, combo.newPrice)}
                  >
                    افزودن پکیج ←
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}