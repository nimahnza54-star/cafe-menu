import { apiFetch } from './client'

export type NotificationCategory = 'order' | 'club'
export type NotificationIconVariant =
  | 'solid-rose'
  | 'outline-rose'
  | 'outline-espresso'
  | 'outline-muted'

export interface NotificationItem {
  id: string
  category: NotificationCategory
  variant: NotificationIconVariant
  icon: string
  title: string
  description: string
  time: string
  unread: boolean
}

export interface NotificationsData {
  notifications: NotificationItem[]
}

export function getNotifications() {
  return apiFetch<NotificationsData>('/notifications')
}