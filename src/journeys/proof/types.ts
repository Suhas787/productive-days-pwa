export type ProofPayload =
  | { type: 'image'; file: File }
  | { type: 'audio'; file: File }
  | { type: 'text'; text: string }

export type AIProofResult = {
  ok: boolean
  confidence: number
  summary: string
  extractedTags: string[]
}

export type StreakDecision = { keepStreak: boolean; summary: string }

