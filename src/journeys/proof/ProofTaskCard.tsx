import { useMemo, useState } from 'react'
import type { AIProofResult, ProofPayload, StreakDecision } from './types'

type Props = {
  taskLabel: string
  startTimeHHMM?: string
  onAIAnalyze: (proof: ProofPayload) => Promise<AIProofResult>
  onRequestPenaltyReason: (reason: string) => Promise<StreakDecision>
  onScheduleNotification: (notifyAt: Date) => Promise<void>
}

export function ProofTaskCard({
  taskLabel,
  startTimeHHMM,
  onAIAnalyze,
  onRequestPenaltyReason,
  onScheduleNotification,
}: Props) {
  const [mode, setMode] = useState<'image' | 'text' | 'audio'>('image')
  const [text, setText] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [ai, setAi] = useState<AIProofResult | null>(null)
  const [reason, setReason] = useState('')
  const [decision, setDecision] = useState<StreakDecision | null>(null)
  const [busy, setBusy] = useState(false)

  const proof: ProofPayload | null = useMemo(() => {
    if (mode === 'text') return { type: 'text', text }
    if (!file) return null
    if (mode === 'image') return { type: 'image', file }
    return { type: 'audio', file }
  }, [mode, text, file])

  async function analyze() {
    if (!proof) return
    setBusy(true)
    try {
      setDecision(null)
      const res = await onAIAnalyze(proof)
      setAi(res)
    } finally {
      setBusy(false)
    }
  }

  async function penalize() {
    setBusy(true)
    try {
      const res = await onRequestPenaltyReason(reason)
      setDecision(res)
    } finally {
      setBusy(false)
    }
  }

  async function requestNotif() {
    if (!('Notification' in window)) return
    if (Notification.permission === 'default') {
      await Notification.requestPermission()
    }
    const notifyAt = (() => {
      const base = new Date()
      if (!startTimeHHMM || !/^\d{2}:\d{2}$/.test(startTimeHHMM)) {
        return new Date(Date.now() + 5 * 60 * 1000)
      }
      const [hh, mm] = startTimeHHMM.split(':').map(Number)
      const taskStart = new Date(base)
      taskStart.setHours(hh, mm, 0, 0)
      if (taskStart.getTime() < Date.now()) taskStart.setDate(taskStart.getDate() + 1)
      return new Date(taskStart.getTime() - 5 * 60 * 1000)
    })()
    await onScheduleNotification(notifyAt)
  }

  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/40 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[11px] font-semibold text-slate-200">Proof required</div>
        <button
          type="button"
          onClick={requestNotif}
          className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] transition duration-300 hover:bg-white/10"
        >
          +5m pre-task notif
        </button>
      </div>

      <div className="mt-3 flex gap-2 text-[11px]">
        {(['image', 'text', 'audio'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m)
              setAi(null)
              setDecision(null)
              setFile(null)
            }}
            className={[
              'rounded-lg border px-2 py-1 transition duration-300',
              m === mode
                ? 'border-indigo-300/40 bg-indigo-500/20 text-slate-100'
                : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10',
            ].join(' ')}
          >
            {m.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mt-3">
        {mode === 'text' ? (
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="h-20 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs outline-none transition duration-300 focus:border-indigo-300/40"
            placeholder={`Write proof for “${taskLabel}” (e.g., what you did, duration, evidence).`}
          />
        ) : (
          <input
            type="file"
            accept={mode === 'image' ? 'image/*' : 'audio/*'}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="block w-full text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white file:transition file:duration-300 hover:file:bg-white/15"
          />
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={analyze}
          disabled={!proof || busy}
          className="rounded-lg bg-indigo-500/70 px-3 py-2 text-[11px] font-semibold text-white transition duration-300 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          AI verify (placeholder)
        </button>
        <button
          type="button"
          onClick={() => {
            setAi(null)
            setDecision(null)
            setReason('')
            setText('')
            setFile(null)
          }}
          className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[11px] transition duration-300 hover:bg-white/10"
        >
          Reset
        </button>
      </div>

      {ai ? (
        <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-semibold">
              {ai.ok ? 'Verified' : 'Not verified'} ·{' '}
              <span className="text-slate-300">confidence {(ai.confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
          <div className="mt-1 text-xs text-slate-300">{ai.summary}</div>
        </div>
      ) : null}

      <div className="mt-3">
        <div className="text-[11px] font-semibold text-slate-200">Missed task penalty</div>
        <div className="mt-1 text-[11px] text-slate-300">
          If you miss “{taskLabel}”, provide a reason; AI decides streak keep/break (placeholder).
        </div>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="mt-2 h-16 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs outline-none transition duration-300 focus:border-indigo-300/40"
          placeholder="Reason..."
        />
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={penalize}
            disabled={busy || reason.trim().length < 5}
            className="rounded-lg border border-amber-200/30 bg-amber-500/10 px-3 py-2 text-[11px] font-semibold text-amber-200 transition duration-300 hover:bg-amber-500/15 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Evaluate reason
          </button>
          {decision ? (
            <div className="text-[11px] text-slate-300">
              <span className="font-semibold text-slate-200">
                {decision.keepStreak ? 'Streak kept' : 'Streak broken'}
              </span>{' '}
              · {decision.summary}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

