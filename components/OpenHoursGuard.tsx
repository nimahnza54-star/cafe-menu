'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { isOpenNow } from '@/lib/hours'

const PREVIEW_KEY = 'aura_preview_mode'

/** Enable preview mode (browse the menu while the cafe is closed). */
export function setPreviewMode() {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.setItem(PREVIEW_KEY, '1')
  } catch {
    // ignore
  }
}

/** Leave preview mode. */
export function clearPreviewMode() {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.removeItem(PREVIEW_KEY)
  } catch {
    // ignore
  }
}

/** Are we currently in preview mode? */
export function isInPreviewMode(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return sessionStorage.getItem(PREVIEW_KEY) === '1'
  } catch {
    return false
  }
}

export default function OpenHoursGuard() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const check = () => {
      // Never guard the /closed page itself (avoids a redirect loop)
      if (pathname === '/closed') return

      if (!isOpenNow() && !isInPreviewMode()) {
        router.replace('/closed')
      }
    }

    check()
    const interval = setInterval(check, 60000)
    return () => clearInterval(interval)
  }, [pathname, router])

  return null
}
