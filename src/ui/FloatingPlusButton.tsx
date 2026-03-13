export function FloatingPlusButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-white/10 px-5 py-4 text-xl font-semibold shadow-glass backdrop-blur transition duration-300 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      aria-label="Open onboarding"
    >
      +
    </button>
  )
}

