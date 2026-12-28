const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

export function toFa(num: number): string {
  return num.toLocaleString('en-US').replace(/\d/g, d => FA_DIGITS[Number(d)])
}

export function formatToman(price: number): string {
  return `${toFa(price)} تومان`
}