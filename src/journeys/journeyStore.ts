import type { ScheduleItem } from './TimeBreakdownEditor'

const LS_KEY = 'productiveDays.journey7.v1'

export type Journey7State = {
  startedAtIso?: string
  schedule?: Record<number, ScheduleItem[]>
}

export function loadJourney7(): Journey7State {
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw) as Journey7State
    return parsed
  } catch {
    return {}
  }
}

export function saveJourney7(state: Journey7State) {
  localStorage.setItem(LS_KEY, JSON.stringify(state))
}

