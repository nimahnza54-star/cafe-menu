'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/#coffee', label: 'منو و سفارش' },
  { href: '/search', label: 'جست‌وجوی پیشرفته' },
  { href: '/#story', label: 'داستان ما' },
  { href: '/#roastery', label: 'رُستری' },
  { href: '/#visit', label: 'شعبه و تماس' },
]

export default function Header() {
  const {
    favorites,
    cart,
    promoDiscount,
    currentBranch,
    currentTable,
    orderSubmitted,
    openModal,
    ticker,
    isLoggedIn,
    userPhone,
    logout,
    mounted,
    showToast,
  } = useApp()

  const [menuOpen, setMenuOpen] = useState(false)

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const finalTotal = Math.round(subtotal * (1 - promoDiscount))
  const count = cart.reduce((s, i) => s + i.qty, 0)

  // Lock body scroll while the mobile menu is open, and close on Escape.
  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  // Close the menu if we grow past the desktop breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  // Smart click handler:
  // - on home page: smooth scroll to section for `/#xxx` links
  // - on other pages: let Link navigate to home + hash (Next.js handles scroll)
  // - for /search and other page links: let Link handle client navigation
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    closeMenu()
    if (typeof window === 'undefined') return
    if (href.startsWith('/#') && window.location.pathname === '/') {
      e.preventDefault()
      const hash = href.slice(1) // '/#coffee' → '#coffee'
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLogout = () => {
    logout()
    closeMenu()
    showToast('از حساب خارج شدید')
  }

  const maskedPhone = userPhone
    ? `${userPhone.slice(0, 4)}***${userPhone.slice(7)}`
    : ''

  return (
    <>
      {/* Ticker */}
      <div className="h-7 md:h-[30px] flex items-center md:justify-center gap-4 md:gap-9 px-3.5 md:px-0 bg-cafe-espresso border-b border-white/14 text-[9px] md:text-[10px] text-[#e6dcd0] whitespace-nowrap overflow-hidden relative z-[21]">
        {ticker.length > 0 ? (
          <>
            <span className="truncate">☕ {ticker[0]}</span>
            <span className="hidden md:inline">{ticker[1]}</span>
            <span className="hidden md:inline">{ticker[2]}</span>
          </>
        ) : (
          <span>☕ رُستری آورا · سرو تازه در فضای کلاسیک</span>
        )}
      </div>

      {/* Header */}
      <header className="h-16 lg:h-[74px] bg-cafe-bg/94 sticky top-0 z-20 border-b border-cafe-line shadow-[0_6px_24px_rgba(45,33,28,0.08)] backdrop-blur-[14px]">
        <div className="wrap h-full flex items-center justify-between gap-2">
          {/* Brand */}
          <Link
            className="flex items-center gap-1.5 lg:gap-2 font-extrabold text-[13px] lg:text-[15px] whitespace-nowrap text-cafe-ink shrink-0"
            href="/"
            onClick={(e) => {
              closeMenu()
              if (typeof window !== 'undefined' && window.location.pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
          >
            <span className="w-6 h-6 lg:w-7 lg:h-7 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px] lg:text-[13px]">
              ☕
            </span>
            <span className="hidden lg:inline">رُستری آورا</span>
            <span className="lg:hidden">آورا</span>
          </Link>

          {/* Nav — desktop (lg+) only */}
          <nav className="hidden lg:flex gap-[18px] text-cafe-espresso2 text-xs">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                className="whitespace-nowrap hover:text-cafe-rose transition"
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Tools — desktop (lg+) only: full row */}
          <div className="hidden lg:flex items-center gap-2 text-cafe-espresso2 text-[11px] shrink-0">
            {/* Branch pill */}
            <button
              type="button"
              className="px-1.5 py-1 md:px-2.5 md:py-1 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[9px] md:text-[10px] cursor-pointer whitespace-nowrap hover:border-cafe-rose transition"
              onClick={() => openModal('branch-modal')}
            >
              <span>شعبه {currentBranch} • میز {currentTable} ▾</span>
            </button>

            {/* Favorites */}
            <button
              type="button"
              className="h-9 px-2 md:px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink inline-flex items-center justify-center gap-1 cursor-pointer text-[10px] md:text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-w-[36px]"
              onClick={() => openModal('fav-modal')}
            >
              <span>♥</span>
              <b className="bg-cafe-rose-soft text-cafe-rose px-1 md:px-1.5 py-px text-[9px] md:text-[10px] tabular-nums">
                {toFa(favorites.size)}
              </b>
            </button>

            {/* Service — desktop only */}
            <button
              type="button"
              className="hidden lg:inline-flex h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('service-modal')}
            >
              سرویس میز
            </button>

            {/* Loyalty — desktop only */}
            <button
              type="button"
              className="hidden lg:inline-flex h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
              onClick={() => openModal('loyalty-modal')}
            >
              باشگاه
            </button>

            {/* User / Login — desktop */}
            {mounted && (
              isLoggedIn ? (
                <div className="inline-flex items-center gap-1">
                  <span className="h-9 px-2.5 border border-cafe-rose bg-cafe-rose-soft text-cafe-rose text-[11px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span className="material-symbols-outlined text-[16px]">account_circle</span>
                    <span dir="ltr" className="tabular-nums">{maskedPhone}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="h-9 w-9 grid place-items-center border border-cafe-line bg-cafe-card text-cafe-muted hover:text-cafe-rose hover:border-cafe-rose transition cursor-pointer"
                    aria-label="خروج"
                    title="خروج از حساب"
                  >
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth?redirect=/"
                  className="h-9 px-3 border border-cafe-rose bg-cafe-rose-soft text-cafe-rose text-[11px] font-semibold inline-flex items-center gap-1.5 hover:bg-cafe-rose hover:text-cafe-card transition whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]">login</span>
                  ورود
                </Link>
              )
            )}

            {/* Active order — desktop only */}
            {orderSubmitted && (
              <button
                type="button"
                className="hidden lg:inline-flex h-9 px-[11px] border border-cafe-line bg-cafe-card text-cafe-ink items-center gap-1.5 cursor-pointer text-[11px] whitespace-nowrap hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('cart-modal')}
              >
                ♨ سفارش #BM-1042
              </button>
            )}

            {/* Cart — desktop only */}
            <button
              type="button"
              className="hidden lg:inline-flex h-9 border border-cafe-line-strong bg-cafe-card text-cafe-ink px-3 text-[11px] cursor-pointer items-center gap-1.5 whitespace-nowrap hover:shadow-[0_4px_14px_rgba(45,33,28,0.1)] transition"
              onClick={() => openModal('cart-modal')}
            >
              <span>سبد</span>
              <b className="bg-cafe-rose text-cafe-card px-[7px] py-px text-[10px] tabular-nums">
                {toFa(count)}
              </b>
              <span className="tabular-nums">{toFa(finalTotal)} ت</span>
            </button>

            {/* Shop — desktop only */}
            <Link
              className="hidden lg:inline-flex h-9 items-center bg-cafe-espresso text-cafe-card px-3.5 font-bold text-[11px] whitespace-nowrap shadow-[0_4px_14px_rgba(52,35,29,0.22)] hover:bg-cafe-espresso2 transition"
              href="/#coffee"
              onClick={(e) => handleNavClick(e, '/#coffee')}
            >
              سفارش ↗
            </Link>
          </div>

          {/* Mobile / tablet: user badge + hamburger (< lg) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            {mounted && isLoggedIn && (
              <span className="h-9 px-2 border border-cafe-rose bg-cafe-rose-soft text-cafe-rose text-[10px] font-semibold inline-flex items-center gap-1 whitespace-nowrap">
                <span className="material-symbols-outlined text-[15px]">account_circle</span>
                <span dir="ltr" className="tabular-nums hidden sm:inline">{maskedPhone}</span>
              </span>
            )}
            <button
              type="button"
              aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="h-9 w-9 shrink-0 border border-cafe-line bg-cafe-card text-cafe-ink grid place-items-center cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {menuOpen ? (
                  <>
                    <path d="M6 6l12 12M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet navigation drawer (< lg) */}
      {menuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-[rgba(45,33,28,0.55)] backdrop-blur-[4px] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="منوی اصلی"
        >
          <div className="flex items-center justify-between h-16 px-4 border-b border-cafe-line bg-cafe-bg">
            <span className="font-extrabold text-[14px] text-cafe-ink flex items-center gap-2">
              <span className="w-6 h-6 rounded-full border border-cafe-rose grid place-items-center text-cafe-rose bg-cafe-rose-soft text-[11px]">
                ☕
              </span>
              رُستری آورا
            </span>
            <button
              type="button"
              aria-label="بستن منو"
              onClick={closeMenu}
              className="w-9 h-9 border border-cafe-line bg-cafe-card text-cafe-ink grid place-items-center cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-3">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => handleNavClick(e, l.href)}
                    className="flex items-center justify-between px-3 py-3.5 text-[14px] font-bold text-cafe-ink bg-cafe-card border border-cafe-line hover:border-cafe-rose hover:bg-cafe-rose-soft transition min-h-[48px]"
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    {l.label}
                    <span className="text-cafe-rose">←</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t border-cafe-line flex flex-col gap-2">
              {/* User — mobile */}
              {mounted && (
                isLoggedIn ? (
                  <>
                    <div className="w-full h-11 flex items-center justify-center gap-2 border border-cafe-rose bg-cafe-rose-soft text-cafe-rose text-[13px] font-semibold">
                      <span className="material-symbols-outlined text-[18px]">account_circle</span>
                      <span dir="ltr" className="tabular-nums">{maskedPhone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full h-11 flex items-center justify-center gap-2 border border-cafe-line bg-cafe-card text-cafe-muted text-[13px] cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                    >
                      <span className="material-symbols-outlined text-[18px]">logout</span>
                      خروج از حساب
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth?redirect=/"
                    onClick={closeMenu}
                    className="w-full h-11 flex items-center justify-center gap-2 bg-cafe-rose text-cafe-card text-[13px] font-semibold hover:bg-cafe-rose-dark transition"
                  >
                    <span className="material-symbols-outlined text-[18px]">login</span>
                    ورود / ثبت‌نام
                  </Link>
                )
              )}

              {/* Branch / table */}
              <button
                type="button"
                className="w-full h-11 items-center justify-center px-3 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[13px] cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('branch-modal')}
              >
                {`شعبه ${currentBranch} • میز ${currentTable} ▾`}
              </button>
              {/* Favorites */}
              <button
                type="button"
                className="w-full h-11 flex items-center justify-center gap-2 border border-cafe-line bg-cafe-card text-cafe-ink text-[13px] cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('fav-modal')}
              >
                <span>♥</span>
                <b className="bg-cafe-rose-soft text-cafe-rose px-1.5 py-px text-[13px] tabular-nums">
                  {toFa(favorites.size)}
                </b>
                <span>علاقه‌مندی‌ها ({toFa(favorites.size)})</span>
              </button>
              {/* Service */}
              <button
                type="button"
                className="w-full h-11 flex items-center justify-center border border-cafe-line bg-cafe-card text-cafe-ink text-[13px] cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('service-modal')}
              >
                سرویس میز
              </button>
              {/* Loyalty */}
              <button
                type="button"
                className="w-full h-11 flex items-center justify-center border border-cafe-line bg-cafe-card text-cafe-ink text-[13px] cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                onClick={() => openModal('loyalty-modal')}
              >
                باشگاه
              </button>
              {/* Cart */}
              <button
                type="button"
                className="w-full h-11 flex items-center justify-center gap-2 border border-cafe-line-strong bg-cafe-card text-cafe-ink text-[13px] cursor-pointer hover:shadow-[0_4px_14px_rgba(45,33,28,0.1)] transition"
                onClick={() => openModal('cart-modal')}
              >
                <span>سبد</span>
                <b className="bg-cafe-rose text-cafe-card px-[7px] py-px text-[13px] tabular-nums">
                  {toFa(count)}
                </b>
                <span className="tabular-nums">{toFa(finalTotal)} ت</span>
              </button>
              {/* Shop */}
              <Link
                href="/#coffee"
                onClick={(e) => handleNavClick(e, '/#coffee')}
                className="w-full h-11 flex items-center justify-center bg-cafe-espresso text-cafe-card px-3.5 font-bold text-[13px] whitespace-nowrap shadow-[0_4px_14px_rgba(52,35,29,0.22)] hover:bg-cafe-espresso2 transition"
              >
                سفارش ↗
              </Link>
              {orderSubmitted && (
                <button
                  type="button"
                  className="w-full h-11 flex items-center justify-center border border-cafe-line bg-cafe-card text-cafe-ink text-[13px] cursor-pointer hover:border-cafe-rose hover:bg-cafe-rose-soft transition"
                  onClick={() => openModal('cart-modal')}
                >
                  ♨ سفارش #BM-1042
                </button>
              )}
            </div>
          </nav>

          <div className="px-4 py-3 border-t border-cafe-line text-[10px] text-cafe-muted text-center">
            ☕ رُستری آورا · ۰۸:۰۰ تا ۲۴:۰۰ · شعبه فرشته
          </div>
        </div>
      )}
    </>
  )
}