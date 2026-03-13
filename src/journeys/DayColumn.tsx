import type { ReactNode } from 'react'

export function DayColumn({ day, children }: { day: number; children: ReactNode }) {
  return (
    <div className="min-h-[280px] rounded-2xl border border-white/10 bg-slate-950/40 p-3 shadow-glass backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-semibold">Day {day}</div>
      </div>
      {children}
    </div>
  )
}

