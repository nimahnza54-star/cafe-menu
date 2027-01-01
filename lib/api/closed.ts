import { apiFetch } from './client'

export interface ClosedHourRow {
  days: string
  time: string
  highlight: boolean
}

export interface ClosedData {
  nextOpening: string
  hours: ClosedHourRow[]
}

export function getClosed() {
  return apiFetch<ClosedData>('/closed')
}