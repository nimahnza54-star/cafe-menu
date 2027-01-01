import { apiFetch } from './client'

export interface Error500Data {
  code: string
  httpCode: string
  noticeTitle: string
  noticeText: string
}

export function getError500() {
  return apiFetch<Error500Data>('/error-500')
}
