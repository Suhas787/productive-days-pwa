import { motion, useReducedMotion } from 'framer-motion'

export function MarqueeHeader({ text }: { text: string }) {
  const reduced = useReducedMotion()

  const content = (
    <div className="flex items-center gap-10 whitespace-nowrap px-6 py-3 text-xs font-semibold tracking-[0.28em] text-slate-200/90 md:text-sm">
      <span className="opacity-90">{text}</span>
      <span className="opacity-60">{text}</span>
      <span className="opacity-40">{text}</span>
    </div>
  )

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-950/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-950/80 to-transparent" />

      <motion.div
        className="pd-marquee flex w-max"
        aria-label={text}
        animate={
          reduced
            ? undefined
            : {
                x: ['0%', '-50%'],
              }
        }
        transition={
          reduced
            ? undefined
            : {
                duration: 12,
                ease: 'linear',
                repeat: Infinity,
              }
        }
        style={{
          transform: reduced ? undefined : 'translate3d(0,0,0)',
        }}
      >
        {content}
        {content}
      </motion.div>
    </div>
  )
}

