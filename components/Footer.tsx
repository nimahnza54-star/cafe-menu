'use client'
import { useApp } from '@/lib/context'

export default function Footer() {
  const { showToast } = useApp()
  return (
    <footer className="pt-[54px] pb-7 border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px]">
      <div className="wrap">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-8 pb-[34px] border-b border-cafe-card/14 mb-[22px]">
          <div>
            <h4 className="text-cafe-card text-[13px] mb-3.5 font-bold">❄ رُستری و کافه آورا</h4>
            <p className="text-[11px] leading-[1.9] text-[#d8cbbd]">
              پناهگاه گرما و قهوه تخصصی در دل شب‌های سرد. برشته‌کاری هفتگی در دسته‌های کوچک، سرو حضوری و بیرون‌بر در سه شعبه تهران.
            </p>
          </div>
          <div>
            <h4 className="text-cafe-card text-[13px] mb-3.5 font-bold">دسترسی سریع</h4>
            <ul className="list-none flex flex-col gap-[9px]">
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#coffee">منوی کامل و سفارش</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#combos">ست‌های ویژه زمستان</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#origins">تک‌خاستگاه‌های هفته</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#faq">پرسش‌های متداول</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-cafe-card text-[13px] mb-3.5 font-bold">شعب و ساعات کاری</h4>
            <ul className="list-none flex flex-col gap-[9px]">
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#visit">شعبه فرشته · ۰۸ تا ۲۴</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#visit">شعبه الهیه · ۰۸ تا ۲۴</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#visit">شعبه شهرک غرب · ۰۹ تا ۲۴</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="tel:02122004810">تلفن: ۰۲۱-۲۲۰۰۴۸۱۰</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-cafe-card text-[13px] mb-3.5 font-bold">خبرنامه رُست هفتگی</h4>
            <p className="text-[11px] leading-[1.9] text-[#d8cbbd]">از زمان رُست دانه‌های تازه و کدهای تخفیف فصل باخبر شوید.</p>
            <form
              className="flex gap-2 mt-3"
              onSubmit={(e) => {
                e.preventDefault()
                showToast('عضویت شما در خبرنامه رُست هفتگی ثبت شد')
                ;(e.target as HTMLFormElement).reset()
              }}
            >
              <input
                type="email"
                required
                placeholder="ایمیل شما..."
                aria-label="ایمیل برای خبرنامه"
                className="flex-1 bg-cafe-card/10 border border-cafe-card/22 text-cafe-card px-3 py-2 text-[11px] outline-none placeholder:text-[#cbbcae] focus:border-cafe-rose"
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
              >
                عضویت
              </button>
            </form>
          </div>
        </div>
        <div className="flex justify-between items-center gap-5">
          <strong className="text-[#f3d2b3] text-sm">رُستری قهوه آورا</strong>
          <span>قهوه گرم · شب‌های برفی · هر روز</span>
          <span>© ۱۴۰۵ کافه و رُستری آورا</span>
        </div>
      </div>
    </footer>
  )
}