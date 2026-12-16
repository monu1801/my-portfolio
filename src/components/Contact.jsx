import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { LinkedInIcon } from './BrandIcons'
import { resume } from '../data/resume'

const year = new Date().getFullYear()

const contactLinks = [
  {
    label: 'Email',
    detail: resume.email,
    href: `mailto:${resume.email}`,
    icon: Mail,
  },
  {
    label: 'Phone',
    detail: resume.phone,
    href: `tel:${resume.phoneHref}`,
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    detail: resume.linkedinLabel,
    href: resume.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
]

export default function Contact() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-bg-soft"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-72 w-[640px] max-w-full -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[110px]" />
        <div className="dot-grid absolute bottom-0 left-0 h-36 w-44 opacity-30 [mask-image:linear-gradient(to_top_right,black,transparent)]" />
        <div className="absolute right-4 top-10 size-16 rounded-full border border-dashed border-white/10 sm:right-10 sm:size-24" />
      </div>

      <div className="relative mx-auto max-w-[1100px] px-6 py-16 md:px-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
            Contact
            <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white md:text-5xl"
          >
            Let's connect
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] font-light leading-relaxed text-muted md:text-base">
            I'm open to internships and entry-level opportunities. If you'd like to talk about a
            role, a project, or just say hello, I'd be glad to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="mt-9 flex flex-wrap items-start justify-center gap-x-8 gap-y-6 sm:gap-x-12"
        >
          {contactLinks.map(({ label, detail, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              title={detail}
              aria-label={`${label}: ${detail}`}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex w-24 flex-col items-center gap-3 rounded-2xl"
            >
              <span className="grid size-12 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent">
                <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-muted transition-colors duration-200 group-hover:text-white">
                {label}
              </span>
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          className="mt-8 text-center text-sm font-light text-subtle"
        >
          Prefer email?{' '}
          <a
            href={`mailto:${resume.email}`}
            className="break-all text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-accent"
          >
            {resume.email}
          </a>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.25 }}
          className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs text-subtle sm:flex-row md:mt-20"
        >
          <p>© {year} Monu Kumar. All rights reserved.</p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-accent" aria-hidden="true" />
              {resume.location}
            </span>
            <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden="true" />
            <span>Built with React, Tailwind CSS &amp; Three.js</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
