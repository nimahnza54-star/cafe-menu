import { REVIEWS, IMG } from '@/lib/data'

const STRIP = [
  { img: IMG.cafeAmbiance, label: 'اتمسفر شبانه' },
  { img: IMG.matcha, label: 'ماچا بار' },
  { img: IMG.tiramisu, label: 'شیرینی‌پزی روز' },
  { img: IMG.avocado, label: 'صبحانه و برانچ' },
]

export default function Reviews() {
  return (
    <section className="bg-cafe-bg2 border-y border-cafe-line py-[92px] reveal" id="community">
      <div className="wrap">
        <div className="flex justify-between items-end mb-[38px] gap-6">
          <div>
            <div className="text-[10px] font-bold text-cafe-rose mb-2.5">صدای مهمانان آورا</div>
            <h2 className="text-[clamp(36px,3.2vw,46px)] leading-[1.15] font-bold text-cafe-ink">لحظه‌های شبانه در کافه.</h2>
          </div>
          <p className="text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
            بخشی از نظرهای مهمانان ثابت ما و قاب‌هایی از نوشیدنی‌ها و دسرهای سرو شده در هفته اخیر.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[18px] mb-[34px]">
          {REVIEWS.map((r, i) => (
            <div key={i} className="border border-cafe-line bg-cafe-card p-[22px] flex flex-col gap-3">
              <div className="text-cafe-rose text-[13px] tracking-[2px]">{r.stars}</div>
              <p className="text-xs text-cafe-espresso2 leading-[1.9] flex-1">{r.text}</p>
              <div className="flex justify-between items-center border-t border-cafe-line pt-2.5 text-[11px]">
                <b className="text-cafe-ink">{r.author}</b>
                <span className="text-cafe-muted text-[10px]">{r.meta}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-3.5">
          {STRIP.map((s, i) => (
            <div key={i} className="relative h-[210px] overflow-hidden border border-cafe-line-soft">
              <img
                src={s.img}
                alt={s.label}
                className="w-full h-full object-cover brightness-[.92] saturate-[.95] transition-transform duration-700 ease-out hover:scale-[1.07]"
              />
              <span className="absolute bottom-2.5 right-3 text-[10px] font-semibold text-cafe-card bg-cafe-espresso/88 px-2 py-1 border border-cafe-card/22">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}