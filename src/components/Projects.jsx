import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { resume } from '../data/resume'

function ProjectVisual({ project }) {
  // Abstract animated visual per project
  const palettes = {
    "01": { a: '#10B981', b: '#064e3b' },
    "02": { a: '#34D399', b: '#065f46' },
    "03": { a: '#6EE7B7', b: '#0f766e' },
  }
  const p = palettes[project.number] || palettes["01"]
  return (
    <div className="relative h-56 sm:h-64 bg-[#0a0c0f] overflow-hidden border-b border-white/5">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 70% 30%, ${p.a}22, transparent 60%)` }} />
      {/* geometric composition */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={`g-${project.number}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.a} stopOpacity="0.9" />
            <stop offset="100%" stopColor={p.a} stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="430" cy="150" r="110" stroke={p.a} strokeOpacity="0.25" />
        <circle cx="430" cy="150" r="78" stroke={p.a} strokeOpacity="0.2" />
        <circle cx="430" cy="150" r="46" stroke={p.a} strokeOpacity="0.35" fill={p.a} fillOpacity="0.04" />
        <circle cx="430" cy="150" r="5" fill={p.a} />
        <path d="M430 40 L430 260 M320 150 L540 150" stroke={p.a} strokeOpacity="0.15" />
        <path d="M120 70 L260 70 L260 210 L120 210 Z" stroke="white" strokeOpacity="0.08" />
        <path d="M140 90 L240 90 L240 190 L140 190 Z" stroke={p.a} strokeOpacity="0.25" />
        <path d="M160 130 L220 130 M160 150 L200 150 M160 170 L210 170" stroke={p.a} strokeOpacity="0.5" strokeLinecap="round" />
        <path d="M360 80 L430 150 L360 220" stroke={`url(#g-${project.number})`} strokeWidth="1.5" />
        <path d="M500 80 L430 150 L500 220" stroke="white" strokeOpacity="0.12" />
        {/* floating dots */}
        {[[90,50],[520,60],[560,240],[80,250],[300,40],[300,260]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="2" fill={p.a} fillOpacity={0.5} />
        ))}
        <rect x="60" y="240" width="80" height="1" fill={p.a} fillOpacity="0.4" />
        <rect x="60" y="248" width="50" height="1" fill="white" fillOpacity="0.15" />
      </svg>
      <div className="absolute top-5 left-5 flex items-center gap-2">
        <span className="font-display text-4xl sm:text-5xl font-bold text-white/[0.06]">{project.number}</span>
      </div>
      <div className="absolute bottom-5 left-5">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/40 border border-white/10 backdrop-blur-sm font-heading text-[10px] tracking-[0.2em] text-[#A1A1AA]">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.a }} />
          PROJECT {project.number}
        </span>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [tf, setTf] = useState({})

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const rx = ((y - r.height / 2) / r.height) * -5
    const ry = ((x - r.width / 2) / r.width) * 5
    setTf({ transform: `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`, transition: 'transform 0.08s linear' })
  }
  const onLeave = () => setTf({ transform: 'perspective(1200px) rotateX(0) rotateY(0) translateY(0)', transition: 'transform 0.4s ease' })

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={tf}
        className="group h-full bg-[#101216] border border-white/8 hover:border-[#10B981]/30 transition-colors duration-300 flex flex-col overflow-hidden"
      >
        <ProjectVisual project={project} />
        <div className="p-6 sm:p-7 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-heading text-[10px] tracking-[0.3em] text-[#10B981] mb-2">PROJECT {project.number}</p>
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-wide leading-tight group-hover:text-[#10B981] transition-colors duration-300">
                {project.title}
              </h3>
            </div>
            <div className="w-10 h-10 shrink-0 border border-white/10 flex items-center justify-center text-[#A1A1AA] group-hover:text-[#10B981] group-hover:border-[#10B981]/40 transition-all duration-300">
              <ArrowUpRight size={18} />
            </div>
          </div>

          <p className="text-[#A1A1AA] text-sm leading-relaxed mb-5">
            {project.description}
          </p>

          <ul className="space-y-2 mb-6 flex-1">
            {project.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-sm text-[#C4C4CC]">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-[#10B981] shrink-0" />
                <span className="leading-relaxed">{pt}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-5 border-t border-white/8">
            {project.technologies.map((t) => (
              <span key={t} className="px-2.5 py-1 text-[10px] font-heading tracking-[0.12em] uppercase text-[#A1A1AA] border border-white/10 bg-white/[0.02]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0c0f]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#10B981]/[0.04] blur-3xl rounded-full pointer-events-none" />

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
              PROJECTS
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight"
            >
              <span className="text-white">SELECTED</span>
              <br />
              <span className="chrome-text">PROJECTS.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 text-[#A1A1AA]"
          >
            <FolderGit2 size={18} className="text-[#10B981]" />
            <p className="text-sm font-heading tracking-wide">Built through learning & practice</p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {resume.projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center text-sm text-[#71717A] font-heading tracking-wide"
        >
          More projects coming as I keep building and learning.
        </motion.p>
      </div>
    </section>
  )
}
