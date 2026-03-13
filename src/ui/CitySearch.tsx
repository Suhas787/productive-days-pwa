import { useEffect, useMemo, useState } from 'react'

type Place = { label: string }

async function searchCities(q: string): Promise<Place[]> {
  const query = q.trim()
  if (query.length < 2) return []

  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.searchParams.set('q', query)
  url.searchParams.set('format', 'json')
  url.searchParams.set('addressdetails', '1')
  url.searchParams.set('limit', '6')

  const res = await fetch(url.toString(), {
    headers: {
      'Accept-Language': 'en',
    },
  })
  if (!res.ok) return []
  const data = (await res.json()) as Array<{ display_name: string }>
  return data.map((d) => ({ label: d.display_name }))
}

export function CitySearch({
  value,
  onChange,
}: {
  value: string
  onChange: (v: string) => void
}) {
  const [q, setQ] = useState(value)
  const [results, setResults] = useState<Place[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => setQ(value), [value])

  useEffect(() => {
    const query = q.trim()
    if (query.length < 2) {
      setResults([])
      return
    }

    const handle = window.setTimeout(async () => {
      setLoading(true)
      try {
        const places = await searchCities(query)
        setResults(places)
        setOpen(true)
      } finally {
        setLoading(false)
      }
    }, 250)

    return () => window.clearTimeout(handle)
  }, [q])

  const showResults = useMemo(() => open && results.length > 0, [open, results.length])

  return (
    <div className="relative">
      <label className="grid gap-1 text-sm">
        <span className="text-xs text-slate-300">City</span>
        <div className="relative">
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              onChange(e.target.value)
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => window.setTimeout(() => setOpen(false), 120)}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 pr-10 outline-none transition duration-300 focus:border-indigo-300/40"
            placeholder="Search your city"
          />
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
            {loading ? '…' : '⌕'}
          </div>
        </div>
      </label>

      {showResults ? (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-slate-950/95 shadow-glass backdrop-blur">
          {results.map((r) => (
            <button
              key={r.label}
              type="button"
              className="block w-full px-3 py-2 text-left text-sm text-slate-200 transition duration-300 hover:bg-white/5"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onChange(r.label)
                setQ(r.label)
                setOpen(false)
              }}
            >
              {r.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

