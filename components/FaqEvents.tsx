'use client'
import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'


export default function FaqEvents() {
  const { openFaqs, toggleFaq, openModal, faqs } = useApp()
  return (
    <section className="wrap py-12 md:py-[92px] reveal" id="faq">
      <div className="flex justify-between items-end mb-5 md:mb-[38px] gap-6">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">رویدادها و پاسخ سریع</div>
          <h2 className="text-[26px] sm:text-[32px] md:text-[clamp(36px,3.2vw,46px)] leading-[1.2] md:leading-[1.15] font-bold text-cafe-ink">همه‌چیز برای یک حضور راحت.</h2>
        </div>
        <p className="hidden md:block text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
          پاسخ پرسش‌های پرتکرار مهمانان.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_.9fr] gap-5 md:gap-9 items-start">
        <div className="flex flex-col gap-2 md:gap-2.5">
          {faqs.map((f, i) => {
            const open = openFaqs.includes(i)
            return (
              <div key={i} className={`border border-cafe-line bg-cafe-card ${open ? 'open' : ''}`}>
                <button
                  type="button"
                  className="w-full text-right bg-transparent border-0 px-3.5 md:px-[18px] py-3 md:py-4 text-cafe-ink text-xs md:text-[13px] font-bold flex justify-between items-center cursor-pointer gap-2"
                  onClick={() => toggleFaq(i)}
                >
                  <span className="flex-1 text-right">{f.q}</span>
                  <span className={`text-cafe-rose text-sm md:text-base transition-transform shrink-0 ${open ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`px-3.5 md:px-[18px] pb-3 md:pb-4 text-[11px] md:text-xs text-cafe-muted leading-[1.8] ${open ? 'block' : 'hidden'}`}>
                  {f.a}
                </div>
              </div>
            )
          })}
        </div>

        <aside className="border border-cafe-line-soft bg-cafe-card p-4 md:p-[26px] flex flex-col gap-3 md:gap-3.5 shadow-[0_10px_28px_rgba(45,33,28,0.08)]">
          <div className="relative h-[155px] md:h-[180px] overflow-hidden border border-cafe-line bg-cafe-photo">
            <img
              src={IMG.v60}
              alt="کارگاه کاپینگ"
              className="absolute inset-0 w-full h-full object-cover brightness-[.95]"
            />
          </div>
          <div className="text-[10px] font-bold text-cafe-rose">رویداد پیش‌رو · ظرفیت محدود</div>
          <h3 className="text-base md:text-xl text-cafe-ink font-bold">شب کاپینگ زمستانی و موسیقی آکوستیک</h3>
          <p className="text-[11px] md:text-xs text-cafe-muted leading-[1.75]">
            چشیدن ۳ تک‌خاستگاه جدید فصل به همراه هِد باریستای آورا و اجرای زنده پیانو.
          </p>
          <div className="flex justify-between text-[10px] md:text-[11px] text-cafe-espresso2 border-y border-cafe-line py-2 md:py-2.5 flex-wrap gap-2">
            <span>پنج‌شنبه · ساعت ۲۰:۳۰</span>
            <span>ورود برای اعضا رایگان</span>
          </div>
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition min-h-[44px]"
            onClick={() => openModal('reserve-modal')}
          >
            رزرو جایگاه در رویداد ←
          </button>
        </aside>
      </div>
    </section>
  )
}