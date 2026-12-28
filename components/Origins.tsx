import { ORIGINS } from '@/lib/data'

export default function Origins() {
  return (
    <section className="wrap py-[92px] reveal" id="origins">
      <div className="flex justify-between items-end mb-[38px] gap-6">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">رُست‌لاگ هفتگی · دانه تازه</div>
          <h2 className="text-[clamp(36px,3.2vw,46px)] leading-[1.15] font-bold text-cafe-ink">تک‌خاستگاه‌های منتخب هفته.</h2>
        </div>
        <p className="text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
          دانه‌های تک‌خاستگاه هر سه‌شنبه در رُستری آورا برشته می‌شوند و هم برای سرو در کافه و هم خرید بسته‌بندی ۲۵۰ گرمی آماده هستند.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-5">
        {ORIGINS.map((o, i) => (
          <article
            key={i}
            className="border border-cafe-line bg-cafe-card p-6 flex flex-col gap-3.5 transition hover:border-cafe-rose hover:shadow-[0_10px_24px_rgba(45,33,28,0.08)]"
          >
            <div className="flex justify-between items-center text-[10px] text-cafe-rose font-bold">
              <span>{o.region}</span>
              <span>{o.altitude}</span>
            </div>
            <h3 className="text-xl font-bold text-cafe-ink">{o.name}</h3>
            <p className="text-xs text-cafe-muted leading-[1.8] flex-1">{o.desc}</p>
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] text-cafe-espresso2">
                <span>درجه برشته‌کاری</span>
                <span>{o.roastLevel}</span>
              </div>
              <div className="h-[5px] bg-cafe-bg2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cafe-espresso2 to-cafe-rose"
                  style={{ width: `${o.roastPercent}%` }}
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {o.tags.map((t, j) => (
                <span key={j} className="text-[10px] px-2 py-1 border border-cafe-line bg-cafe-bg text-cafe-espresso2">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}