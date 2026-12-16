import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { resume } from '../data/resume'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = resume.nav
      .map((item) => ({ href: item.href, el: document.querySelector(item.href) }))
      .filter((item) => item.el)

    const update = () => {
      setScrolled(window.scrollY > 16)

      const marker = window.innerHeight * 0.38
      let current = ''
      for (const section of sections) {
        if (section.el.getBoundingClientRect().top <= marker) {
          current = section.href
        }
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = (event) => {
      if (event.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    desktopQuery.addEventListener('change', onBreakpoint)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      desktopQuery.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? 'border-b border-white/[0.07] bg-bg/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between px-6 md:px-12 lg:h-20"
        >
          <a
            href="#home"
            aria-label="Monu Kumar — back to top"
            className="group flex items-center gap-3 rounded-lg"
          >
            <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] font-display text-[13px] font-semibold tracking-wide text-white transition-colors duration-300 group-hover:border-accent/50">
              MK
            </span>
            <span className="hidden font-display text-[15px] font-medium tracking-tight text-white sm:inline">
              Monu Kumar<span className="text-accent">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {resume.nav.map((item) => {
              const isActive = active === item.href
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-muted hover:text-white'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="desktop-nav-active"
                        className="absolute inset-0 rounded-full bg-white/[0.06] ring-1 ring-white/[0.06]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={resume.resumeUrl}
              download
              className="hidden items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-white transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 lg:inline-flex"
            >
              <Download size={14} aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid size-10 place-items-center rounded-full border border-white/10 text-white transition-colors duration-200 hover:border-accent/50 hover:text-accent lg:hidden"
            >
              {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 lg:hidden"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close menu"
              className="absolute inset-0 h-full w-full cursor-default bg-bg/75 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative mx-4 mt-3 rounded-2xl border border-white/10 bg-[#151515] p-3 shadow-2xl shadow-black/50"
            >
              <ul className="flex flex-col">
                {resume.nav.map((item) => {
                  const isActive = active === item.href
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base transition-colors ${
                          isActive
                            ? 'bg-white/[0.05] text-white'
                            : 'text-muted hover:bg-white/[0.03] hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`size-1.5 rounded-full ${isActive ? 'bg-accent' : 'bg-white/10'}`}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>
              <a
                href={resume.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                <Download size={15} aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
