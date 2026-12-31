'use client'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import { getBranchTables, type BranchTablesData } from '@/lib/api/branch-tables'

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

function normalizeTable(t: string): string {
  const ascii = t.replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
  return String(Number(ascii) || 0)
}

function displayTable(t: string): string {
  const ascii = t.replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
  const num = Number(ascii) || 0
  const padded = String(num).padStart(2, '0')
  return padded.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)])
}

export default function BranchTablePage() {
  const { currentBranch, currentTable, selectBranch, selectTable, branches, showToast } = useApp()
  const [data, setData] = useState<BranchTablesData | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeZone, setActiveZone] = useState('همه')

  useEffect(() => {
    getBranchTables()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    if (!data) return []
    return activeZone === 'همه' ? data.tables : data.tables.filter((t) => t.zone === activeZone)
  }, [data, activeZone])

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  const activeTableNorm = normalizeTable(currentTable)
  const activeTableDisplay = displayTable(currentTable)

  const handleScanQr = () => {
    setActiveZone('همه')
    selectTable('۰۷')
    showToast(`کد QR میز ۰۷ شعبه ${currentBranch} شناسایی شد`)
  }

  const handleConfirm = () => {
    showToast(`سفارش شما به شعبه ${currentBranch}، میز ${activeTableDisplay} منتقل شد`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background */}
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
            انتخاب شعبه و تغییر میز
          </h1>

          <span className="hidden md:inline-block px-3 py-1.5 rounded-full bg-cafe-card border border-cafe-line text-cafe-rose text-[11px] font-semibold tabular-nums shrink-0">
            شعبه {currentBranch} • میز {activeTableDisplay}
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-start">
          {/* Right column: Branch list + Summary */}
          <div className="lg:col-span-5 flex flex-col gap-4 md:gap-5">
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                  شعبه کافه آورا
                </h2>
                <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose tabular-nums">
                  {toFa(branches.length)} شعبه فعال
                </span>
              </div>

              <div className="flex flex-col gap-2 md:gap-3">
                {branches.map((b) => {
                  const active = b.name === currentBranch
                  return (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => selectBranch(b.name)}
                      className={`text-right p-3 md:p-4 rounded-[24px] flex items-center justify-between gap-2 transition-all ${
                        active
                          ? 'bg-cafe-bg2/90 border border-cafe-rose/75 shadow-[0_0_24px_rgba(140,63,69,0.06)]'
                          : 'bg-cafe-card/75 border border-cafe-line-soft/50 hover:border-cafe-line-strong/60'
                      }`}
                    >
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="text-[14px] md:text-[16px] font-semibold text-cafe-ink">
                            شعبه {b.name}
                          </span>
                          {active && (
                            <span className="px-2 py-0.5 rounded-full bg-cafe-rose-soft text-cafe-espresso2 text-[10px] md:text-[11px] font-semibold">
                              شعبه فعلی
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] md:text-[13px] text-cafe-muted truncate">
                          {b.address}
                          {b.closingTime ? ` • باز تا ${b.closingTime}` : ''}
                        </span>
                      </div>
                      <span
                        className={`material-symbols-outlined text-[22px] md:text-[24px] shrink-0 ${
                          active ? 'text-cafe-rose' : 'text-cafe-line-strong'
                        }`}
                        aria-hidden="true"
                      >
                        {active ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[13px] md:text-[14px] text-cafe-muted">
                  موقعیت انتخاب‌شده برای سفارش
                </span>
                <span className="text-[14px] md:text-[16px] font-semibold text-cafe-rose tabular-nums">
                  {currentBranch} • میز {activeTableDisplay}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                <button
                  type="button"
                  onClick={handleScanQr}
                  className="min-h-[48px] px-3 md:px-4 py-2.5 rounded-[12px] bg-cafe-bg border border-cafe-line text-cafe-rose text-[11px] md:text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    qr_code_scanner
                  </span>
                  <span>اسکن QR میز</span>
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="min-h-[48px] px-3 md:px-4 py-2.5 rounded-[12px] bg-gradient-to-br from-cafe-rose to-cafe-rose-dark text-cafe-card text-[11px] md:text-[12px] font-bold flex items-center justify-center gap-1.5 shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition"
                >
                  <span>ثبت و تغییر میز</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    check
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* Left column: Zone filter + Table grid */}
          <div className="lg:col-span-7 flex flex-col gap-4 md:gap-5">
            <section className="p-4 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line flex flex-col gap-4 md:gap-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                  نقشه و فهرست میزها
                </h2>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {data.zones.map((zone) => {
                    const active = activeZone === zone
                    return (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setActiveZone(zone)}
                        className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition ${
                          active
                            ? 'bg-cafe-rose text-cafe-card border border-cafe-rose shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                            : 'bg-cafe-bg border border-cafe-line text-cafe-muted hover:border-cafe-rose hover:text-cafe-rose'
                        }`}
                      >
                        {zone === 'همه' ? 'همه فضاها' : zone}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {filtered.map((t) => {
                  const isSelected = normalizeTable(t.id) === activeTableNorm
                  const isBusy = t.status === 'busy'
                  return (
                    <button
                      key={t.id}
                      type="button"
                      disabled={isBusy}
                      onClick={() => selectTable(t.id)}
                      className={`p-3 md:p-4 rounded-[24px] text-right flex flex-col gap-1 transition-all ${
                        isBusy
                          ? 'bg-cafe-card/50 border border-cafe-line-soft/30 opacity-55 cursor-not-allowed'
                          : isSelected
                            ? 'bg-cafe-bg2/90 border border-cafe-rose/80 shadow-[0_0_20px_rgba(140,63,69,0.16)]'
                            : 'bg-cafe-card/80 border border-cafe-line-soft/50 hover:border-cafe-line-strong/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[13px] md:text-[16px] font-semibold text-cafe-ink tabular-nums">
                          میز {t.id}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] md:text-[11px] font-semibold ${
                            isBusy
                              ? 'bg-cafe-bg2 text-cafe-muted'
                              : isSelected
                                ? 'bg-cafe-rose/20 text-cafe-rose'
                                : 'bg-cafe-card text-cafe-muted'
                          }`}
                        >
                          {isBusy ? 'اشغال' : isSelected ? 'انتخاب‌شده' : 'آزاد'}
                        </span>
                      </div>
                      <span className="text-[11px] md:text-[13px] text-cafe-muted">
                        {t.zone} • {t.seats}
                      </span>
                    </button>
                  )
                })}
              </div>

              <p className="text-[12px] md:text-[14px] text-cafe-muted leading-[1.85]">
                با تغییر میز، سفارش‌های فعال شما به‌صورت خودکار به میز جدید منتقل می‌شوند.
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