export interface Shift {
  open: number // hour the cafe opens (0-23)
  close: number // hour the cafe closes (0-23) — may be < open for cross-midnight shifts
}

/**
 * Working hours (mock/about.json & mock/closed.json):
 * - Sat–Wed: 08:00 → 01:00 (next day)
 * - Thu–Fri: 09:00 → 03:00 (next day)
 *
 * JS getDay(): 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
 */
export function getShiftForDay(day: number): Shift {
  // Thu (4) & Fri (5)
  if (day === 4 || day === 5) {
    return { open: 9, close: 3 }
  }
  // Sat–Wed (6, 0, 1, 2, 3)
  return { open: 8, close: 1 }
}

export function isOpenNow(date: Date = new Date()): boolean {
  const hour = date.getHours()
  const day = date.getDay()
  const yesterday = (day + 6) % 7

  const todayShift = getShiftForDay(day)
  const yesterdayShift = getShiftForDay(yesterday)

  // Still inside the early-morning tail of yesterday's shift → open
  if (hour < yesterdayShift.close) return true

  // Past today's opening hour → open
  if (hour >= todayShift.open) return true

  return false
}
