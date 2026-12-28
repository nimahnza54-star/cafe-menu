'use client'
import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'
import type { FilterCat } from '@/lib/types'

const CATS: { key: FilterCat; title: string; sub: string; img: string }[] = [
  { key: 'brew', title: 'دم‌آوری تخصصی', sub: 'V60 · کمکس', img: IMG.v60 },
  { key: 'espresso', title: 'اسپرسو بار', sub: 'داغ · مخملی', img: IMG.latte },
  { key: 'cold', title: 'نوشیدنی سرد', sub: 'آیس · ماچا', img: IMG.cold },
  { key: 'tea', title: 'دمنوش و چای', sub: 'آرام‌بخش · گرم', img: IMG.tea },
  { key: 'pastry', title: 'کیک و شیرینی', sub: 'پخت روزانه', img: IMG.pastry },
]

export default function Categories() {
  const { jumpToCategory } = useApp()
  return (
    <section className="wrap py-12 md:py-[92px] reveal" id="capsules">
      <div className="flex justify-between items-end mb-6 md:mb-[38px] gap-6">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">انتخاب روزانه و برشته‌کاری تازه</div>
          <h2 className="text-[26px] sm:text-[32px] md:text-[clamp(36px,3.2vw,46px)] leading-[1.2] md:leading-[1.15] font-bold text-cafe-ink">قهوه خوب، به سبک شما.</h2>
        </div>
        <p className="hidden md:block text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
          روی هر دسته‌بندی کلیک کنید تا منوی کامل آن را ببینید.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-[22px]">
        {CATS.map((c) => (
          <div key={c.key} className="text-center cursor-pointer" onClick={() => jumpToCategory(c.key)}>
            <div className="relative aspect-square rounded-full bg-cafe-bg2 overflow-hidden border-[1.5px] border-cafe-line-strong shadow-[0_8px_20px_rgba(45,33,28,0.08)] transition hover:-translate-y-1 hover:border-cafe-rose hover:shadow-[0_12px_26px_rgba(140,63,69,0.18)]">
              <img src={c.img} alt={c.title} className="absolute inset-0 w-full h-full object-cover saturate-[.96] contrast-[1.02]" />
            </div>
            <h3 className="text-xs md:text-[13px] font-bold mt-2.5 md:mt-3.5 mb-1 text-cafe-ink">{c.title}</h3>
            <small className="text-[10px] text-cafe-muted">{c.sub}</small>
          </div>
        ))}
      </div>
    </section>
  )
}