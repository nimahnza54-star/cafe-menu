import { Suspense } from 'react'
import AuthPage from '@/components/AuthPage'

export default function AuthRoute() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
          <div className="text-cafe-muted text-sm animate-pulse">
            در حال بارگذاری...
          </div>
        </div>
      }
    >
      <AuthPage />
    </Suspense>
  )
}