import { useMemo, useState } from 'react'

type Msg = { from: 'user' | 'bot'; text: string }

function cannedAnswer(q: string) {
  const s = q.toLowerCase()
  if (s.includes('streak')) return 'Streaks are maintained when proof is verified, or when a missed-task reason is accepted by AI (placeholder).'
  if (s.includes('proof')) return 'Upload an image/text/audio proof; AI verification is currently a placeholder hook you can connect to Gemini/GPT.'
  if (s.includes('7')) return 'Go to Command Center → 7 Days to add time blocks and attach proof for each block.'
  return 'I can help with habits, timeboxing, and staying consistent. Ask about streaks, proof, or planning.'
}

export function MindsetHelperBot() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: 'Mindset Helper ready. What are you working on today?' },
  ])

  const canSend = useMemo(() => q.trim().length > 1, [q])

  function send() {
    if (!canSend) return
    const text = q.trim()
    setQ('')
    setMsgs((m) => [...m, { from: 'user', text }, { from: 'bot', text: cannedAnswer(text) }])
  }

  return (
    <div className="fixed bottom-5 right-5 z-[70]">
      {open ? (
        <div className="w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 shadow-glass backdrop-blur">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="text-sm font-semibold">Mindset Helper</div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-xs transition duration-300 hover:bg-white/10"
            >
              Close
            </button>
          </div>

          <div className="max-h-64 space-y-2 overflow-auto px-4 py-3">
            {msgs.map((m, idx) => (
              <div
                key={idx}
                className={[
                  'rounded-xl px-3 py-2 text-xs leading-relaxed',
                  m.from === 'user'
                    ? 'ml-8 border border-indigo-300/20 bg-indigo-500/10 text-slate-100'
                    : 'mr-8 border border-white/10 bg-white/5 text-slate-200',
                ].join(' ')}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="flex gap-2 border-t border-white/10 p-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') send()
              }}
              className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs outline-none transition duration-300 focus:border-indigo-300/40"
              placeholder="Ask..."
            />
            <button
              type="button"
              onClick={send}
              disabled={!canSend}
              className="rounded-xl bg-indigo-500/80 px-3 py-2 text-xs font-semibold text-white transition duration-300 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      ) : null}

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full border border-white/15 bg-white/10 px-4 py-3 text-xs font-semibold shadow-glass backdrop-blur transition duration-300 hover:bg-white/15"
        >
          Mindset Helper
        </button>
      ) : null}
    </div>
  )
}

