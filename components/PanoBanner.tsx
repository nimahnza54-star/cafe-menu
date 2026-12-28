'use client'
import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'

export default function PanoBanner() {
  const { openModal } = useApp()
  return (
    <section
      className="relative w-full h-[280px] sm:h-[340px] md:h-[420px] overflow-hidden border-y border-cafe-line-strong flex items-end md:items-center reveal pano-banner"
      aria-label="تجربه شبانه کافه آورا"
    >
      <img
        src={IMG.cafeNight}
        alt="فضای شبانه"
        className="absolute inset-0 w-full h-full object-cover brightness-[.62] contrast-[1.05] saturate-[.92]"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, rgba(38,25,20,0.35), rgba(38,25,20,0.92))' }}
      />
      <div className="relative z-[2] w-[92%] md:w-[min(1240px,91%)] mx-auto flex flex-col md:flex-row md:justify-between md:items-end gap-3 md:gap-8 md:flex-wrap py-6 md:py-0">
        <div>
          <div className="text-[10px] font-bold mb-2 text-[#f0e6d9]">تجربه شبانه آورا · رُست تازه و محیط آرام</div>
          <h2 className="text-[22px] sm:text-[26px] md:text-[clamp(32px,3.8vw,52px)] font-extrabold leading-[1.25] md:leading-[1.2] max-w-[660px] text-cafe-card">
            در سرمای قطب، یک فنجان گرم <em className="not-italic text-[#f3d2b3]">همه‌چیز</em> را عوض می‌کند.
          </h2>
        </div>
        <button
          type="button"
          className="px-4 md:px-5 py-2.5 md:py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition self-start md:self-auto min-h-[44px]"
          onClick={() => openModal('reserve-modal')}
        >
          رزرو میز شبانه ←
        </button>
      </div>
    </section>
  )
}