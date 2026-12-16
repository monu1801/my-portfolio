import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Mail } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroCanvas from './HeroCanvas'
import { resume } from '../data/resume'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ ready }) {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: 120,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  }
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#07080A]" />
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 50% at 70% 45%, rgba(16,185,129,0.16), transparent 70%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 40% 40% at 20% 70%, rgba(16,185,129,0.08), transparent 70%)' }} />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#10B981]/30 to-transparent" />
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-[8%] w-px h-full bg-white/[0.03] hidden xl:block" />
      <div className="absolute top-0 right-[8%] w-px h-full bg-white/[0.03] hidden xl:block" />
      {/* Floating particles (CSS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#10B981]"
            style={{
              width: i % 3 === 0 ? 3 : 2,
              height: i % 3 === 0 ? 3 : 2,
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              opacity: 0.15 + (i % 4) * 0.05,
              animation: `float ${6 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      <div ref={contentRef} className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">
          {/* Left */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            className="max-w-2xl"
          >
            <motion.div variants={item} className="inline-flex items-center gap-3 mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 border border-[#10B981]/30 bg-[#10B981]/5 text-[#10B981] font-heading text-[10px] sm:text-[11px] tracking-[0.25em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse-dot" />
                {resume.badge}
              </span>
            </motion.div>

            <motion.div variants={item} className="mb-4">
              <p className="font-heading text-[#A1A1AA] text-sm sm:text-base tracking-[0.3em] mb-4">
                {resume.name.toUpperCase()}
              </p>
              <h1 className="font-display font-bold leading-[0.88] tracking-[-0.02em] text-[clamp(2.6rem,8vw,5.6rem)]">
                <span className="block text-white">BUILDING</span>
                <span className="block chrome-text">DIGITAL</span>
                <span className="block text-white">
                  EXPERIENCES<span className="text-[#10B981]">.</span>
                </span>
              </h1>
            </motion.div>

            <motion.p variants={item} className="font-heading text-base sm:text-lg text-[#D4D4D8] tracking-wide mt-6 mb-5">
              {resume.title}
            </motion.p>

            <motion.p variants={item} className="text-[#A1A1AA] text-base sm:text-[17px] leading-relaxed max-w-xl mb-10">
              {resume.heroDescription}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-4">
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary">
                <span>EXPLORE MY WORK</span>
                <ArrowDownRight size={16} />
              </a>
              <a href={resume.resumeUrl} download className="btn-outline">
                <Download size={16} />
                <span>DOWNLOAD RESUME</span>
              </a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="group inline-flex items-center gap-2 px-2 py-3 font-heading text-[13px] tracking-[0.12em] text-[#A1A1AA] hover:text-[#10B981] transition-colors">
                <Mail size={16} />
                <span className="border-b border-transparent group-hover:border-[#10B981]/50">CONTACT ME</span>
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-12 flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
                </span>
                <span className="font-heading text-[11px] tracking-[0.25em] text-[#A1A1AA]">OPEN TO OPPORTUNITIES</span>
              </div>
              <span className="hidden sm:block w-px h-4 bg-white/10" />
              <span className="font-heading text-[11px] tracking-[0.2em] text-[#71717A]">{resume.location.toUpperCase()}</span>
            </motion.div>
          </motion.div>

          {/* Right: 3D */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[420px] sm:h-[520px] lg:h-[640px]"
          >
            <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.18), transparent 65%)' }} />
            {/* decorative frame corners */}
            <div className="absolute top-6 left-6 w-10 h-10 border-t border-l border-[#10B981]/30 pointer-events-none hidden sm:block" />
            <div className="absolute top-6 right-6 w-10 h-10 border-t border-r border-[#10B981]/30 pointer-events-none hidden sm:block" />
            <div className="absolute bottom-6 left-6 w-10 h-10 border-b border-l border-[#10B981]/30 pointer-events-none hidden sm:block" />
            <div className="absolute bottom-6 right-6 w-10 h-10 border-b border-r border-[#10B981]/30 pointer-events-none hidden sm:block" />
            <HeroCanvas />
            {/* floating label */}
            <div className="absolute bottom-8 right-4 sm:right-8 glass px-4 py-3 hidden sm:block">
              <p className="font-heading text-[9px] tracking-[0.3em] text-[#10B981] mb-1">FOCUS</p>
              <p className="font-heading text-xs text-white tracking-wider">SOFTWARE ENGINEERING</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <a
        href="#about"
        onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-3 text-[#A1A1AA] hover:text-[#10B981] transition-colors hidden md:flex"
        aria-label="Scroll to about section"
      >
        <span className="font-heading text-[10px] tracking-[0.35em]">SCROLL</span>
        <span className="w-px h-10 bg-gradient-to-b from-[#10B981]/70 to-transparent" />
      </a>
    </section>
  )
}
