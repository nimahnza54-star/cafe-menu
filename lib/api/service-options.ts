import { apiFetch } from './client'

export interface ServiceWifi {
  ssid: string
  password: string
  active: boolean
  subtitle: string
}

export interface ServiceRequestOption {
  id: string
  icon: string
  title: string
  subtitle: string
  color: 'rose' | 'espresso2'
}

export interface ServiceOptionsData {
  wifi: ServiceWifi
  quickRequests: ServiceRequestOption[]
}

export function getServiceOptions() {
  return apiFetch<ServiceOptionsData>('/service-options')
}