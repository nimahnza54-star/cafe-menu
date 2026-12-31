import { apiFetch } from './client'

export interface ProfileOption {
  id: string
  label: string
}

export interface ProfilePreferences {
  milk: string
  sugar: string
}

export interface ProfileNotifications {
  orderStatus: boolean
  weeklyOffers: boolean
}

export interface ProfileData {
  name: string
  email: string
  phone: string
  memberSince: string
  tier: string
  preferences: ProfilePreferences
  notifications: ProfileNotifications
  milkOptions: ProfileOption[]
  sugarOptions: ProfileOption[]
}

export function getProfile() {
  return apiFetch<ProfileData>('/profile')
}