'use client'
import { useApp } from '@/lib/context'

export default function Toast() {
  const { toast } = useApp()
  return (
    <div
      className={`fixed top-3.5 md:top-auto md:bottom-5 inset-x-4 md:inset-x-auto md:left-5 md:right-auto max-w-[360px] md:max-w-none mx-auto md:mx-0 bg-cafe-espresso text-cafe-card px-[18px] py-3 text-xs font-bold text-center md:text-right shadow-[0_10px_26px_rgba(45,33,28,0.28)] transition-all duration-200 z-[60] ${
        toast.show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px] pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      {toast.msg}
    </div>
  )
}