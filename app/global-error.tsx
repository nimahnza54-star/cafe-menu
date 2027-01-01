'use client'
import './globals.css'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans bg-cafe-bg">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full text-center p-6 md:p-8 rounded-[24px] bg-cafe-card border border-cafe-line-strong">
            <span className="material-symbols-outlined text-[48px] text-cafe-rose">
              cloud_off
            </span>
            <h1 className="text-[18px] md:text-xl font-bold text-cafe-ink mt-3 mb-2">
              خطای غیرمنتظره
            </h1>
            <p className="text-[13px] md:text-sm text-cafe-muted mb-6 leading-[1.8]">
              متأسفانه خطایی رخ داد. لطفاً دوباره تلاش کنید.
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="px-6 py-3 bg-cafe-rose text-cafe-card rounded-[12px] text-[13px] font-bold hover:bg-cafe-rose-dark transition"
            >
              تلاش مجدد
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}