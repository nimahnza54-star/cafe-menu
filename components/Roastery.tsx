import { IMG } from '@/lib/data'

const FACTS = [
  { icon: '☕', title: '۱۸ خاستگاه', desc: 'دانه‌های دست‌چین از مزارع تخصصی جهان.' },
  { icon: '♨', title: 'دسته‌های کوچک', desc: 'برشته‌کاری تازه با دقت در تک‌تک جزئیات.' },
  { icon: '✳', title: '۱۵ آیتم فعال', desc: 'نوشیدنی، دمنوش، شیرینی و غذای تازه.' },
  { icon: '⌂', title: '۳ شعبه کافه', desc: 'فرشته، الهیه و شهرک غرب.' },
]

export default function Roastery() {
  return (
    <section className="bg-cafe-bg2 border-y border-cafe-line py-[92px] reveal" id="roastery">
      <div className="wrap grid grid-cols-2 gap-[7vw] items-center">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">پشت هر فنجان عالی</div>
          <h2 className="text-[clamp(36px,3.2vw,46px)] leading-[1.15] font-bold text-cafe-ink">
            رُستری<br />آورا.
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-[26px] mt-[30px]">
            {FACTS.map((f, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="w-[38px] h-[38px] border border-cafe-line-strong rounded-full bg-cafe-card grid place-items-center text-cafe-rose flex-shrink-0 text-sm">
                  {f.icon}
                </span>
                <div>
                  <b className="text-[15px] block text-cafe-ink">{f.title}</b>
                  <small className="text-[11px] text-cafe-muted leading-[1.7] block mt-1">{f.desc}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-[390px] relative border border-cafe-line-soft shadow-[0_12px_28px_rgba(45,33,28,0.1)]">
          <img src={IMG.cafeSnow} alt="فضای رُستری و کافه آورا در زمستان" className="w-full h-full object-cover brightness-[.95] saturate-[.94]" />
          <div className="absolute inset-3 border border-cafe-card/55 pointer-events-none" />
        </div>
      </div>
    </section>
  )
}