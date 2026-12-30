import { apiFetch } from './client'

export interface FavoriteItem {
  id: number
  name: string
  savedSettings: string
  price: number
  img: string
}

export interface FavoritesData {
  items: FavoriteItem[]
}

export function getFavorites() {
  return apiFetch<FavoritesData>('/favorites')
}