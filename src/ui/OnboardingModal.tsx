import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { type StudentEducationLevel, type Profile, type UserRole, useProfile } from '../store/profile'
import { CitySearch } from './CitySearch'

type Props = { open: boolean; onClose: () => void }

function nowIso() {
  return new Date().toISOString()
}

function normalizePhone(countryCode: string, local: string) {
  const cc = countryCode.replace(/[^\d+]/g, '')
  const num = local.replace(/[^\d]/g, '')
  const withPlus = cc.startsWith('+') ? cc : `+${cc}`
  return `${withPlus}${num}`
}

export function OnboardingModal({ open, onClose }: Props) {
  const { upsertProfile } = useProfile()

  const [name, setName] = useState('')
  const [age, setAge] = useState<number>(18)
  const [role, setRole] = useState<UserRole>('Student')
  const [educationLevel, setEducationLevel] = useState<StudentEducationLevel>('Degree')
  const [email, setEmail] = useState('')
  const [countryCode, setCountryCode] = useState('+91')
  const [phoneLocal, setPhoneLocal] = useState('')
  const [city, setCity] = useState('')

  const canSubmit = useMemo(() => {
    const phoneE164 = normalizePhone(countryCode, phoneLocal)
    return (
      name.trim().length >= 2 &&
      Number.isFinite(age) &&
      age >= 8 &&
      age <= 110 &&
      email.includes('@') &&
      phoneE164.length >= 8 &&
      city.trim().length >= 2
    )
  }, [name, age, email, countryCode, phoneLocal, city])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  function submit() {
    if (!canSubmit) return
    const phoneE164 = normalizePhone(countryCode, phoneLocal)
    const profile: Profile = {
      name: name.trim(),
      age,
      role,
      educationLevel: role === 'Student' ? educationLevel : undefined,
      email: email.trim(),
      phoneE164,
      city: city.trim(),
      createdAtIso: nowIso(),
    }
    upsertProfile(profile)
    onClose()
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-4 md:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            onClick={onClose}
            aria-label="Close onboarding"
          />

          <motion.div
            className="relative w-full max-w-xl rounded-2xl border border-white/10 bg-slate-950/70 p-5 shadow-glass backdrop-blur"
            initial={{ y: 16, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 16, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-slate-300">Universal onboarding</div>
                <div className="mt-1 text-lg font-semibold">Create your profile</div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-xs transition duration-300 hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <label className="grid gap-1 text-sm">
                <span className="text-xs text-slate-300">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                  placeholder="Your name"
                />
              </label>

              <label className="grid gap-1 text-sm">
                <span className="text-xs text-slate-300">Age</span>
                <input
                  value={Number.isFinite(age) ? age : ''}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                  type="number"
                  min={8}
                  max={110}
                />
              </label>

              <label className="grid gap-1 text-sm">
                <span className="text-xs text-slate-300">Role</span>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                >
                  <option value="Student">Student</option>
                  <option value="Professional">Professional</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              {role === 'Student' ? (
                <label className="grid gap-1 text-sm">
                  <span className="text-xs text-slate-300">Education</span>
                  <select
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value as StudentEducationLevel)}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                  >
                    <option value="10th">10th</option>
                    <option value="PUC">PUC</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Degree">Degree</option>
                  </select>
                </label>
              ) : (
                <div className="hidden md:block" />
              )}

              <label className="grid gap-1 text-sm md:col-span-2">
                <span className="text-xs text-slate-300">Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                  type="email"
                  placeholder="you@example.com"
                />
              </label>

              <div className="grid gap-1 text-sm">
                <span className="text-xs text-slate-300">Country code</span>
                <input
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                  placeholder="+91"
                />
              </div>

              <div className="grid gap-1 text-sm">
                <span className="text-xs text-slate-300">Phone</span>
                <input
                  value={phoneLocal}
                  onChange={(e) => setPhoneLocal(e.target.value)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none transition duration-300 focus:border-indigo-300/40"
                  placeholder="9876543210"
                  inputMode="numeric"
                />
              </div>

              <div className="md:col-span-2">
                <CitySearch value={city} onChange={setCity} />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-400">
                Saved locally and immediately reflected on the landing page.
              </div>

              <button
                type="button"
                onClick={submit}
                disabled={!canSubmit}
                className="rounded-xl bg-indigo-500/80 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

