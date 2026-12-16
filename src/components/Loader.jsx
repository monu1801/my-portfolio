import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07080A]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
      aria-label="Loading"
    >
      <div className="relative flex flex-col items-center gap-8">
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-2xl bg-[#10B981]/20 scale-150" />
          <motion.div
            className="relative w-24 h-24 rounded-2xl border border-[#10B981]/40 flex items-center justify-center"
            animate={{ rotate: [0, 90, 90, 0], borderRadius: ["16px", "50%", "16px", "16px"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ boxShadow: '0 0 40px rgba(16,185,129,0.15), inset 0 0 30px rgba(16,185,129,0.05)' }}
          >
            <span className="font-display text-2xl font-bold tracking-widest text-[#10B981]">MK</span>
          </motion.div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="font-heading text-[11px] tracking-[0.45em] text-[#A1A1AA] uppercase">Initializing Portfolio</p>
          <div className="w-48 h-[2px] bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-gradient-to-r from-[#10B981] to-[#34D399]"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: "50%" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
