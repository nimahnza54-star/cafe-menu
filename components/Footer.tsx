'use client'
import { useApp } from '@/lib/context'
import Link from 'next/link'

export default function Footer() {
  const { showToast } = useApp()
  return (
    <footer className="pt-9 md:pt-[54px] pb-24 md:pb-7 border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[10px] md:text-[11px]">
      <div className="wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-5 md:gap-8 pb-5 md:pb-[34px] border-b border-cafe-card/14 mb-4 md:mb-[22px]">
          <div>
            <h4 className="text-cafe-card text-xs md:text-[13px] mb-2.5 md:mb-3.5 font-bold">❄ رُستری و کافه آورا</h4>
            <p className="text-[11px] leading-[1.8] text-[#d8cbbd]">
              پناهگاه گرما و قهوه تخصصی در دل شب‌های سرد. برشته‌کاری هفتگی در دسته‌های کوچک.
            </p>
          </div>
          <div>
            <h4 className="text-cafe-card text-xs md:text-[13px] mb-2.5 md:mb-3.5 font-bold">دسترسی سریع</h4>
            <ul className="list-none flex flex-col gap-2 md:gap-[9px]">
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#coffee">منوی کامل و سفارش</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#combos">ست‌های ویژه زمستان</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#origins">تک‌خاستگاه‌های هفته</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#faq">پرسش‌های متداول</a></li>
              <li><Link className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="/orders">سفارش‌های من</Link></li>
              <li><Link className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="/about">درباره و ساعات کاری</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-cafe-card text-xs md:text-[13px] mb-2.5 md:mb-3.5 font-bold">شعب و ساعات کاری</h4>
            <ul className="list-none flex flex-col gap-2 md:gap-[9px]">
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#visit">شعبه فرشته · ۰۸ تا ۲۴</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#visit">شعبه الهیه · ۰۸ تا ۲۴</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="#visit">شعبه شهرک غرب · ۰۹ تا ۲۴</a></li>
              <li><a className="text-[11px] text-[#d8cbbd] hover:text-[#f3d2b3] transition" href="tel:02122004810">تلفن: ۰۲۱-۲۲۰۰۴۸۱۰</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-cafe-card text-xs md:text-[13px] mb-2.5 md:mb-3.5 font-bold">خبرنامه رُست هفتگی</h4>
            <p className="text-[11px] leading-[1.8] text-[#d8cbbd]">از زمان رُست دانه‌های تازه و کدهای تخفیف باخبر شوید.</p>
            <form
              className="flex gap-2 mt-2.5 md:mt-3"
              onSubmit={(e) => {
                e.preventDefault()
                showToast('عضویت شما در خبرنامه ثبت شد')
                ;(e.target as HTMLFormElement).reset()
              }}
            >
              <input
                type="email"
                required
                placeholder="ایمیل شما..."
                aria-label="ایمیل برای خبرنامه"
                className="flex-1 bg-cafe-card/10 border border-cafe-card/22 text-cafe-card px-3 py-2 text-[11px] outline-none placeholder:text-[#cbbcae] focus:border-cafe-rose min-w-0"
              />
              <button
                type="submit"
                className="px-3.5 py-2 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition shrink-0"
              >
                عضویت
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center text-center md:text-right gap-2 md:gap-5">
          <strong className="text-[#f3d2b3] text-[13px] md:text-sm">رُستری قهوه آورا</strong>
          <span>قهوه گرم · شب‌های برفی · هر روز</span>
          <span>© ۱۴۰۵ کافه و رُستری آورا</span>
        </div>
      </div>
    </footer>
  )
}