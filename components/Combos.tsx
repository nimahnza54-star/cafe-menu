'use client'
import { useApp } from '@/lib/context'
import { COMBOS } from '@/lib/data'
import { toFa } from '@/lib/utils'

export default function Combos() {
  const { addComboToCart } = useApp()
  return (
    <section className="bg-cafe-bg2 border-y border-cafe-line py-12 md:py-[92px] reveal" id="combos">
      <div className="wrap">
        <div className="flex justify-between items-end mb-5 md:mb-[38px] gap-6">
          <div>
            <div className="text-[10px] font-bold text-cafe-rose mb-2.5">پیشنهاد ویژه سرآشپز و باریستا</div>
            <h2 className="text-[26px] sm:text-[32px] md:text-[clamp(36px,3.2vw,46px)] leading-[1.2] md:leading-[1.15] font-bold text-cafe-ink">ست‌های گرم زمستانی.</h2>
          </div>
          <p className="hidden md:block text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
            ترکیب‌های محبوب مهمانان آورا با قیمت ویژه.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-[22px]">
          {COMBOS.map((combo) => (
            <div
              key={combo.id}
              className="flex flex-col md:grid md:grid-cols-[200px_1fr] gap-3 md:gap-5 md:items-center border border-cafe-line-soft bg-cafe-card p-3.5 md:p-4 transition hover:-translate-y-[3px] hover:border-cafe-rose hover:shadow-[0_12px_28px_rgba(45,33,28,0.1)]"
            >
              <div className="relative w-full h-[170px] md:h-[190px] overflow-hidden border border-cafe-line bg-cafe-photo">
                <img
                  src={combo.img}
                  alt={combo.title}
                  className="absolute inset-0 w-full h-full object-cover brightness-[.96] saturate-[.96]"
                />
              </div>
              <div>
                <span className="inline-block px-2.5 py-1 text-[10px] font-bold bg-cafe-rose-soft border border-cafe-rose-border text-cafe-rose mb-2.5">
                  {combo.badge}
                </span>
                <h3 className="text-base md:text-[19px] font-bold text-cafe-ink mb-2">{combo.title}</h3>
                <p className="text-[11px] md:text-xs text-cafe-muted leading-[1.75] mb-3.5">{combo.desc}</p>
                <div className="flex justify-between items-center gap-3 border-t border-cafe-line pt-3 flex-wrap">
                  <div className="flex flex-col">
                    <s className="text-[10px] md:text-[11px] text-cafe-muted tabular-nums">{toFa(combo.oldPrice)} تومان</s>
                    <b className="text-sm md:text-[15px] text-cafe-ink tabular-nums">{toFa(combo.newPrice)} تومان</b>
                  </div>
                  <button
                    type="button"
                    className="px-3.5 md:px-5 py-2.5 md:py-3 text-[10px] md:text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition min-h-[40px]"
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