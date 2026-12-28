
'use client'

import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'

const STRIP = [
  { img: IMG.cafeAmbiance, label: 'اتمسفر شبانه' },
  { img: IMG.matcha, label: 'ماچا بار' },
  { img: IMG.tiramisu, label: 'شیرینی‌پزی روز' },
  { img: IMG.avocado, label: 'صبحانه و برانچ' },
]

export default function Reviews() {
  const { reviews } = useApp()

  return (
    <section className="bg-cafe-bg2 border-y border-cafe-line py-12 md:py-[92px] reveal" id="community">
      <div className="wrap">
        <div className="flex justify-between items-end mb-5 md:mb-[38px] gap-6">
          <div>
            <div className="text-[10px] font-bold text-cafe-rose mb-2.5">صدای مهمانان آورا</div>
            <h2 className="text-[26px] sm:text-[32px] md:text-[clamp(36px,3.2vw,46px)] leading-[1.2] md:leading-[1.15] font-bold text-cafe-ink">لحظه‌های شبانه در کافه.</h2>
          </div>
          <p className="hidden md:block text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
            بخشی از نظرهای مهمانان ثابت ما و قاب‌هایی از نوشیدنی‌ها.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-[18px] mb-5 md:mb-[34px]">
          {reviews.map((r, i) => (
            <div key={i} className="border border-cafe-line bg-cafe-card p-4 md:p-[22px] flex flex-col gap-2.5 md:gap-3">
              <div className="text-cafe-rose text-xs md:text-[13px] tracking-[2px]">{r.stars}</div>
              <p className="text-[11px] md:text-xs text-cafe-espresso2 leading-[1.8] flex-1">{r.text}</p>
              <div className="flex justify-between items-center border-t border-cafe-line pt-2.5 text-[10px] md:text-[11px]">
                <b className="text-cafe-ink">{r.author}</b>
                <span className="text-cafe-muted text-[10px]">{r.meta}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3.5">
          {STRIP.map((s, i) => (
            <div key={i} className="relative h-[140px] md:h-[210px] overflow-hidden border border-cafe-line-soft bg-cafe-photo">
              <img
                src={s.img}
                alt={s.label}
                className="absolute inset-0 w-full h-full object-cover brightness-[.92] saturate-[.95] transition-transform duration-700 ease-out hover:scale-[1.07]"
              />
              <span className="absolute bottom-2 md:bottom-2.5 right-2 md:right-3 z-[1] text-[9px] md:text-[10px] font-semibold text-cafe-card bg-cafe-espresso/88 px-1.5 md:px-2 py-0.5 md:py-1 border border-cafe-card/22">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
