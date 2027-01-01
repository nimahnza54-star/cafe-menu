'use client'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { toFa } from '@/lib/utils'
import {
  getNotifications,
  type NotificationItem,
  type NotificationCategory,
  type NotificationIconVariant,
} from '@/lib/api/notifications'
import { readLS, writeLS } from '@/lib/storage'

type FilterKey = 'all' | NotificationCategory

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'همه اعلان‌ها' },
  { key: 'order', label: 'وضعیت سفارش‌ها' },
  { key: 'club', label: 'باشگاه و تخفیف‌ها' },
]

const ICON_CLASS: Record<NotificationIconVariant, string> = {
  'solid-rose': 'bg-cafe-rose text-cafe-card',
  'outline-rose': 'bg-cafe-photo border border-cafe-rose text-cafe-rose',
  'outline-espresso': 'bg-cafe-photo border border-cafe-line-strong text-cafe-espresso2',
  'outline-muted': 'bg-cafe-photo border border-cafe-line text-cafe-muted',
}

export default function NotificationsPage() {
  const { currentBranch, currentTable, showToast } = useApp()

  const [items, setItems] = useState<NotificationItem[]>([])
  const [filter, setFilter] = useState<FilterKey>('all')
  const [loading, setLoading] = useState(true)
  const [readIds, setReadIds] = useState<string[]>([])

  useEffect(() => {
    const saved = readLS<unknown>('aura_notifications_read', [])
    const ids = Array.isArray(saved)
      ? saved.filter((x): x is string => typeof x === 'string')
      : []
    setReadIds(ids)
    getNotifications()
      .then((data) =>
        setItems(
          data.notifications.map((n) =>
            ids.includes(n.id) ? { ...n, unread: false } : n
          )
        )
      )
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    return filter === 'all'
      ? items
      : items.filter((i) => i.category === filter)
  }, [items, filter])

  const unreadCount = items.filter((i) => i.unread).length

  const handleMarkRead = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, unread: false } : i)))
    if (readIds.includes(id)) return
    const nextIds = [...readIds, id]
    setReadIds(nextIds)
    writeLS('aura_notifications_read', nextIds)
  }

  const handleMarkAllRead = () => {
    if (unreadCount === 0) return
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })))
    const nextIds = Array.from(new Set([...readIds, ...items.map((i) => i.id)]))
    setReadIds(nextIds)
    writeLS('aura_notifications_read', nextIds)
    showToast('تمام اعلان‌ها خوانده شدند')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cafe-bg flex items-center justify-center">
        <div className="text-cafe-muted text-sm animate-pulse">در حال بارگذاری...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-cafe-bg relative">
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 36% at 50% 0%, rgba(140, 63, 69, 0.06), transparent 65%)',
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 bg-cafe-bg/94 backdrop-blur-[14px] border-b border-cafe-line">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          <Link
            href="/#coffee"
            className="inline-flex items-center gap-1.5 px-3 md:px-4 py-2 border border-cafe-line bg-cafe-card text-cafe-espresso2 text-[11px] font-semibold rounded-full hover:border-cafe-rose hover:text-cafe-rose transition shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            <span className="hidden sm:inline">بازگشت به منوی کافه</span>
            <span className="sm:hidden">بازگشت</span>
          </Link>

          <h1 className="text-[13px] md:text-[16px] font-bold text-cafe-ink text-center flex-1 min-w-0 tabular-nums">
            اعلان‌ها و پیام‌های زنده ({toFa(unreadCount)} خوانده‌نشده)
          </h1>

          <button
            type="button"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
            className="px-3 md:px-4 py-2 rounded-full bg-cafe-rose text-cafe-card text-[11px] md:text-[12px] font-semibold hover:bg-cafe-rose-dark transition shadow-[0_4px_14px_rgba(140,63,69,0.22)] disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <span className="hidden md:inline">علامت‌گذاری همه به‌عنوان خوانده‌شده</span>
            <span className="md:hidden">خوانده شد</span>
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="relative z-[1] flex-1 py-6 md:py-9">
        <div className="max-w-[960px] w-full mx-auto px-4 md:px-6 flex flex-col gap-4 md:gap-5">
          {/* Filter bar */}
          <div className="flex items-center justify-between gap-2 md:gap-4 flex-wrap">
            <div className="flex gap-1.5 md:gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[11px] md:text-[12px] font-semibold transition ${
                    filter === f.key
                      ? 'bg-cafe-rose text-cafe-card shadow-[0_4px_12px_rgba(140,63,69,0.22)]'
                      : 'bg-cafe-card border border-cafe-line text-cafe-muted hover:border-cafe-rose hover:text-cafe-rose'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] md:text-[12px] font-semibold text-cafe-rose tabular-nums hidden sm:inline">
              میز {currentTable} • شعبه {currentBranch}
            </span>
          </div>

          {/* Notifications list */}
          {filtered.length === 0 ? (
            <div className="p-8 md:p-12 rounded-[24px] bg-cafe-card border border-cafe-line-strong flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-full bg-cafe-photo border border-cafe-line-strong flex items-center justify-center text-cafe-rose">
                <span className="material-symbols-outlined text-[32px]">
                  notifications_off
                </span>
              </div>
              <h2 className="text-[16px] md:text-[18px] font-bold text-cafe-ink">
                اعلانی با این فیلتر پیدا نشد
              </h2>
              <p className="text-[12px] md:text-[13px] text-cafe-muted">
                فیلتر را تغییر دهید یا همه اعلان‌ها را ببینید.
              </p>
              {filter !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="px-5 md:px-6 py-2.5 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-semibold hover:bg-cafe-rose-dark transition"
                >
                  نمایش همه اعلان‌ها
                </button>
              ) : (
                <Link
                  href="/#coffee"
                  className="px-5 md:px-6 py-2.5 rounded-[12px] bg-cafe-rose text-cafe-card text-[12px] md:text-[13px] font-semibold hover:bg-cafe-rose-dark transition"
                >
                  بازگشت به منو
                </Link>
              )}
            </div>
          ) : (
            <section className="flex flex-col gap-3 md:gap-4">
              {filtered.map((item) => {
                const iconClass = ICON_CLASS[item.variant] || ICON_CLASS['outline-muted']
                return (
                  <article
                    key={item.id}
                    onClick={() => handleMarkRead(item.id)}
                    className={`p-4 md:p-5 rounded-[24px] bg-cafe-card backdrop-blur-xl border flex items-center justify-between gap-3 md:gap-4 transition ${
                      item.unread
                        ? 'border-cafe-rose shadow-[0_8px_22px_rgba(140,63,69,0.22)] cursor-pointer'
                        : 'border-cafe-line'
                    }`}
                  >
                    <div className="flex items-center gap-3 md:gap-4 min-w-0 flex-1">
                      <div
                        className={`w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0 ${iconClass}`}
                      >
                        <span className="material-symbols-outlined text-[22px] md:text-[24px]">
                          {item.icon}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1 min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[13px] md:text-[16px] font-bold text-cafe-ink">
                            {item.title}
                          </span>
                          {item.unread && (
                            <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-cafe-rose shrink-0" />
                          )}
                        </div>
                        <p className="text-[12px] md:text-[13px] text-cafe-muted leading-[1.7]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] md:text-[12px] font-semibold text-cafe-rose shrink-0 whitespace-nowrap">
                      {item.time}
                    </span>
                  </article>
                )
              })}
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cafe-espresso2 bg-cafe-espresso text-[#d8cbbd] text-[11px] py-5 text-center">
        رُستری قهوه آورا · پناهگاه گرما در سرمای قطب · شعبه {currentBranch}
      </footer>
    </div>
  )
}