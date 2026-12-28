'use client'
import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'

export default function Visit() {
  const { currentBranch, openModal } = useApp()
  const addressMap: Record<string, string> = {
    'فرشته': 'تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸',
    'الهیه': 'تهران، الهیه، خیابان چناران، پلاک ۹',
    'شهرک غرب': 'تهران، شهرک غرب، بلوار دادمان، پلاک ۴۲',
  }
  return (
    <section className="wrap grid grid-cols-2 gap-[7vw] items-center py-[92px] reveal" id="visit">
      <img
        src={IMG.cafeNight}
        alt="فضای داخلی کافه آورا"
        className="w-full h-[350px] object-cover brightness-[.95] saturate-[.94] border border-cafe-line-soft shadow-[0_12px_28px_rgba(45,33,28,0.1)]"
      />
      <div>
        <div className="text-[10px] font-bold text-cafe-rose mb-2.5">بیایید ما را پیدا کنید</div>
        <h2 className="text-[44px] leading-[1.1] font-bold text-cafe-ink">
          پاتوق گرم<br />زمستان شما.
        </h2>
        <p className="text-[13px] leading-[2] text-cafe-espresso2 mt-3.5">
          چه برای فلت‌وایت صبحگاهی عجله داشته باشید و چه برای یک شب برفی آرام وقت بگذارید، همیشه صندلی‌ای برایتان آماده است.
        </p>
        <div className="grid grid-cols-2 gap-[18px] my-6">
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">نشانی</small>
            <b className="block text-xs mt-1.5 text-cafe-ink">{addressMap[currentBranch]}</b>
          </div>
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">ساعات کاری</small>
            <b className="block text-xs mt-1.5 text-cafe-ink">همه‌روزه · ۰۸:۰۰ تا ۲۴:۰۰</b>
          </div>
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">تلفن</small>
            <b className="block text-xs mt-1.5 text-cafe-ink">۰۲۱-۲۲۰۰۴۸۱۰</b>
          </div>
          <div>
            <small className="block text-cafe-rose text-[10px] font-semibold">وای‌فای مهمان</small>
            <b className="block text-xs mt-1.5 text-cafe-ink">Aura_Cafe_Guest</b>
          </div>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
            onClick={() => openModal('reserve-modal')}
          >
            رزرو میز در این شعبه ←
          </button>
          <button
            type="button"
            className="px-5 py-3 text-[11px] font-semibold bg-cafe-card border border-cafe-line-strong text-cafe-ink inline-flex items-center gap-2 cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            onClick={() => openModal('service-modal')}
          >
            فراخوانی سالن‌دار / صورت‌حساب
          </button>
        </div>
      </div>
    </section>
  )
}