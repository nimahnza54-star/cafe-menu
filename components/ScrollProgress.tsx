'use client'
import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const bar = barRef.current
      if (!bar) return
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      bar.style.width = pct + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const targets = document.querySelectorAll('.reveal, .pano-banner')
    const showEl = (el: Element) => el.classList.add('in-view')
    let io: IntersectionObserver | undefined
    if ('IntersectionObserver' in window && targets.length) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showEl(entry.target)
            io?.unobserve(entry.target)
          }
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' })
      targets.forEach((el) => io?.observe(el))
    } else {
      targets.forEach(showEl)
    }
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) showEl(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [])

  return (
    <div className="fixed top-0 right-0 left-0 h-[3px] z-[70] bg-transparent pointer-events-none" aria-hidden="true">
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-cafe-espresso2 to-cafe-rose shadow-[0_0_8px_rgba(140,63,69,0.35)] transition-[width] duration-75"
        style={{ width: '0%' }}
      />
    </div>
  )
}