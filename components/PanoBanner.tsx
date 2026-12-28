'use client'
import { useApp } from '@/lib/context'
import { IMG } from '@/lib/data'

export default function PanoBanner() {
  const { openModal } = useApp()
  return (
    <section
      className="relative w-full h-[420px] overflow-hidden border-y border-cafe-line-strong flex items-center reveal pano-banner"
      aria-label="تجربه شبانه کافه آورا"
    >
      <img
        src={IMG.cafeNight}
        alt="فضای گرم و نورپردازی شبانه کافه آورا"
        className="absolute inset-0 w-full h-full object-cover brightness-[.62] contrast-[1.05] saturate-[.92]"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, rgba(38,25,20,0.88) 0%, rgba(45,33,28,0.56) 50%, rgba(38,25,20,0.88) 100%)' }}
      />
      <div className="relative z-[2] w-[min(1240px,91%)] mx-auto flex justify-between items-end gap-8 flex-wrap">
        <div>
          <div className="text-[10px] font-bold mb-2.5 text-[#f0e6d9]">تجربه شبانه آورا · رُست تازه و محیط آرام</div>
          <h2 className="text-[clamp(32px,3.8vw,52px)] font-extrabold leading-[1.2] max-w-[660px] text-cafe-card">
            در سرمای قطب، یک فنجان گرم <em className="not-italic text-[#f3d2b3]">همه‌چیز</em> را عوض می‌کند.
          </h2>
        </div>
        <button
          type="button"
          className="px-5 py-3 text-[11px] font-bold bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card border border-cafe-rose inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
          onClick={() => openModal('reserve-modal')}
        >
          رزرو میز شبانه ←
        </button>
      </div>
    </section>
  )
}