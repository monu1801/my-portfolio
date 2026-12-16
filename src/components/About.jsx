import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Cpu } from 'lucide-react'
import { resume } from '../data/resume'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0c0f]" />
      <div className="absolute inset-0 grid-bg-dense opacity-40" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#10B981]/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: visual card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* decorative background geometry */}
              <div className="absolute -top-6 -left-6 w-32 h-32 border border-[#10B981]/15 rotate-12" />
              <div className="absolute -bottom-8 -right-4 w-40 h-40 border border-white/5 -rotate-6" />
              <div className="absolute top-1/2 -right-10 w-20 h-20 border border-[#10B981]/20 rounded-full hidden sm:block" />

              <div className="relative glass p-8 sm:p-10 glow-border">
                <div className="absolute top-0 right-0 w-28 h-28" style={{ background: 'radial-gradient(circle at top right, rgba(16,185,129,0.18), transparent 70%)' }} />
                <div className="flex items-start justify-between gap-4 mb-8">
                  <div className="relative">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#101216] to-[#0a0c0f] border border-[#10B981]/30 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 grid-bg opacity-50" />
                      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(16,185,129,0.25), transparent 60%)' }} />
                      <span className="relative font-display text-3xl font-bold text-[#10B981]">MK</span>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#07080A] border border-[#10B981]/40 flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse-dot" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-[10px] tracking-[0.3em] text-[#10B981] mb-1">PROFILE</p>
                    <p className="font-heading text-xs text-[#A1A1AA] tracking-wider">SOFTWARE DEVELOPER</p>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-white mb-1">
                  {resume.name.toUpperCase()}
                </h3>
                <p className="font-heading text-sm text-[#10B981] tracking-wider mb-6">B.Sc. Information Technology</p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-[#A1A1AA]">
                    <MapPin size={16} className="text-[#10B981] shrink-0" />
                    <span className="text-sm">{resume.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A1A1AA]">
                    <GraduationCap size={16} className="text-[#10B981] shrink-0" />
                    <span className="text-sm">A.N. College, Patna</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#A1A1AA]">
                    <Cpu size={16} className="text-[#10B981] shrink-0" />
                    <span className="text-sm">Python • Web Dev • AI & Cloud</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="font-display text-xl text-white font-bold">3+</p>
                      <p className="font-heading text-[9px] tracking-[0.2em] text-[#A1A1AA] mt-1">PROJECTS</p>
                    </div>
                    <div>
                      <p className="font-display text-xl text-white font-bold">6</p>
                      <p className="font-heading text-[9px] tracking-[0.2em] text-[#A1A1AA] mt-1">SKILL AREAS</p>
                    </div>
                    <div>
                      <p className="font-display text-xl text-[#10B981] font-bold">2025</p>
                      <p className="font-heading text-[9px] tracking-[0.2em] text-[#A1A1AA] mt-1">GRADUATE</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* floating orbit ring */}
              <div className="absolute -z-0 top-10 -right-6 w-52 h-52 rounded-full border border-[#10B981]/10 animate-spin-slow pointer-events-none hidden sm:block">
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#10B981]" />
              </div>
            </div>
          </motion.div>

          {/* Right: content */}
          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="section-label mb-6"
            >
              ABOUT ME
            </motion.p>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={1}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight mb-8"
            >
              <span className="text-white">BEYOND</span>
              <br />
              <span className="chrome-text">THE CODE.</span>
            </motion.h2>

            <div className="space-y-5 mb-8">
              {resume.about.intro.map((para, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  custom={i + 2}
                  className="text-[#A1A1AA] text-base sm:text-[17px] leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={4}
              className="flex flex-wrap gap-2.5 mb-10"
            >
              {resume.about.highlights.map((h) => (
                <span
                  key={h}
                  className="px-3 py-2 text-[11px] font-heading tracking-[0.08em] text-[#D4D4D8] border border-white/10 bg-white/[0.02] hover:border-[#10B981]/40 hover:text-[#10B981] transition-colors"
                >
                  {h}
                </span>
              ))}
            </motion.div>

            <motion.blockquote
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={5}
              className="relative pl-6 border-l-2 border-[#10B981]"
            >
              <p className="font-heading text-lg sm:text-xl text-white tracking-wide leading-relaxed">
                “{resume.about.philosophy}”
              </p>
              <span className="mt-3 block font-heading text-[10px] tracking-[0.3em] text-[#10B981]">PERSONAL PHILOSOPHY</span>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
