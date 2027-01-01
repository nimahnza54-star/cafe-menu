'use client'
import { useEffect } from 'react'
import Error500Page from '@/components/Error500Page'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // لاگ خطا (در production به سرویس monitoring مثل Sentry)
    console.error('Unhandled error:', error)
  }, [error])

  return <Error500Page onReset={reset} />
}