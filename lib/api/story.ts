import { apiFetch } from './client'

export type StoryColor = 'rose' | 'espresso2'

export interface StoryFact {
  label: string
  value: string
  color: StoryColor
}

export interface StoryEvent {
  id: string
  title: string
  date: string
  spotsLeft: string
  description: string
  icon: string
  primary: boolean
  dateColor: StoryColor
}

export interface StoryData {
  heroImage: string
  heroBadge: string
  headline: string
  storyText: string
  facts: StoryFact[]
  events: StoryEvent[]
}

export function getStory() {
  return apiFetch<StoryData>('/story')
}