import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { resume } from '../data/resume'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('#home')

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        const ids = resume.nav.map((n) => n.href.slice(1))
        const observers = []
        ids.forEach((id) => {
            const el = document.getElementById(id)
            if (!el) return
            const obs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) setActive(`#${id}`)
                    })
                },
                { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
            )
            obs.observe(el)
            observers.push(obs)
        })
        return () => observers.forEach((o) => o.disconnect())
    }, [])

    useEffect(() => {
        if (!open) return
        const onResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [open])

    const go = (href) => {
        setOpen(false)
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#07080A]/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-5'
                    }`}
            >
                <nav className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
                    <a
                        href="#home"
                        onClick={(e) => { e.preventDefault(); go('#home') }}
                        className="group flex items-center gap-3 shrink-0"
                        aria-label="Go to home"
                    >
                        <div className="relative w-11 h-11">
                            <span className="absolute inset-0 rounded-xl border border-[#10B981]/50 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
                            <span className="absolute inset-[5px] rounded-lg bg-[#10B981]/10 border border-[#10B981]/20" />
                            <span className="absolute inset-0 flex items-center justify-center font-display text-[13px] font-bold text-[#10B981] tracking-wider">
                                {resume.initials}
                            </span>
                        </div>
                        <span className="hidden sm:block font-heading text-sm tracking-[0.2em] text-white/90">
                            MONU KUMAR<span className="text-[#10B981]">.</span>
                        </span>
                    </a>

                    <div className="hidden lg:flex items-center gap-1">
                        {resume.nav.map((item) => {
                            const isActive = active === item.href
                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={(e) => { e.preventDefault(); go(item.href) }}
                                    className={`relative px-3 py-2 font-heading text-[11px] tracking-[0.2em] transition-colors duration-200 ${isActive ? 'text-[#10B981]' : 'text-[#A1A1AA] hover:text-white'
                                        }`}
                                >
                                    {item.label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active"
                                            className="absolute left-3 right-3 -bottom-0.5 h-px bg-[#10B981]"
                                            style={{ boxShadow: '0 0 8px rgba(16,185,129,0.9)' }}
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </a>
                            )
                        })}
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href={resume.resumeUrl}
                            download
                            className="group relative hidden sm:inline-flex items-center gap-2 px-5 py-2.5 font-heading text-[11px] tracking-[0.18em] text-white border border-white/15 hover:border-[#10B981]/60 transition-all duration-300 overflow-hidden"
                        >
                            <span className="absolute inset-0 bg-[#10B981]/0 group-hover:bg-[#10B981]/10 transition-colors duration-300" />
                            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#10B981]/0 group-hover:border-[#10B981] transition-all duration-300" />
                            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#10B981]/0 group-hover:border-[#10B981] transition-all duration-300" />
                            <Download size={14} className="relative text-[#10B981]" />
                            <span className="relative">DOWNLOAD RESUME</span>
                        </a>
                        <button
                            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/10 text-white hover:border-[#10B981]/50 hover:text-[#10B981] transition-colors"
                            onClick={() => setOpen((v) => !v)}
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            aria-expanded={open}
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-40 lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="absolute inset-0 bg-[#07080A]/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
                        <motion.div
                            className="absolute top-[72px] left-4 right-4 bg-[#0d0f12]/95 border border-white/10 backdrop-blur-xl p-6 shadow-2xl"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            <div className="flex flex-col gap-2">
                                {resume.nav.map((item, i) => (
                                    <motion.a
                                        key={item.href}
                                        href={item.href}
                                        onClick={(e) => { e.preventDefault(); go(item.href) }}
                                        className={`py-3 px-2 font-heading text-sm tracking-[0.2em] border-b border-white/5 flex items-center justify-between ${active === item.href ? 'text-[#10B981]' : 'text-[#D4D4D8]'
                                            }`}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.03 }}
                                    >
                                        <span>{item.label}</span>
                                        <span className="text-[10px] text-white/20">0{i + 1}</span>
                                    </motion.a>
                                ))}
                                <a
                                    href={resume.resumeUrl}
                                    download
                                    className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 font-heading text-[11px] tracking-[0.18em] text-[#052e1a] bg-[#10B981] hover:bg-[#34D399] transition-colors"
                                >
                                    <Download size={14} />
                                    DOWNLOAD RESUME
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
