export type CategoryKey = 'espresso' | 'brew' | 'cold' | 'tea' | 'pastry' | 'food'
export type FilterCat = CategoryKey | 'all' | 'fav'



export interface MenuItem {
  id: number
  cat: CategoryKey
  catTitle: string
  name: string
  desc: string
  price: number
  img: string
  tag: string
  available: boolean
  // Detail page fields:
  rating?: number
  reviewCount?: number
  prepTime?: number
  calories?: number
  caffeine?: 'high' | 'medium' | 'low' | 'none'
  hasPlantMilk?: boolean
    vegan?: boolean 
  longDescription?: string
  detailBadge?: string
}

export interface ProductOption {
  id: string
  label: string
  extra: number
  note?: string
}

export interface ProductOptions {
  sizes: ProductOption[]
  milks: ProductOption[]
  sweetness: ProductOption[]
  temperature: ProductOption[]
  addons: ProductOption[]
}




export interface MenuItem {
  id: number
  cat: CategoryKey
  catTitle: string
  name: string
  desc: string
  price: number
  img: string
  tag: string
  available: boolean
}

export interface CartItem {
  id?: number
  name: string
  price: number
  qty: number
  note: string
}

export type ModalId =
  | 'fav-modal' | 'product-modal' | 'cart-modal'
  | 'reserve-modal' | 'branch-modal' | 'service-modal'
  | 'loyalty-modal' | 'info-modal' | null

export interface OriginCard {
  region: string
  altitude: string
  name: string
  desc: string
  roastLevel: string
  roastPercent: number
  tags: string[]
}

export interface Review {
  stars: string
  text: string
  author: string
  meta: string
}

export interface FaqItem { q: string; a: string }

export interface Combo {
  id: number
  badge: string
  title: string
  desc: string
  oldPrice: number
  newPrice: number
  img: string
  cartName: string
}