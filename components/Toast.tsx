'use client'
import { useApp } from '@/lib/context'

export default function Toast() {
  const { toast } = useApp()
  return (
    <div
      className={`fixed bottom-5 left-5 bg-cafe-espresso text-cafe-card px-[18px] py-3 text-xs font-bold shadow-[0_10px_26px_rgba(45,33,28,0.28)] transition-all duration-200 z-[60] ${
        toast.show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[10px] pointer-events-none'
      }`}
      role="status"
      aria-live="polite"
    >
      {toast.msg}
    </div>
  )
}