'use client'
import { useApp } from '@/lib/context'
import { FAQS, IMG } from '@/lib/data'

export default function FaqEvents() {
  const { openFaqs, toggleFaq, openModal } = useApp()
  return (
    <section className="wrap py-[92px] reveal" id="faq">
      <div className="flex justify-between items-end mb-[38px] gap-6">
        <div>
          <div className="text-[10px] font-bold text-cafe-rose mb-2.5">رویدادها و پاسخ سریع</div>
          <h2 className="text-[clamp(36px,3.2vw,46px)] leading-[1.15] font-bold text-cafe-ink">همه‌چیز برای یک حضور راحت.</h2>
        </div>
        <p className="text-[13px] leading-[1.9] text-cafe-muted max-w-[390px]">
          پاسخ پرسش‌های پرتکرار مهمانان درباره رزرو، وای‌فای، رُست دانه و برنامه رویدادهای هفتگی.
        </p>
      </div>
      <div className="grid grid-cols-[1.1fr_.9fr] gap-9 items-start">
        <div className="flex flex-col gap-2.5">
          {FAQS.map((f, i) => {
            const open = openFaqs.includes(i)
            return (
              <div key={i} className={`border border-cafe-line bg-cafe-card ${open ? 'open' : ''}`}>
                <button
                  type="button"
                  className="w-full text-right bg-transparent border-0 px-[18px] py-4 text-cafe-ink text-[13px] font-bold flex justify-between items-center cursor-pointer"
                  onClick={() => toggleFaq(i)}
                >
                  {f.q} <span className={`text-cafe-rose text-base transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`px-[18px] pb-4 text-xs text-cafe-muted leading-[1.9] ${open ? 'block' : 'hidden'}`}>
                  {f.a}
                </div>
              </div>
            )
          })}
        </div>

        <aside className="border border-cafe-line-soft bg-cafe-card p-[26px] flex flex-col gap-3.5 shadow-[0_10px_28px_rgba(45,33,28,0.08)]">
          <img
            src={IMG.v60}
            alt="کارگاه کاپینگ و دم‌آوری شبانه"
            className="w-full h-[180px] object-cover border border-cafe-line brightness-[.95]"
          />
          <div className="text-[10px] font-bold text-cafe-rose">رویداد پیش‌رو · ظرفیت محدود</div>
          <h3 className="text-xl text-cafe-ink font-bold">شب کاپینگ زمستانی و موسیقی آکوستیک</h3>
          <p className="text-xs text-cafe-muted leading-[1.85]">
            چشیدن ۳ تک‌خاستگاه جدید فصل به همراه هِد باریستای آورا و اجرای زنده پیانو در فضای شبانه شعبه فرشته.
          </p>
          <div className="flex justify-between text-[11px] text-cafe-espresso2 border-y border-cafe-line py-2.5">
            <span>پنج‌شنبه · ساعت ۲۰:۳۰</span>
            <span>ورود برای اعضای باشگاه رایگان</span>
          </div>
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
            onClick={() => openModal('reserve-modal')}
          >
            رزرو جایگاه در رویداد ←
          </button>
        </aside>
      </div>
    </section>
  )
}