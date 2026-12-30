import { apiFetch } from './client'

export interface LoyaltyHistoryItem {
  id: string
  title: string
  subtitle: string
  delta: number
  type: 'earn' | 'redeem'
}

export interface LoyaltyReward {
  id: number
  title: string
  desc: string | null
  cost: number
  img: string | null
  icon: string | null
}

export interface LoyaltyData {
  points: number
  tier: string
  nextTier: string
  nextTierThreshold: number
  referralCode: string
  referralBonus: number
  pointValue: number
  history: LoyaltyHistoryItem[]
  rewards: LoyaltyReward[]
}

export function getLoyalty() {
  return apiFetch<LoyaltyData>('/loyalty')
}