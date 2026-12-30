'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import {
  getServiceOptions,
  type ServiceOptionsData,
} from '@/lib/api/service-options'

export default function ServicePage() {
  const { currentBranch, currentTable, showToast } = useApp()

  const [data, setData] = useState<ServiceOptionsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set())
  const [note, setNote] = useState('')

  useEffect(() => {
    getServiceOptions()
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

  const handleCopy = (value: string, label: string) => {
    try {
      navigator.clipboard.writeText(value)
    } catch {
      // ignore
    }
    showToast(`${label} کپی شد: ${value}`)
  }

  const handleRequest = (id: string, title: string) => {
    setSentRequests((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })
    showToast(`درخواست «${title}» برای میز ${currentTable} ثبت شد`)
  }

  const handleSendNote = () => {
    const trimmed = note.trim()
    if (!trimmed) {
      showToast('لطفاً متن پیام را وارد کنید')
      return
    }
    showToast('پیام شما به سالن‌دار ارسال شد')
    setNote('')
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 36% at 50% 0%, rgba(140, 63, 69, 0.06), transparent 65%)',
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
            سرویس میز، فراخوانی سالن‌دار و وای‌فای
          </h1>

          <span className="hidden md:inline-block px-3 py-1.5 rounded-full bg-cafe-photo border border-cafe-line-strong text-cafe-rose text-[11px] font-bold tabular-nums shrink-0">
            میز {currentTable} • شعبه {currentBranch}
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[1200px] w-full mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-start">
          {/* Right column (lg:5) — WiFi + Note */}
          <div className="lg:col-span-5 flex flex-col gap-4 md:gap-5">
            {/* WiFi card */}
            <section className="p-5 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-strong shadow-[0_0_32px_rgba(86,57,45,0.05)] flex flex-col gap-4 md:gap-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-[12px] bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose shrink-0">
                    <span className="material-symbols-outlined text-[26px] md:text-[28px]">wifi</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
                      وای‌فای پرسرعت آورا
                    </h2>
                    <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose">
                      {data.wifi.subtitle}
                    </span>
                  </div>
                </div>
                {data.wifi.active && (
                  <span className="px-2 py-0.5 rounded-full bg-cafe-photo text-cafe-rose text-[10px] md:text-[11px] font-semibold shrink-0">
                    فعال
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2 p-3 md:p-4 rounded-[16px] bg-cafe-bg border border-cafe-line-soft">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] md:text-[13px] text-cafe-muted">
                    نام شبکه (SSID)
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(data.wifi.ssid, 'نام شبکه')}
                    className="inline-flex items-center gap-1 font-mono text-[12px] md:text-[13px] font-semibold text-cafe-rose hover:underline"
                    dir="ltr"
                  >
                    <span>{data.wifi.ssid}</span>
                    <span className="material-symbols-outlined text-[16px]">content_copy</span>
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-cafe-line-soft/40">
                  <span className="text-[12px] md:text-[13px] text-cafe-muted">
                    رمز اتصال
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(data.wifi.password, 'رمز وای‌فای')}
                    className="inline-flex items-center gap-1 font-mono text-[12px] md:text-[13px] font-semibold text-cafe-rose hover:underline"
                    dir="ltr"
                  >
                    <span>{data.wifi.password}</span>
                    <span className="material-symbols-outlined text-[16px]">content_copy</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Note card */}
            <section className="p-5 md:p-6 rounded-[24px] bg-cafe-card backdrop-blur-xl border border-cafe-line-soft/40 flex flex-col gap-3 md:gap-4">
              <label
                htmlFor="service-note"
                className="text-[16px] md:text-[18px] font-bold text-cafe-ink"
              >
                پیام اختصاصی به سالن‌دار
              </label>
              <textarea
                id="service-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="مثلاً: لطفاً دمای تهویه کنار میز ۰۷ کمی خنک‌تر شود یا موسیقی ملایم‌تر باشد..."
                className="w-full rounded-[16px] bg-cafe-bg border border-cafe-line-soft/60 text-cafe-ink text-[13px] md:text-[14px] p-3 md:p-4 outline-none focus:border-cafe-rose focus:ring-[3px] focus:ring-cafe-rose/12 transition resize-none placeholder:text-cafe-muted"
              />
              <button
                type="button"
                onClick={handleSendNote}
                className="w-full min-h-12 px-4 md:px-6 py-3 rounded-[12px] bg-cafe-rose text-cafe-card text-[13px] md:text-[14px] font-bold shadow-[0_8px_22px_rgba(140,63,69,0.24)] hover:bg-cafe-rose-dark transition flex items-center justify-center gap-2 min-h-[48px]"
              >
                ارسال پیام به سالن‌دار
              </button>
            </section>
          </div>

          {/* Left column (lg:7) — Quick requests grid */}
          <div className="lg:col-span-7 flex flex-col gap-4 md:gap-5">
            <h2 className="text-[18px] md:text-[22px] font-bold text-cafe-ink">
              درخواست سریع سرویس به میز {currentTable}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch">
              {data.quickRequests.map((req) => {
                const isSent = sentRequests.has(req.id)
                const colorClass = isSent
                  ? 'border-cafe-rose bg-cafe-rose-soft shadow-[0_4px_14px_rgba(140,63,69,0.16)]'
                  : req.color === 'rose'
                  ? 'border-cafe-line-strong hover:border-cafe-rose'
                  : 'border-cafe-line-strong hover:border-cafe-line-strong'

                return (
                  <button
                    key={req.id}
                    type="button"
                    onClick={() => handleRequest(req.id, req.title)}
                    disabled={isSent}
                    className={`p-4 md:p-5 rounded-[24px] bg-cafe-card backdrop-blur-xl border transition flex flex-col items-center text-center gap-2.5 md:gap-3 min-h-[140px] ${colorClass} ${
                      isSent ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[30px] md:text-[32px] ${
                        req.color === 'rose' ? 'text-cafe-rose' : 'text-cafe-espresso2'
                      }`}
                    >
                      {req.icon}
                    </span>
                    <span className="text-[14px] md:text-[16px] font-bold text-cafe-ink">
                      {req.title}
                    </span>
                    <span
                      className={`text-[11px] md:text-[12px] font-semibold ${
                        isSent ? 'text-cafe-rose' : 'text-cafe-muted'
                      }`}
                    >
                      {isSent ? 'درخواست ارسال شد' : req.subtitle}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}