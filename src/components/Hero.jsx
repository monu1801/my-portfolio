import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react'
import { resume } from '../data/resume'
import portrait from '../assets/monu-portrait.jpeg'

function ProfileBadge() {
  return (
    <div className="relative mx-auto flex w-full max-w-[390px] justify-center pt-10 sm:pt-2">
      <motion.div
        drag
        dragElastic={0.2}
        dragConstraints={{ top: -24, right: 24, bottom: 20, left: -24 }}
        dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
        animate={{ y: [0, -12, 0], rotateZ: [-1, 1, -1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ cursor: 'grabbing' }}
        className="relative w-[min(76vw,300px)] cursor-grab touch-none select-none rounded-[28px] border border-white/15 bg-[#171e25] p-2.5 shadow-[0_32px_100px_-35px_rgba(0,223,143,.24)]"
        aria-label="Draggable profile card"
      >
        <div className="pointer-events-none absolute -top-28 left-1/2 h-36 w-20 -translate-x-1/2 rounded-b-[24px] border-x border-b border-accent/30 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="pointer-events-none absolute -top-3 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rounded-full border border-white/15 bg-[#0d1116]" />
        <div className="relative h-[360px] overflow-hidden rounded-[21px] bg-[#202932]">
          <motion.img
            animate={{ scale: [1.02, 1.075, 1.02], x: [0, 2, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            src={portrait}
            alt="Monu Kumar"
            className="h-full w-full object-cover object-center opacity-80 grayscale-[15%]"
            draggable="false"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d1116]/5 via-transparent to-[#0d1116]" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[10px] uppercase tracking-[.18em] text-white/80 backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent" /> Portfolio / 2026
            </span>
            <p className="mt-4 font-display text-3xl font-semibold tracking-tight">Monu Kumar<span className="text-accent">.</span></p>
            <p className="mt-1 text-sm text-white/65">Python &amp; Web Developer</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-3 pb-1 pt-3 text-[10px] uppercase tracking-[.16em] text-white/35">
          <span>Drag to explore</span><span>MK — 01</span>
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -right-1 top-16 rounded-2xl border border-white/10 bg-[#151c23]/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-5">
        <p className="text-[10px] uppercase tracking-[.18em] text-white/40">Based in</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-white"><MapPin size={13} className="text-accent" />Patna, India</p>
      </div>
      <div className="pointer-events-none absolute -bottom-2 -left-2 rounded-2xl border border-accent/20 bg-[#151c23]/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-7">
        <p className="text-[10px] uppercase tracking-[.18em] text-white/40">Current focus</p>
        <p className="mt-1 text-sm text-accent-light">Web · Python · AI</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_72%_64%_at_52%_36%,black,transparent)]" />
        <p className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 font-display text-[22vw] font-bold leading-none tracking-[-.08em] text-white/[.018]">BUILD</p>
        <div className="absolute -right-44 -top-24 h-[540px] w-[540px] rounded-full bg-accent/[0.09] blur-[120px]" />
        <div className="absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-accent/[0.045] blur-[100px]" />
      </div>
      <div className="mx-auto w-full max-w-[1160px] px-6 md:px-12">
        <div className="grid items-center gap-14 md:grid-cols-[1.1fr_.9fr] md:gap-10 lg:gap-20">
          <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .11, delayChildren: .08 } } }}>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[.035] px-3.5 py-2 text-xs text-muted">
                <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-45"/><span className="relative size-2 rounded-full bg-accent"/></span>{resume.availability}
              </span>
            </motion.div>
            <motion.p variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-8 text-[11px] font-medium uppercase tracking-[.25em] text-accent">Digital builder · Patna, India</motion.p>
            <motion.h1 id="hero-heading" variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-4 max-w-3xl font-display text-[clamp(3.8rem,9vw,7.6rem)] font-semibold leading-[.88] tracking-[-.075em] text-white">
              BUILDING<br/><span className="outline-type">DIGITAL</span><br/>IDEAS<span className="text-accent">.</span>
            </motion.h1>
            <motion.p variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-6 font-display text-lg text-white/80 md:text-xl">I’m {resume.name}, a Python &amp; Web Developer.</motion.p>
            <motion.p variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-3 max-w-lg text-[15px] font-light leading-relaxed text-muted md:text-base">{resume.tagline}</motion.p>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00df8f] to-[#00b373] px-6 py-3.5 text-sm font-semibold text-[#07140f] shadow-[0_10px_34px_-12px_rgba(0,223,143,.7)] transition-transform hover:-translate-y-0.5">View my work<ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"/></a>
              <a href={resume.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.03] px-6 py-3.5 text-sm text-white transition hover:border-accent/50 hover:bg-accent/[.08]"><Download size={15} className="text-accent"/>Download résumé</a>
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-subtle">
              <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-accent"/>{resume.shortLocation}</span><span className="hidden h-4 w-px bg-white/10 sm:block"/><a href={`mailto:${resume.email}`} className="inline-flex items-center gap-2 transition hover:text-white"><Mail size={14} className="text-accent"/>{resume.email}</a>
            </motion.div>
          </motion.div>
          <ProfileBadge />
        </div>
      </div>
    </section>
  )
}
