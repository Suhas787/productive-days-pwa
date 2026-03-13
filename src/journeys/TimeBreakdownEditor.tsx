import { useMemo, useState } from 'react'
import { ProofTaskCard } from './proof/ProofTaskCard'

export type ScheduleItem = {
  id: string
  start: string
  end: string
  task: string
}

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16)
}

export function TimeBreakdownEditor({
  items,
  onChange,
}: {
  items: ScheduleItem[]
  onChange: (items: ScheduleItem[]) => void
}) {
  const [start, setStart] = useState('17:00')
  const [end, setEnd] = useState('18:00')
  const [task, setTask] = useState('Gym')

  const sorted = useMemo(() => {
    return [...items].sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0))
  }, [items])

  function add() {
    const next: ScheduleItem[] = [
      ...items,
      { id: uid(), start: start.trim(), end: end.trim(), task: task.trim() || 'Task' },
    ]
    onChange(next)
  }

  function remove(id: string) {
    onChange(items.filter((i) => i.id !== id))
  }

  function update(id: string, patch: Partial<ScheduleItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="grid grid-cols-2 gap-2">
          <label className="grid gap-1">
            <span className="text-[11px] text-slate-300">Start</span>
            <input
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs outline-none transition duration-300 focus:border-indigo-300/40"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-[11px] text-slate-300">End</span>
            <input
              type="time"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs outline-none transition duration-300 focus:border-indigo-300/40"
            />
          </label>
        </div>

        <label className="mt-2 grid gap-1">
          <span className="text-[11px] text-slate-300">Task</span>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs outline-none transition duration-300 focus:border-indigo-300/40"
            placeholder="Gym"
          />
        </label>

        <button
          type="button"
          onClick={add}
          className="mt-3 w-full rounded-lg bg-indigo-500/70 px-3 py-2 text-xs font-semibold text-white transition duration-300 hover:bg-indigo-500"
        >
          Add time block
        </button>
      </div>

      {sorted.length ? (
        <div className="space-y-2">
          {sorted.map((i) => (
            <div key={i.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold">
                    {i.start}–{i.end}{' '}
                    <span className="font-normal text-slate-300">·</span>{' '}
                    <span className="font-normal text-slate-200">{i.task}</span>
                  </div>
                  <div className="mt-2">
                    <ProofTaskCard
                      taskLabel={i.task}
                      startTimeHHMM={i.start}
                      onAIAnalyze={async (proof) => {
                        // Placeholder AI analysis hook.
                        // In production, call your backend to Gemini/GPT with the task+proof payload.
                        return {
                          ok: true,
                          confidence: 0.76,
                          summary: `AI placeholder: proof seems aligned with “${i.task}”.`,
                          extractedTags: proof.type === 'text' ? [i.task.toLowerCase()] : ['proof'],
                        }
                      }}
                      onRequestPenaltyReason={async (reason) => {
                        // Placeholder AI decision hook for streak keep/break.
                        // In production, call your backend to score “reason legitimacy”.
                        const keep = reason.trim().length >= 15
                        return {
                          keepStreak: keep,
                          summary: keep
                            ? 'AI placeholder: reason accepted, streak maintained.'
                            : 'AI placeholder: reason insufficient, streak broken.',
                        }
                      }}
                      onScheduleNotification={async (when) => {
                        // Placeholder pre-task notification logic.
                        // Real SMS requires a server (Twilio/etc). Push requires SW + permission.
                        const ms = when.getTime() - Date.now()
                        if (ms <= 0) return
                        window.setTimeout(() => {
                          if (Notification.permission === 'granted') {
                            new Notification(`Upcoming: ${i.task}`, {
                              body: 'Starting in 5 minutes.',
                            })
                          }
                        }, ms)
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => remove(i.id)}
                    className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] transition duration-300 hover:bg-white/10"
                  >
                    Remove
                  </button>
                  <button
                    type="button"
                    onClick={() => update(i.id, { task: 'Deep Work' })}
                    className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-[11px] transition duration-300 hover:bg-white/10"
                  >
                    Quick edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-xs text-slate-400">No time blocks yet.</div>
      )}
    </div>
  )
}

