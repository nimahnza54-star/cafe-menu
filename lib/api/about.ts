import { apiFetch } from './client'

export interface AboutAmenity {
  icon: string
  label: string
  color: 'primary' | 'secondary' | 'tertiary'
}

export interface AboutHourRow {
  days: string
  time: string
  highlight: boolean
}

export interface AboutData {
  heroImage: string
  branchBadge: string
  branchName: string
  rating: string
  openStatus: string
  amenities: AboutAmenity[]
  hours: AboutHourRow[]
  phone: string
  phoneRaw: string
  rules: string
}

export function getAbout() {
  return apiFetch<AboutData>('/about')
}