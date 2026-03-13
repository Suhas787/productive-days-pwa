import { useCallback, useEffect, useMemo, useState } from 'react'

export type UserRole = 'Student' | 'Professional' | 'Other'
export type StudentEducationLevel = '10th' | 'PUC' | 'Diploma' | 'Degree'

export type Profile = {
  name: string
  age: number
  role: UserRole
  educationLevel?: StudentEducationLevel
  email: string
  phoneE164: string
  city: string
  createdAtIso: string
}

const LS_KEY = 'productiveDays.profile.v1'

function safeParseProfile(raw: string | null): Profile | null {
  if (!raw) return null
  try {
    const obj = JSON.parse(raw) as Profile
    if (!obj?.name || !obj?.email || !obj?.phoneE164 || !obj?.city) return null
    return obj
  } catch {
    return null
  }
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(() =>
    safeParseProfile(localStorage.getItem(LS_KEY)),
  )

  useEffect(() => {
    if (!profile) return
    localStorage.setItem(LS_KEY, JSON.stringify(profile))
  }, [profile])

  const upsertProfile = useCallback((p: Profile) => setProfile(p), [])
  const clearProfile = useCallback(() => {
    localStorage.removeItem(LS_KEY)
    setProfile(null)
  }, [])

  return useMemo(
    () => ({ profile, upsertProfile, clearProfile }),
    [profile, upsertProfile, clearProfile],
  )
}

