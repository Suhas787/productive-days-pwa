import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MarqueeHeader } from '../ui/MarqueeHeader'
import { FloatingPlusButton } from '../ui/FloatingPlusButton'
import { OnboardingModal } from '../ui/OnboardingModal'
import { ProfileBadge } from '../ui/ProfileBadge'
import { MetaManager } from '../seo/MetaManager'
import { useProfile } from '../store/profile'

export function LandingPage() {
  const { profile } = useProfile()
  const [open, setOpen] = useState(false)

  const educationDetail = useMemo(() => {
    if (!profile) return ''
    if (profile.role !== 'Student') return profile.role
    return profile.educationLevel ?? 'Student'
  }, [profile])

  return (
    <div className="relative min-h-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      <MetaManager
        title="Productive Days App | Proof-based Productivity"
        description="Productive Days is a proof-based productivity PWA for 7 days, 21 days, monthly and yearly consistency."
        path="/"
      />

      <div className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/40 backdrop-blur">
        <MarqueeHeader text="WELCOME TO PRODUCTIVE DAYS — MASTER YOUR MINDSET — 7 DAYS, 21 DAYS, 1 YEAR." />
      </div>

      <div className="absolute right-4 top-14 z-30 md:top-16">
        <ProfileBadge />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              Build consistency with proof.
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">
              Plan your day, upload proof (image/text/audio), and keep a streak
              that actually means something.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/command"
                className="rounded-xl bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur transition duration-300 hover:bg-white/15"
              >
                Open Command Center
              </Link>
              <Link
                to="/analytics"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium backdrop-blur transition duration-300 hover:bg-white/10"
              >
                View Analytics
              </Link>
            </div>

            {profile ? (
              <p className="mt-6 text-sm text-slate-300">
                Signed in as <span className="font-semibold text-slate-100">{profile.name}</span>
                {educationDetail ? (
                  <>
                    {' '}
                    · <span className="text-slate-200">{educationDetail}</span>
                  </>
                ) : null}
              </p>
            ) : (
              <p className="mt-6 text-sm text-slate-300">
                Tap the <span className="font-semibold text-slate-100">+</span>{' '}
                button to set up your profile.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
            <div className="text-sm font-semibold">Proof-based tasks</div>
            <div className="mt-2 text-sm text-slate-300">
              No checkboxes. Upload proof and let AI validate it (placeholder).
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
            <div className="text-sm font-semibold">Streak logic</div>
            <div className="mt-2 text-sm text-slate-300">
              Missed a task? Provide a reason; AI decides streak keep/break (placeholder).
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur">
            <div className="text-sm font-semibold">PWA-ready</div>
            <div className="mt-2 text-sm text-slate-300">
              Installable, fast, offline-friendly shell, and push notification hooks.
            </div>
          </div>
        </div>
      </div>

      <FloatingPlusButton onClick={() => setOpen(true)} />
      <OnboardingModal open={open} onClose={() => setOpen(false)} />
    </div>
  )
}

