import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'آورا — رُستری تخصصی قهوه | نسخه کلاسیک کرمی',
  description: 'رُستری تخصصی قهوه آورا — نسخه کلاسیک کرمی',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <meta name="theme-color" content="#f6f1e8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}