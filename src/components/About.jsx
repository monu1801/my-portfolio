import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { resume } from '../data/resume'
import SectionHeading from './SectionHeading'

const tools = ['Python', 'Java', 'C++', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Git', 'Generative AI', 'Vertex AI']

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative border-t border-white/[.07] py-24 md:py-32">
      <div className="mx-auto max-w-[1160px] px-6 md:px-12">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65 }}>
            <SectionHeading eyebrow="A little about me" title="Curiosity in. Useful software out." titleId="about-heading" />
            <div className="mt-6 space-y-4">
              {resume.about.map((paragraph, index) => <motion.p key={paragraph} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: index * .1 }} className="max-w-xl text-[15px] font-light leading-[1.85] text-muted md:text-base">{paragraph}</motion.p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2"><GraduationCap size={16} className="text-accent"/>B.Sc. Information Technology · 2025</span>
              <span className="inline-flex items-center gap-2"><MapPin size={16} className="text-accent"/>{resume.location}</span>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-2 border-t border-white/10 pt-6">
              <div><p className="font-display text-3xl font-semibold tracking-tight text-white">3<span className="text-accent">.</span></p><p className="mt-1 text-xs uppercase tracking-[.16em] text-subtle">Completed education stages</p></div>
              <div className="border-l border-white/10 pl-6"><p className="font-display text-3xl font-semibold tracking-tight text-white">5<span className="text-accent">.</span></p><p className="mt-1 text-xs uppercase tracking-[.16em] text-subtle">Areas I’m building in</p></div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .65, delay: .1 }} className="relative rounded-[28px] border border-white/10 bg-white/[.035] p-6 backdrop-blur-xl md:p-8">
            <div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-medium uppercase tracking-[.22em] text-accent">My toolkit</p><h3 className="mt-2 font-display text-2xl font-medium tracking-tight">Tools I’m growing with</h3></div><span className="grid size-11 place-items-center rounded-2xl border border-accent/20 bg-accent/[.08] text-accent"><Sparkles size={19}/></span></div>
            <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} variants={{ hidden: {}, show: { transition: { staggerChildren: .06, delayChildren: .12 } }}} className="mt-7 flex flex-wrap gap-2.5">
              {tools.map((tool) => <motion.li key={tool} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="rounded-full border border-white/10 bg-white/[.025] px-3.5 py-2 text-xs text-zinc-300 transition duration-300 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_20px_rgba(0,223,143,.13)]">{tool}</motion.li>)}
            </motion.ul>
            <p className="mt-8 border-t border-white/[.08] pt-5 text-sm leading-relaxed text-muted">A practical foundation across programming, web, databases, and emerging AI tools.</p>
          </motion.div>
        </div>
        <div className="mt-24 border-t border-white/[.07] pt-10 md:mt-32">
          <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[.22em] text-accent">Education</p><h3 className="mt-2 font-display text-2xl font-medium">The learning so far</h3></div><span className="hidden text-xs text-subtle sm:block">2018 — 2025</span></div>
          <ol className="grid gap-3 md:grid-cols-3">
            {resume.education.map((item, index) => <motion.li key={item.degree} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .5, delay: index * .09 }} className="rounded-2xl border border-white/[.08] bg-surface/70 p-5 md:p-6">
              <div className="flex items-center justify-between gap-3"><span className="font-mono text-[11px] text-accent">0{index + 1}</span><span className="text-xs text-subtle">{item.period}</span></div>
              <h4 className="mt-5 font-display text-lg font-medium text-white">{item.degree}</h4><p className="mt-1 text-sm text-muted">{item.institution}</p><div className="mt-5 flex items-center justify-between border-t border-white/[.07] pt-4 text-xs text-subtle"><span>{item.board || 'Bachelor’s degree'}</span><span className="text-accent-light">{item.score}</span></div>
            </motion.li>)}
          </ol>
        </div>
      </div>
    </section>
  )
}
