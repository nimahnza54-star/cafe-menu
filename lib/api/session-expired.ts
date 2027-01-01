import { apiFetch } from './client'

export interface SessionExpiredData {
  httpCode: string
  noticeTitle: string
  noticeText: string
  protectionLabel: string
  protectionTitle: string
  protectionText: string
}

export function getSessionExpired() {
  return apiFetch<SessionExpiredData>('/session-expired')
}