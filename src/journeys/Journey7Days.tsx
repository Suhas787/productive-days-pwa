import { useMemo, useState } from 'react'
import { format } from '../utils/dates'
import { TimeBreakdownEditor, type ScheduleItem } from './TimeBreakdownEditor'
import { DayColumn } from './DayColumn'
import { loadJourney7, saveJourney7 } from './journeyStore'

export function Journey7Days() {
  const initial = useMemo(() => loadJourney7(), [])
  const [startedAtIso] = useState<string>(initial.startedAtIso ?? new Date().toISOString())
  const [schedule, setSchedule] = useState<Record<number, ScheduleItem[]>>(initial.schedule ?? {})

  function updateDay(day: number, items: ScheduleItem[]) {
    const next = { ...schedule, [day]: items }
    setSchedule(next)
    saveJourney7({ startedAtIso, schedule: next })
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">7 Days</div>
          <div className="mt-1 text-sm text-slate-300">
            Your Journey Started on <span className="text-slate-100">{format(startedAtIso)}</span>
          </div>
        </div>
        <div className="text-xs text-slate-400">Proof + streak logic is on each task.</div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-7">
        {Array.from({ length: 7 }).map((_, idx) => {
          const day = idx + 1
          const items = schedule[day] ?? []
          return (
            <DayColumn key={day} day={day}>
              <TimeBreakdownEditor items={items} onChange={(next) => updateDay(day, next)} />
            </DayColumn>
          )
        })}
      </div>
    </div>
  )
}

