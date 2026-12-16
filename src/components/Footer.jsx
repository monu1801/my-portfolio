import { ArrowUp, Mail } from 'lucide-react'

function LinkedinIcon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
import { resume } from '../data/resume'

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative bg-[#050607] border-t border-white/8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#10B981]/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-11 h-11">
                <span className="absolute inset-0 rounded-xl border border-[#10B981]/50 rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center font-display text-[13px] font-bold text-[#10B981] tracking-wider">MK</span>
              </div>
              <div>
                <p className="font-heading text-white tracking-[0.18em] text-sm">MONU KUMAR</p>
                <p className="text-[11px] text-[#71717A] font-heading tracking-wider">Software Developer Portfolio</p>
              </div>
            </div>
            <p className="text-[#A1A1AA] max-w-sm leading-relaxed mb-6">
              Designed & Developed with curiosity.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={resume.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#10B981] hover:border-[#10B981]/40 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href={`mailto:${resume.email}`}
                className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#A1A1AA] hover:text-[#10B981] hover:border-[#10B981]/40 transition-all"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div>
            <p className="font-heading text-[10px] tracking-[0.3em] text-[#10B981] mb-5">NAVIGATION</p>
            <ul className="space-y-3">
              {resume.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors font-heading tracking-wide"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-[10px] tracking-[0.3em] text-[#10B981] mb-5">CONTACT</p>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li><a href={`mailto:${resume.email}`} className="hover:text-white transition-colors break-all">{resume.email}</a></li>
              <li>{resume.location}</li>
            </ul>
            <button
              onClick={scrollTop}
              className="mt-8 inline-flex items-center gap-2 font-heading text-[11px] tracking-[0.2em] text-[#A1A1AA] hover:text-[#10B981] transition-colors group"
            >
              <span>BACK TO TOP</span>
              <span className="w-9 h-9 border border-white/10 group-hover:border-[#10B981]/40 flex items-center justify-center transition-colors">
                <ArrowUp size={14} />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#71717A] font-heading tracking-wide">
            © {year} Monu Kumar. All rights reserved.
          </p>
          <p className="text-xs text-[#52525B] font-heading tracking-wide">
            Built with React, Three.js & curiosity.
          </p>
        </div>
      </div>
    </footer>
  )
}
