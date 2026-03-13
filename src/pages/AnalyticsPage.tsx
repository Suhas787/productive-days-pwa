import { Link } from 'react-router-dom'
import { MetaManager } from '../seo/MetaManager'
import { MindsetHelperBot } from '../ui/MindsetHelperBot'
import { AnalyticsPanel } from '../ui/AnalyticsPanel'

export function AnalyticsPage() {
  return (
    <div className="relative min-h-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      <MetaManager
        title="Home Analytics | Productive Days"
        description="Efficiency charts: completion rate, consistency score, and trend."
        path="/analytics"
      />

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Home Analytics</div>
            <div className="mt-1 text-sm text-slate-300">
              Task completion, consistency score, and performance trend.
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
              to="/command"
              className="rounded-xl bg-white/10 px-3 py-2 text-sm transition duration-300 hover:bg-white/15"
            >
              Command Center
            </Link>
          </div>
        </div>

        <div className="mt-6">
          <AnalyticsPanel />
        </div>
      </div>

      <MindsetHelperBot />
    </div>
  )
}

