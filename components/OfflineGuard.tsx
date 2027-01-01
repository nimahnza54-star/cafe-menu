'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function OfflineGuard() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const goOffline = () => {
      if (pathname !== '/offline') {
        router.replace('/offline')
      }
    }

    const goOnline = () => {
      if (pathname === '/offline') {
        router.replace('/')
      }
    }

    // چک اولیه
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      goOffline()
    }

    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [pathname, router])

  return null
}