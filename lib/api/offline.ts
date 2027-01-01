import { apiFetch } from './client'

export interface OfflineWifi {
  ssid: string
  password: string
}

export interface OfflineData {
  wifi: OfflineWifi
  noticeTitle: string
  noticeText: string
}

export function getOffline() {
  return apiFetch<OfflineData>('/offline')
}