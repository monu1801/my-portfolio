import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, Code2, Sparkles, ShieldCheck } from 'lucide-react'
import { resume } from '../data/resume'

const iconMap = {
  code: Code2,
  sparkles: Sparkles,
  shield: ShieldCheck,
}

function CertCard({ cert, index }) {
  const Icon = iconMap[cert.icon] || BadgeCheck
  const ref = useRef(null)
  const [tf, setTf] = useState({})

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const rx = ((y - r.height / 2) / r.height) * -8
    const ry = ((x - r.width / 2) / r.width) * 8
    setTf({ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.01,1.01,1.01)`, transition: 'transform 0.08s linear' })
  }
  const onLeave = () => setTf({ transform: 'perspective(900px) rotateX(0) rotateY(0) scale3d(1,1,1)', transition: 'transform 0.4s ease' })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={tf}
        className="group relative h-full p-7 sm:p-8 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-[#10B981]/40 transition-colors duration-300 overflow-hidden"
      >
        {/* animated border glow */}
        <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: 'radial-gradient(400px circle at 50% 0%, rgba(16,185,129,0.18), transparent 60%)' }} />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#10B981]/0 group-hover:via-[#10B981]/80 to-transparent transition-all duration-500" />

        <div className="relative">
          <div className="flex items-start justify-between gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-[#10B981]/[0.08] border border-[#10B981]/25 flex items-center justify-center text-[#10B981] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-shadow duration-300">
              <Icon size={26} />
            </div>
            <span className="font-display text-xs text-white/15">0{index + 1}</span>
          </div>

          <p className="font-heading text-[10px] tracking-[0.28em] text-[#10B981] mb-3">CERTIFICATION</p>
          <h3 className="font-heading text-lg sm:text-xl font-semibold text-white leading-snug tracking-wide mb-4 min-h-[56px]">
            {cert.title}
          </h3>
          <div className="flex items-center gap-2 text-[#A1A1AA]">
            <BadgeCheck size={15} className="text-[#10B981] shrink-0" />
            <span className="text-sm font-heading tracking-wide">{cert.issuer}</span>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 w-20 h-20 border border-white/[0.04] rounded-full group-hover:border-[#10B981]/10 transition-colors duration-300" />
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0c0f]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#10B981]/[0.05] blur-3xl rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="section-label mb-6"
            >
              CERTIFICATIONS
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight"
            >
              <span className="text-white">CONTINUOUS</span>
              <br />
              <span className="chrome-text">LEARNING.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#A1A1AA] max-w-md text-base leading-relaxed md:text-right"
          >
            Certifications that reflect my commitment to learning modern technologies and professional fundamentals.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {resume.certifications.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
