import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Globe, Database, Cloud, Shield, Wrench } from 'lucide-react'
import { resume } from '../data/resume'

const icons = {
  Programming: Code2,
  'Web Development': Globe,
  Database: Database,
  'Cloud & AI': Cloud,
  Cybersecurity: Shield,
  Tools: Wrench,
}

function SkillCard({ category, items, index }) {
  const ref = useRef(null)
  const [style, setStyle] = useState({})
  const Icon = icons[category] || Code2

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const rx = ((y - r.height / 2) / r.height) * -10
    const ry = ((x - r.width / 2) / r.width) * 10
    setStyle({
      transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`,
      transition: 'transform 0.08s linear',
    })
  }
  const onLeave = () => {
    setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)', transition: 'transform 0.35s ease' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={style}
        className="group relative h-full p-6 sm:p-7 bg-[#101216]/80 border border-white/8 hover:border-[#10B981]/40 transition-colors duration-300 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: 'radial-gradient(300px circle at var(--mx, 50%) var(--my, 30%), rgba(16,185,129,0.12), transparent 70%)' }} />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#10B981]/0 group-hover:via-[#10B981]/70 to-transparent transition-all duration-500" />
        <div className="relative">
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 flex items-center justify-center border border-[#10B981]/25 bg-[#10B981]/[0.06] text-[#10B981] group-hover:bg-[#10B981]/10 group-hover:shadow-[0_0_25px_rgba(16,185,129,0.15)] transition-all duration-300">
              <Icon size={22} />
            </div>
            <span className="font-display text-xs text-white/15 tracking-widest">0{index + 1}</span>
          </div>
          <h3 className="font-heading text-lg sm:text-xl font-semibold text-white tracking-wide mb-4 group-hover:text-[#10B981] transition-colors duration-300">
            {category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center px-3 py-1.5 text-[12px] font-heading tracking-wide text-[#D4D4D8] bg-white/[0.03] border border-white/8 group-hover:border-[#10B981]/15 transition-colors"
              >
                <span className="w-1 h-1 rounded-full bg-[#10B981] mr-2 shrink-0" />
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="absolute bottom-3 right-3 w-6 h-px bg-[#10B981]/50" />
          <span className="absolute bottom-3 right-3 w-px h-6 bg-[#10B981]/50" />
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#07080A]" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#10B981]/[0.04] blur-3xl pointer-events-none" />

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
              SKILLS
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight"
            >
              <span className="text-white">TECHNICAL</span>
              <br />
              <span className="chrome-text">ARSENAL.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#A1A1AA] max-w-md text-base leading-relaxed md:text-right"
          >
            A practical toolkit built through coursework, projects, and self-learning — focused on writing clean code and solving real problems.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resume.skills.map((group, i) => (
            <SkillCard key={group.category} category={group.category} items={group.items} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
