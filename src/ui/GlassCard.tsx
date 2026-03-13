import { motion } from 'framer-motion'

export function GlassCard({
  title,
  subtitle,
  onClick,
}: {
  title: string
  subtitle: string
  onClick: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4, rotateX: 6, rotateY: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-glass backdrop-blur transition duration-300 hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-2xl transition duration-300 group-hover:bg-indigo-500/15" />
      <div className="relative">
        <div className="text-lg font-semibold tracking-tight">{title}</div>
        <div className="mt-2 text-sm text-slate-300">{subtitle}</div>
      </div>
    </motion.button>
  )
}

