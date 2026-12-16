import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, Download, Mail, MapPin, MousePointer2 } from 'lucide-react'
import { resume } from '../data/resume'

const HeroScene = lazy(() => import('./HeroScene'))

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(context)
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.warn('Hero 3D scene could not start; showing the static illustration.', error)
    }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 480 480" className="h-full w-full" fill="none">
        <defs>
          <radialGradient id="hero-fallback-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-fallback-a" x1="170" y1="100" x2="330" y2="360" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93c5fd" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="hero-fallback-b" x1="150" y1="200" x2="310" y2="390" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>

        <circle cx="240" cy="240" r="215" fill="url(#hero-fallback-glow)" />
        <circle cx="240" cy="240" r="158" stroke="rgba(255,255,255,0.07)" />
        <circle cx="240" cy="240" r="138" stroke="#3b82f6" strokeOpacity="0.3" strokeDasharray="3 10" />

        <g className="animate-float-slow">
          <path
            d="M240 102 L354 176 L320 318 L240 372 L160 318 L126 176 Z"
            fill="url(#hero-fallback-b)"
            fillOpacity="0.5"
          />
          <path d="M240 102 L240 240 L126 176 Z" fill="#93c5fd" fillOpacity="0.16" />
          <path d="M240 102 L354 176 L240 240 Z" fill="url(#hero-fallback-a)" fillOpacity="0.42" />
          <path d="M126 176 L240 240 L160 318 Z" fill="#2563eb" fillOpacity="0.36" />
          <path d="M354 176 L320 318 L240 240 Z" fill="#3b82f6" fillOpacity="0.32" />
          <path d="M160 318 L240 240 L320 318 L240 372 Z" fill="#1e40af" fillOpacity="0.46" />
          <g stroke="#bfdbfe" strokeOpacity="0.55" strokeWidth="1.2" strokeLinejoin="round">
            <path d="M240 102 L354 176 L320 318 L240 372 L160 318 L126 176 Z" />
            <path d="M240 102 L240 240 L320 318 M240 240 L354 176 M240 240 L160 318 M240 240 L126 176 M240 240 L240 372" />
          </g>
          <g fill="#dbeafe">
            <circle cx="240" cy="102" r="2.4" />
            <circle cx="354" cy="176" r="2" />
            <circle cx="320" cy="318" r="2" />
            <circle cx="240" cy="372" r="2.4" />
            <circle cx="160" cy="318" r="2" />
            <circle cx="126" cy="176" r="2" />
            <circle cx="240" cy="240" r="2.8" />
          </g>
        </g>

        <g fill="#93c5fd">
          <circle cx="86" cy="152" r="2.4" fillOpacity="0.5" />
          <circle cx="402" cy="330" r="2" fillOpacity="0.45" />
          <circle cx="366" cy="92" r="1.8" fillOpacity="0.35" />
          <circle cx="118" cy="356" r="1.6" fillOpacity="0.35" />
        </g>
        <g stroke="rgba(255,255,255,0.18)" strokeWidth="1">
          <path d="M62 250h12M68 244v12" />
          <path d="M412 202h10M417 197v10" />
        </g>
      </svg>
    </div>
  )
}

function HeroVisual() {
  const frameRef = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const prefersReducedMotion = useReducedMotion() ?? false
  const [webglOk] = useState(() => {
    if (typeof window === 'undefined') return false
    const saveData = navigator.connection?.saveData === true
    return !saveData && supportsWebGL()
  })
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  )
  const [shouldLoad, setShouldLoad] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  )

  useEffect(() => {
    const node = frameRef.current
    if (!node || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setShouldLoad(true)
      },
      { threshold: 0.05 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((event.clientY - rect.top) / rect.height) * 2 - 1),
    }
  }

  const resetPointer = () => {
    pointer.current = { x: 0, y: 0 }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[350px] sm:max-w-[400px] lg:max-w-[450px]"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.14] blur-[64px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[100%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-white/[0.06]">
        <span className="absolute left-[12%] top-[12%] size-1.5 rounded-full bg-accent/70" />
      </div>

      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        className="relative z-10 h-full w-full"
      >
        {webglOk && shouldLoad ? (
          <SceneErrorBoundary fallback={<SceneFallback />}>
            <Suspense fallback={<SceneFallback />}>
              <HeroScene
                active={inView}
                pointer={pointer}
                reducedMotion={prefersReducedMotion}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <SceneFallback />
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden items-center justify-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-white/35 sm:flex">
        <MousePointer2 size={12} />
        Move your cursor
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-bg" />
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_72%_64%_at_52%_36%,black,transparent)]" />
        <div className="absolute -right-44 -top-24 h-[540px] w-[540px] rounded-full bg-accent/[0.11] blur-[120px]" />
        <div className="absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-accent/[0.05] blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-[1100px] px-6 md:px-12">
        <div className="grid items-center gap-10 md:grid-cols-[1.08fr_0.92fr] md:gap-8 lg:gap-14">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-muted">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {resume.availability}
              </span>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-7 text-[11px] font-medium uppercase tracking-[0.24em] text-accent"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="mt-3 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl"
            >
              Monu Kumar<span className="text-accent">.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 font-display text-lg font-normal text-zinc-200 md:text-xl"
            >
              B.Sc. IT Graduate <span className="mx-1 text-white/25">|</span> Python &amp; Web
              Developer
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-lg text-[15px] font-light leading-relaxed text-muted md:text-base"
            >
              {resume.tagline}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_10px_34px_-12px_rgba(59,130,246,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600"
              >
                View Projects
                <ArrowDownRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={resume.resumeUrl}
                download
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/[0.08]"
              >
                <Download
                  size={16}
                  className="text-accent transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-subtle"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-accent" aria-hidden="true" />
                {resume.shortLocation}
              </span>
              <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden="true" />
              <a
                href={`mailto:${resume.email}`}
                className="inline-flex items-center gap-2 break-all transition-colors duration-200 hover:text-white"
              >
                <Mail size={15} className="text-accent" aria-hidden="true" />
                {resume.email}
              </a>
            </motion.div>
          </motion.div>

          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
