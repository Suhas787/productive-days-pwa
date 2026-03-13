import { useProfile } from '../store/profile'

export function ProfileBadge() {
  const { profile, clearProfile } = useProfile()

  return (
    <div className="w-[320px] rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glass backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs text-slate-300">Profile</div>
          <div className="mt-1 text-sm font-semibold">{profile?.name ?? 'Not set'}</div>
          <div className="mt-1 text-xs text-slate-300">
            {profile ? (
              <>
                {profile.role}
                {profile.role === 'Student' && profile.educationLevel ? (
                  <> · {profile.educationLevel}</>
                ) : null}
              </>
            ) : (
              'Tap + to onboard'
            )}
          </div>
        </div>

        {profile ? (
          <button
            type="button"
            onClick={clearProfile}
            className="rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-xs transition duration-300 hover:bg-white/10"
          >
            Reset
          </button>
        ) : null}
      </div>

      {profile ? (
        <div className="mt-3 space-y-1 text-xs text-slate-300">
          <div className="flex justify-between gap-3">
            <span className="opacity-70">Email</span>
            <span className="truncate text-slate-200">{profile.email}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="opacity-70">Phone</span>
            <span className="truncate text-slate-200">{profile.phoneE164}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="opacity-70">City</span>
            <span className="truncate text-slate-200">{profile.city}</span>
          </div>
        </div>
      ) : null}
    </div>
  )
}

