'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { getAbout, type AboutData, type AboutAmenity } from '@/lib/api/about'

const AMENITY_COLOR: Record<AboutAmenity['color'], string> = {
  primary: 'text-cafe-rose',
  secondary: 'text-cafe-espresso2',
  tertiary: 'text-cafe-rose',
}

export default function AboutPage() {
  const { showToast, currentBranch, branches } = useApp()
  const [data, setData] = useState<AboutData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAbout()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  const currentAddress =
    branches.find((b) => b.name === currentBranch)?.address ||
    'تهران، فرشته، خیابان مریم شرقی، پلاک ۱۸'

  const copyInfo = (val: string, label: string) => {
    try {
      navigator.clipboard.writeText(val)
    } catch {
      // ignore
    }
    showToast(`${label} کپی شد`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse at top right, rgba(140,63,69,0.06), transparent 50%), radial-gradient(ellipse at bottom left, rgba(86,57,45,0.05), transparent 50%)',
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/#coffee"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            <span className="hidden sm:inline">بازگشت به منوی کافه</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <h1 className="text-[13px] md:text-[16px] font-bold text-cafe-ink text-center flex-1 min-w-0 truncate">
            درباره کافه آورا، ساعات کاری و موقعیت شعبه
          </h1>

          <span className="hidden md:inline-block px-3 py-1.5 rounded-full bg-cafe-card border border-cafe-line text-cafe-rose text-[11px] font-semibold shrink-0">
            {data.openStatus}
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-start">
          {/* Right column: Hero + Amenities */}
          <div className="lg:col-span-6 flex flex-col gap-4 md:gap-5">
            <section className="relative rounded-[24px] overflow-hidden border border-cafe-line-strong shadow-[0_0_32px_rgba(140,63,69,0.18)]">
              <div className="relative w-full h-[260px] md:h-[300px] bg-cafe-photo">
                <img
                  src={data.heroImage}
                  alt="فضای شبانه کافه آورا"
                  className="absolute inset-0 w-full h-full object-cover brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cafe-card via-cafe-card/45 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 right-4 left-4 flex flex-col gap-1">
                  <span className="self-start px-2 py-0.5 rounded-full bg-cafe-rose-soft/75 text-cafe-espresso2 text-[11px] font-semibold border border-cafe-rose-border">
                    {data.branchBadge}
                  </span>
                  <h2 className="text-[24px] md:text-[30px] font-bold text-cafe-ink leading-[1.2]">
                    {data.branchName}
                  </h2>
                  <span className="text-[13px] md:text-[14px] font-semibold text-cafe-rose tabular-nums">
                    {data.rating}
                  </span>
                </div>
              </div>
            </section>

            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line flex flex-col gap-4">
              <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
                امکانات مجموعه
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                {data.amenities.map((a, i) => (
                  <div
                    key={i}
                    className="p-3 md:p-4 rounded-[16px] bg-cafe-bg flex items-center gap-2 md:gap-3 text-[12px] md:text-[13px] font-semibold text-cafe-espresso2"
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] md:text-[22px] shrink-0 ${AMENITY_COLOR[a.color]}`}
                      aria-hidden="true"
                    >
                      {a.icon}
                    </span>
                    <span>{a.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Left column: Hours + Address + Rules */}
          <div className="lg:col-span-6 flex flex-col gap-4 md:gap-5">
            {/* Hours */}
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] md:text-[24px] text-cafe-rose" aria-hidden="true">
                  schedule
                </span>
                <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
                  ساعات کاری شعبه {currentBranch}
                </h2>
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-cafe-line-soft">
                {data.hours.map((h, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 text-[14px] md:text-[15px]">
                    <span className="text-cafe-muted">{h.days}</span>
                    <span
                      className={`tabular-nums font-semibold ${
                        h.highlight ? 'text-cafe-rose' : 'text-cafe-ink'
                      }`}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Address + Contact */}
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[22px] md:text-[24px] text-cafe-rose" aria-hidden="true">
                  location_on
                </span>
                <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
                  نشانی و اطلاعات تماس
                </h2>
              </div>
              <p className="text-[14px] md:text-[15px] text-cafe-muted leading-[1.85]">
                {currentAddress}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                <button
                  type="button"
                  onClick={() => copyInfo(currentAddress, 'آدرس')}
                  className="min-h-[48px] px-3 md:px-4 py-2.5 rounded-[12px] bg-cafe-bg border border-cafe-line text-cafe-rose text-[11px] md:text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    content_copy
                  </span>
                  <span>کپی نشانی شعبه</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyInfo(data.phoneRaw, 'شماره تماس')}
                  className="min-h-[48px] px-3 md:px-4 py-2.5 rounded-[12px] bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card text-[11px] md:text-[12px] font-bold flex items-center justify-center gap-1.5 shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition tabular-nums"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    call
                  </span>
                  <span>{data.phone}</span>
                </button>
              </div>
            </section>

            {/* Rules */}
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card border border-cafe-line flex flex-col gap-2">
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                قوانین سفارش و رزرو میز
              </h2>
              <p className="text-[13px] md:text-[14px] text-cafe-muted leading-[1.85]">
                {data.rules}
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}