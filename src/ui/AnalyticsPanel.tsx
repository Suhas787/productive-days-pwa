import { Bar, BarChart, CartesianGrid, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const completion = [{ name: 'Completion', value: 72 }]
const consistency = [{ name: 'Consistency', value: 63 }]
const trend = [
  { name: 'D1', value: 40 },
  { name: 'D2', value: 55 },
  { name: 'D3', value: 52 },
  { name: 'D4', value: 68 },
  { name: 'D5', value: 61 },
  { name: 'D6', value: 74 },
  { name: 'D7', value: 79 },
]

export function AnalyticsPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
        <div className="text-sm font-semibold">Task Completion Rate</div>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="70%" outerRadius="100%" data={completion} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="value" cornerRadius={10} fill="rgba(99,102,241,0.9)" />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-sm text-slate-300">
          Placeholder chart; wire to your saved tasks/proof scores next.
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
        <div className="text-sm font-semibold">Consistency Score</div>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="70%" outerRadius="100%" data={consistency} startAngle={90} endAngle={-270}>
              <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
              <RadialBar dataKey="value" cornerRadius={10} fill="rgba(16,185,129,0.9)" />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-sm text-slate-300">
          Based on AI proof validity (placeholder scoring).
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
        <div className="text-sm font-semibold">Performance Trend</div>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={trend}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="rgba(148,163,184,0.8)" fontSize={12} />
              <YAxis stroke="rgba(148,163,184,0.8)" fontSize={12} />
              <Tooltip />
              <Bar dataKey="value" fill="rgba(56,189,248,0.85)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-sm text-slate-300">
          Switch between 7/21/month views in the next iteration.
        </div>
      </div>
    </div>
  )
}

