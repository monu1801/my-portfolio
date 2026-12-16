import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Award } from 'lucide-react'
import { resume } from '../data/resume'

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#07080A]" />
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-[#10B981]/[0.05] blur-3xl rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
          >
            EDUCATION
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight"
          >
            <span className="text-white">ACADEMIC</span>
            <br />
            <span className="chrome-text">JOURNEY.</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl">
          {/* vertical line */}
          <div className="absolute left-[19px] sm:left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-[#10B981]/70 via-[#10B981]/25 to-transparent" />

          <div className="space-y-8">
            {resume.education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-14 sm:pl-20"
              >
                {/* node */}
                <div className="absolute left-0 top-1">
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#07080A] border border-[#10B981]/50 flex items-center justify-center"
                    style={{ boxShadow: '0 0 0 4px rgba(16,185,129,0.06), 0 0 24px rgba(16,185,129,0.15)' }}>
                    <GraduationCap size={18} className="text-[#10B981]" />
                  </div>
                </div>

                <div className="group relative bg-[#101216]/70 border border-white/8 hover:border-[#10B981]/30 p-6 sm:p-8 transition-all duration-300">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-[#10B981]/50 via-[#10B981]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div>
                      <p className="font-heading text-[10px] tracking-[0.28em] text-[#10B981] mb-2">
                        {i === 0 ? 'GRADUATION' : i === 1 ? 'HIGHER SECONDARY' : 'SECONDARY'}
                      </p>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white leading-snug tracking-wide">
                        {edu.degree}
                      </h3>
                      <p className="mt-2 text-[#A1A1AA] text-base">{edu.institution}</p>
                    </div>
                    <div className="shrink-0 inline-flex items-center gap-2 self-start px-4 py-2 border border-[#10B981]/25 bg-[#10B981]/[0.06]">
                      <Award size={14} className="text-[#10B981]" />
                      <span className="font-heading text-sm text-white tracking-wide">{edu.score}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A1A1AA]">
                    <span className="inline-flex items-center gap-2">
                      <Calendar size={14} className="text-[#10B981]" />
                      <span className="font-heading tracking-wide">{edu.period}</span>
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:inline-block" />
                    <span className="font-heading tracking-wide text-[#71717A]">{edu.note}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
