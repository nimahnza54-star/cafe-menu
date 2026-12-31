'use client'
import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'
import Link from 'next/link'

export default function Visit() {
  const { currentBranch, openModal, branches } = useApp()

  const currentAddress =
    branches.find((b) => b.name === currentBranch)?.address ||
    'تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸'

  return (
    <section
      className="wrap grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-[7vw] items-center py-12 md:py-[92px] reveal"
      id="visit"
    >
      <div className="relative h-[220px] sm:h-[280px] md:h-[350px] overflow-hidden border border-cafe-line-soft shadow-[0_12px_28px_rgba(45,33,28,0.1)] bg-cafe-photo">
        <img
          src={IMG.cafeNight}
          alt="فضای داخلی کافه آورا"
          className="absolute inset-0 w-full h-full object-cover brightness-[.95] saturate-[.94]"
        />
      </div>
      <div>
        <div className="text-[10px] font-bold text-cafe-rose mb-2.5">
          بیایید ما را پیدا کنید
        </div>
        <h2 className="text-[26px] sm:text-[32px] md:text-[44px] leading-[1.15] md:leading-[1.1] font-bold text-cafe-ink">
          پاتوق گرم
          <br />
          زمستان شما.
        </h2>
        <p className="text-xs md:text-[13px] leading-[1.9] text-cafe-espresso2 mt-3">
          چه برای فلت‌وایت صبحگاهی عجله داشته باشید و چه برای یک شب برفی آرام وقت بگذارید، همیشه صندلی‌ای برایتان آماده است.
        </p>
        <div className="grid grid-cols-2 gap-3.5 md:gap-[18px] my-4 md:my-6">
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">نشانی</small>
            <b className="block text-[11px] md:text-xs mt-1 text-cafe-ink">{currentAddress}</b>
          </div>
               <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">ساعات کاری</small>
            <Link
              href="/about"
              className="block text-bold text-[11px] md:text-xs mt-1 text-cafe-ink hover:text-cafe-rose transition underline-offset-4 hover:underline"
            >
              درباره و ساعات کاری
            </Link>
          </div>
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">تلفن</small>
            <b className="block text-[11px] md:text-xs mt-1 text-cafe-ink">۰۲۱-۲۲۰۰۴۸۱۰</b>
          </div>
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">وای‌فای مهمان</small>
            <b className="block text-[11px] md:text-xs mt-1 text-cafe-ink">Aura_Cafe_Guest</b>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-2 md:gap-3">
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition min-h-[44px]"
            onClick={() => openModal('reserve-modal')}
          >
            رزرو میز در این شعبه ←
          </button>
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink inline-flex items-center justify-center gap-2 cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-h-[44px]"
            onClick={() => openModal('service-modal')}
          >
            فراخوانی سالن‌دار / صورت‌حساب
          </button>
        </div>
      </div>
    </section>
  )
}