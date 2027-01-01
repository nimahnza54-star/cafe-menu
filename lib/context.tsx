'use client'
import { createContext, useContext, useState, useRef, useCallback, useEffect, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import type { CartItem, MenuItem, ModalId, FilterCat, Combo, OriginCard, Review, FaqItem, ProductOptions } from './types'
import { getProducts } from './api/products'
import { getCombos } from './api/combos'
import { getOrigins } from './api/origins'
import { getReviews } from './api/reviews'
import { getFaqs } from './api/faqs'
import { getBranches, type Branch } from './api/branches'
import { getTicker } from './api/ticker'
import { getProductOptions } from './api/product-options'

interface AppContextValue {
  // Data from API
  products: MenuItem[]
  combos: Combo[]
  origins: OriginCard[]
  reviews: Review[]
  faqs: FaqItem[]
  branches: Branch[]
  ticker: string[]
  productOptions: ProductOptions | null
  loading: boolean
  error: string | null

  // Auth
  isLoggedIn: boolean
  userPhone: string | null
  mounted: boolean
  login: (phone: string) => void
  logout: () => void

  // UI state
  cart: CartItem[]
  favorites: Set<number>
  activeCat: FilterCat
  onlyAvailable: boolean
  searchQuery: string
  currentBranch: string
  currentTable: string
  orderMode: 'dinein' | 'takeaway'
  promoDiscount: number
  orderSubmitted: boolean
  openModalId: ModalId
  toast: { msg: string; show: boolean }
  modalItem: MenuItem | null
  modalQty: number
  sizeExtra: number
  milkExtra: number
  sizeLabel: string
  milkLabel: string
  userNote: string
  openFaqs: number[]
  promoInput: string
  payMethod: 'online' | 'pos'
  reservePeople: string
  reserveTime: string

  // Actions
  showToast: (msg: string) => void
  toggleFav: (id: number) => void
  setActiveCat: (c: FilterCat) => void
  jumpToCategory: (c: FilterCat) => void
  resetFilters: () => void
  setOnlyAvailable: (b: boolean) => void
  setSearchQuery: (q: string) => void
  setOrderMode: (m: 'dinein' | 'takeaway') => void
  openModal: (id: ModalId) => void
  closeModal: () => void
  openProductModal: (id: number) => void
  selectSize: (extra: number, label: string) => void
  selectMilk: (extra: number, label: string) => void
  changeModalQty: (d: number) => void
  confirmModalAdd: () => void
  quickAdd: (id: number) => void
  addComboToCart: (name: string, price: number, img?: string) => void
  addToCart: (item: CartItem) => void
  removeCartItem: (idx: number) => void
  updateCartItem: (idx: number, delta: number) => void
  clearCart: (silent?: boolean) => void
  applyPromo: (code?: string) => void
  setPayMethod: (m: 'online' | 'pos') => void
  selectBranch: (name: string) => void
  selectTable: (num: string) => void
  submitOrder: () => void
  toggleFaq: (idx: number) => void
  setUserNote: (n: string) => void
  setPromoInput: (p: string) => void
  setReservePeople: (p: string) => void
  setReserveTime: (t: string) => void
}

const Ctx = createContext<AppContextValue | null>(null)

const SESSION_TTL = 30 * 60 * 1000 // ۳۰ دقیقه

export function AppProvider({ children }: { children: ReactNode }) {
  // ================== API Data ==================
  const [products, setProducts] = useState<MenuItem[]>([])
  const [combos, setCombos] = useState<Combo[]>([])
  const [origins, setOrigins] = useState<OriginCard[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [faqs, setFaqs] = useState<FaqItem[]>([])
  const [branches, setBranches] = useState<Branch[]>([])
  const [ticker, setTicker] = useState<string[]>([])
  const [productOptions, setProductOptions] = useState<ProductOptions | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
   const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    Promise.all([
      getProducts(),
      getCombos(),
      getOrigins(),
      getReviews(),
      getFaqs(),
      getBranches(),
      getTicker(),
      getProductOptions(),
    ])
      .then(([p, c, o, r, f, b, t, po]) => {
        setProducts(p)
        setCombos(c)
        setOrigins(o)
        setReviews(r)
        setFaqs(f)
        setBranches(b)
        setTicker(t)
        setProductOptions(po)
      })
      .catch((e) => {
        console.error('Failed to load data:', e)
        setError(e.message || 'خطا در دریافت اطلاعات')
      })
      .finally(() => setLoading(false))
  }, [])


     // ================== Auth ==================
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userPhone, setUserPhone] = useState<string | null>(null)
  const [loginTime, setLoginTime] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem('aura_auth')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed?.phone) {
          setIsLoggedIn(true)
          setUserPhone(parsed.phone)
          // مهاجرت: اگه loginTime نبود، از الان شروع کن
          const lt = parsed.loginTime || Date.now()
          setLoginTime(lt)
          if (!parsed.loginTime) {
            try {
              localStorage.setItem('aura_auth', JSON.stringify({ ...parsed, loginTime: lt }))
            } catch {
              // ignore
            }
          }
        }
      }
    } catch {
      // ignore
    }
  }, [])

  const login = useCallback((phone: string) => {
    const now = Date.now()
    setIsLoggedIn(true)
    setUserPhone(phone)
    setLoginTime(now)
    try {
      localStorage.setItem('aura_auth', JSON.stringify({ phone, loginTime: now }))
    } catch {
      // ignore
    }
  }, [])

  const logout = useCallback(() => {
    setIsLoggedIn(false)
    setUserPhone(null)
    setLoginTime(null)
    try {
      localStorage.removeItem('aura_auth')
    } catch {
      // ignore
    }
  }, [])

  // ================== Session TTL ==================
  useEffect(() => {
    if (!isLoggedIn || !loginTime) return

    const check = () => {
      if (Date.now() - loginTime > SESSION_TTL) {
        logout()
        // مسیر فعلی رو برای بازگشت بعد از لاگین مجدد حفظ کن
        const redirect =
          pathname && pathname !== '/session-expired' && pathname !== '/auth'
            ? pathname
            : '/'
        router.push(`/session-expired?redirect=${encodeURIComponent(redirect)}`)
      }
    }

    // چک اولیه (در صورت منقضی بودن از قبل)
    check()

    const interval = setInterval(check, 60000) // هر دقیقه
    return () => clearInterval(interval)
  }, [isLoggedIn, loginTime, logout, router, pathname])


  // ================== UI State ==================
  const [cart, setCart] = useState<CartItem[]>([
    { id: 3, name: 'لته وانیل ماداگاسکار', price: 135000, qty: 1, note: '', img: '/images/latte.jpg' },
    { id: 10, name: 'کروسان بادام برشته', price: 145000, qty: 1, note: '', img: '/images/pastry.jpg' },
  ])
  const [favorites, setFavorites] = useState<Set<number>>(new Set([1, 3]))
  const [activeCat, setActiveCat] = useState<FilterCat>('all')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentBranch, setCurrentBranch] = useState('فرشته')
  const [currentTable, setCurrentTable] = useState('۴')
  const [orderMode, setOrderModeState] = useState<'dinein' | 'takeaway'>('dinein')
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [orderSubmitted, setOrderSubmitted] = useState(false)
  const [openModalId, setOpenModalId] = useState<ModalId>(null)
  const [toast, setToast] = useState({ msg: '', show: false })
  const [modalItem, setModalItem] = useState<MenuItem | null>(null)
  const [modalQty, setModalQty] = useState(1)
  const [sizeExtra, setSizeExtra] = useState(0)
  const [milkExtra, setMilkExtra] = useState(0)
  const [sizeLabel, setSizeLabel] = useState('متوسط')
  const [milkLabel, setMilkLabel] = useState('شیر معمولی')
  const [userNote, setUserNote] = useState('')
  const [openFaqs, setOpenFaqs] = useState<number[]>([0])
  const [promoInput, setPromoInput] = useState('')
  const [payMethod, setPayMethod] = useState<'online' | 'pos'>('online')
  const [reservePeople, setReservePeople] = useState('۲ نفر')
  const [reserveTime, setReserveTime] = useState('۱۸:۰۰')
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // ================== Actions ==================
  const showToast = useCallback((msg: string) => {
    setToast({ msg, show: true })
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2200)
  }, [])

  const toggleFav = (id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        showToast('از علاقه‌مندی‌ها حذف شد')
      } else {
        next.add(id)
        showToast('به علاقه‌مندی‌ها اضافه شد')
      }
      return next
    })
  }

  const jumpToCategory = (c: FilterCat) => {
    setActiveCat(c)
    document.getElementById('coffee')?.scrollIntoView({ behavior: 'smooth' })
  }

  const resetFilters = () => {
    setSearchQuery('')
    setOnlyAvailable(false)
    setActiveCat('all')
  }

  const setOrderMode = (mode: 'dinein' | 'takeaway') => {
    setOrderModeState(mode)
    showToast(
      mode === 'dinein'
        ? `سفارش حضوری (میز ${currentTable}) فعال شد`
        : 'سفارش بیرون‌بر فعال شد'
    )
  }

  const openModal = (id: ModalId) => setOpenModalId(id)
  const closeModal = () => setOpenModalId(null)

  const openProductModal = (id: number) => {
    const item = products.find((x) => x.id === id)
    if (!item) return
    setModalItem(item)
    setModalQty(1)
    setSizeExtra(0)
    setMilkExtra(0)
    setSizeLabel('متوسط')
    setMilkLabel('شیر معمولی')
    setUserNote('')
    setOpenModalId('product-modal')
  }

  const changeModalQty = (d: number) => setModalQty((q) => Math.max(1, q + d))

  const confirmModalAdd = () => {
    if (!modalItem) return
    const mods = [sizeLabel, milkLabel !== 'شیر معمولی' ? milkLabel : '', userNote]
      .filter(Boolean)
      .join(' • ')
    setCart((prev) => [
      ...prev,
      {
        id: modalItem.id,
        name: modalItem.name,
        price: modalItem.price + sizeExtra + milkExtra,
        qty: modalQty,
        note: mods,
        img: modalItem.img,
      },
    ])
    closeModal()
    showToast(`${modalItem.name} به سبد اضافه شد`)
  }

  const quickAdd = (id: number) => {
    const item = products.find((x) => x.id === id)
    if (!item || !item.available) return
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id && !c.note)
      if (existing)
        return prev.map((c) =>
          c.id === id && !c.note ? { ...c, qty: c.qty + 1 } : c
        )
      return [
        ...prev,
        { id: item.id, name: item.name, price: item.price, qty: 1, note: '', img: item.img },
      ]
    })
    showToast(`${item.name} به سبد اضافه شد`)
  }

  const addComboToCart = (name: string, price: number, img?: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.name === name)
      if (existing)
        return prev.map((c) =>
          c.name === name ? { ...c, qty: c.qty + 1 } : c
        )
      return [...prev, { name, price, qty: 1, note: 'پکیج ویژه فصل', img }]
    })
    showToast(`${name} به سبد اضافه شد`)
  }

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (c) => c.id === item.id && c.note === item.note && c.price === item.price
      )
      if (existingIndex >= 0) {
        return prev.map((c, i) =>
          i === existingIndex ? { ...c, qty: c.qty + item.qty } : c
        )
      }
      return [...prev, item]
    })
  }

  const removeCartItem = (idx: number) => {
    setCart((prev) => prev.filter((_, i) => i !== idx))
  }

  const updateCartItem = (idx: number, delta: number) => {
    setCart((prev) => {
      const copy = [...prev]
      copy[idx] = { ...copy[idx], qty: copy[idx].qty + delta }
      if (copy[idx].qty <= 0) copy.splice(idx, 1)
      return copy
    })
  }

  const clearCart = useCallback(
    (silent?: boolean) => {
      setCart([])
      setPromoDiscount(0)
      setOrderSubmitted(false)
      if (!silent) showToast('سبد خرید خالی شد')
    },
    [showToast]
  )

  const applyPromo = (code?: string) => {
    const c = (code ?? promoInput).trim().toUpperCase()
    if (c === 'AURA10' || c === 'WINTER20') {
      setPromoDiscount(c === 'WINTER20' ? 0.2 : 0.1)
      showToast(`کد تخفیف ${c} اعمال شد`)
    } else {
      showToast('کد تخفیف نامعتبر است (امتحان کنید: AURA10)')
    }
  }

  const selectBranch = (name: string) => setCurrentBranch(name)
  const selectTable = (num: string) => setCurrentTable(num)

  const submitOrder = () => {
    if (cart.length === 0) return
    setOrderSubmitted(true)
    showToast('سفارش شما به باریستا ارسال شد')
  }

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  const value: AppContextValue = {
    products, combos, origins, reviews, faqs, branches, ticker,
    productOptions, loading, error,
    isLoggedIn, userPhone, mounted, login, logout,
    cart, favorites, activeCat, onlyAvailable, searchQuery, currentBranch, currentTable,
    orderMode, promoDiscount, orderSubmitted, openModalId, toast, modalItem, modalQty,
    sizeExtra, milkExtra, sizeLabel, milkLabel, userNote, openFaqs, promoInput, payMethod,
    reservePeople, reserveTime,
    showToast, toggleFav, setActiveCat, jumpToCategory, resetFilters,
    setOnlyAvailable, setSearchQuery, setOrderMode, openModal, closeModal, openProductModal,
    selectSize: (e, l) => { setSizeExtra(e); setSizeLabel(l) },
    selectMilk: (e, l) => { setMilkExtra(e); setMilkLabel(l) },
    changeModalQty, confirmModalAdd, quickAdd, addComboToCart,
    addToCart, removeCartItem, updateCartItem, clearCart,
    applyPromo, setPayMethod, selectBranch, selectTable, submitOrder, toggleFaq,
    setUserNote, setPromoInput, setReservePeople, setReserveTime,
  }

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}