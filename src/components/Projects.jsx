import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronRight, Shuffle } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { resume } from '../data/resume'

const projectVisuals = [
  { image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1200&auto=format&fit=crop', accent: 'from-emerald-950/5 via-emerald-950/10 to-[#07110d]/80' },
  { image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=85&w=1200&auto=format&fit=crop', accent: 'from-[#081a1e]/5 via-[#07110d]/10 to-[#07110d]/80' },
]
const easing = [0.32, 0.72, 0, 1]

export default function Projects() {
  const [deck, setDeck] = useState(() => resume.projects.map((_, index) => index))
  const [activeIdx, setActiveIdx] = useState(0)
  const active = resume.projects[deck[activeIdx]]
  const cycleTo = (index) => setActiveIdx((index + deck.length) % deck.length)
  const shuffleProjects = () => {
    const shuffled = [...deck]
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      ;[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]]
    }
    if (shuffled.length > 1 && shuffled.every((projectIndex, index) => projectIndex === deck[index])) {
      ;[shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]]
    }
    setDeck(shuffled)
    setActiveIdx(0)
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative overflow-hidden border-y border-white/[.07] bg-bg-soft py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/4 size-[440px] rounded-full bg-accent/[.055] blur-[130px]" />
      <div className="relative mx-auto max-w-[1160px] px-6 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected work" title="Built to solve something." titleId="projects-heading" description="A few practical builds from coursework and independent learning." />
          <div className="mb-1 flex flex-wrap items-center gap-2"><button type="button" onClick={shuffleProjects} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs text-white transition hover:border-accent/50 hover:text-accent"><Shuffle size={13}/>Shuffle projects</button><a href={`mailto:${resume.email}`} className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs text-white transition hover:border-accent/50 hover:text-accent">Let’s connect<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a></div>
        </div>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="relative h-[360px] sm:h-[440px] md:h-[490px]" style={{ perspective: 1200 }}>
              {deck.map((projectIndex, index) => {
                const project = resume.projects[projectIndex]
                const diff = (index - activeIdx + deck.length) % deck.length
                const visual = projectVisuals[projectIndex % projectVisuals.length]
                return <motion.button key={project.title} type="button" aria-label={`Show ${project.title}`} aria-pressed={diff === 0} onClick={() => cycleTo(index === activeIdx ? activeIdx + 1 : index)} initial={false} animate={{ y: diff * 27, scale: 1 - diff * .055, rotateX: diff * 2, opacity: 1 - diff * .1, zIndex: resume.projects.length - diff }} transition={{ duration: .7, ease: easing }} className="absolute inset-x-0 top-0 mx-auto block h-[310px] w-full max-w-[640px] overflow-hidden rounded-[24px] border border-white/15 bg-[#182129] text-left shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)] focus-visible:outline-accent sm:h-[390px] md:h-[430px]">
                  <motion.img src={visual.image} alt="" draggable="false" animate={{ scale: diff === 0 ? [1.02, 1.07, 1.02] : 1.02 }} transition={{ duration: 14, repeat: diff === 0 ? Infinity : 0, ease: 'easeInOut' }} className="absolute inset-0 size-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-b ${visual.accent}`} />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[.16em] text-white/80 backdrop-blur-md"><span className="size-1.5 rounded-full bg-accent"/>{project.type} · {project.period}</div>
                  <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-8"><div><p className="text-[10px] uppercase tracking-[.22em] text-accent-light">Case file / {project.number}</p><h3 className="mt-2 max-w-[440px] font-display text-2xl font-medium tracking-tight text-white sm:text-4xl">{project.title}</h3></div><span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur transition group-hover:bg-accent group-hover:text-[#07140f]"><ChevronRight size={18}/></span></div>
                </motion.button>
              })}
            </div>
            <div className="mt-4 flex justify-center gap-2.5" aria-label="Choose a project">
              {deck.map((projectIndex, index) => <button key={projectIndex} type="button" onClick={() => cycleTo(index)} aria-label={`Show project ${index + 1}: ${resume.projects[projectIndex].title}`} aria-current={activeIdx === index ? 'true' : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${activeIdx === index ? 'w-9 bg-accent' : 'w-1.5 bg-white/25 hover:bg-white/50'}`} />)}
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <AnimatePresence mode="wait">
              <motion.div key={active.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .35, ease: 'easeOut' }}>
                <p className="text-[10px] font-medium uppercase tracking-[.22em] text-accent">Project {active.number} <span className="mx-2 text-white/20">/</span> {active.type}</p>
                <h3 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight text-white md:text-4xl">{active.title}</h3>
                <p className="mt-5 text-sm leading-[1.8] text-muted">{active.points[0]} {active.points[1]}</p>
                <ul className="mt-6 space-y-3">{active.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-300"><span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-accent"/>{point}</li>)}</ul>
                <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${active.title} technologies`}>{active.technologies.map((tag) => <li key={tag} className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-[11px] text-zinc-300">{tag}</li>)}</ul>
                <p className="mt-8 text-xs text-subtle">{String(activeIdx + 1).padStart(2, '0')} <span className="mx-2 text-white/20">—</span> {String(resume.projects.length).padStart(2, '0')} projects</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
