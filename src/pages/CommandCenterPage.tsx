import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MetaManager } from '../seo/MetaManager'
import { GlassCard } from '../ui/GlassCard'
import { useProfile } from '../store/profile'
import { Journey7Days } from '../journeys/Journey7Days'

type Pillar = '7' | '21' | 'monthly' | 'yearly' | null

export function CommandCenterPage() {
  const { profile } = useProfile()
  const [pillar, setPillar] = useState<Pillar>(null)

  const educationDetail = useMemo(() => {
    if (!profile) return '—'
    if (profile.role !== 'Student') return profile.role
    return profile.educationLevel ?? 'Student'
  }, [profile])

  return (
    <div className="min-h-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      <MetaManager
        title="Personal Command Center | Productive Days"
        description="Your 4-pillar roadmap: 7 days, 21 days, monthly, yearly."
        path="/command"
      />

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-glass backdrop-blur">
            <div className="text-xs text-slate-300">Command Center</div>
            <div className="mt-1 text-sm font-semibold">
              Hello {profile?.name ?? 'there'} <span className="text-slate-300">|</span>{' '}
              <span className="text-slate-200">{educationDetail}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm transition duration-300 hover:bg-white/10"
            >
              Landing
            </Link>
            <Link
              to="/analytics"
              className="rounded-xl bg-white/10 px-3 py-2 text-sm transition duration-300 hover:bg-white/15"
            >
              Analytics
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <div className="grid gap-4 md:grid-cols-4">
            <GlassCard title="7 Days" subtitle="Fast momentum" onClick={() => setPillar('7')} />
            <GlassCard title="21 Days" subtitle="Habit reinforcement" onClick={() => setPillar('21')} />
            <GlassCard title="Monthly" subtitle="Systems and review" onClick={() => setPillar('monthly')} />
            <GlassCard title="Yearly" subtitle="Mastery arc" onClick={() => setPillar('yearly')} />
          </div>
        </div>

        <div className="mt-8">
          {pillar === '7' ? (
            <Journey7Days />
          ) : pillar ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
              <div className="text-sm font-semibold">Coming next</div>
              <div className="mt-2 text-sm text-slate-300">
                The {pillar === '21' ? '21-day' : pillar} flow is scaffolded; the 7-day flow is implemented first.
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
              <div className="text-sm font-semibold">Pick a pillar</div>
              <div className="mt-2 text-sm text-slate-300">
                Choose a roadmap card above to drill down into your schedule and proof-based tasks.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

