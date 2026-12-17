import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { LinkedInIcon } from './BrandIcons'
import { resume } from '../data/resume'

const year = new Date().getFullYear()

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="relative isolate overflow-hidden border-t border-white/[.08] bg-bg-soft pt-20 md:pt-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 overflow-hidden" aria-hidden="true"><p className="translate-y-[21%] text-center font-display text-[24vw] font-semibold leading-none tracking-[-.09em] text-white/[.025]">CONTACT</p></div>
      <div className="mx-auto max-w-[1160px] px-6 pb-7 md:px-12">
        <div className="grid gap-14 md:grid-cols-[1fr_.75fr] md:gap-20">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .6 }}>
            <p className="text-[10px] font-medium uppercase tracking-[.22em] text-accent">Open to opportunities</p>
            <h2 id="contact-heading" className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-5xl md:text-6xl">Have a good problem to solve?</h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted md:text-base">I’m looking for an internship or entry-level opportunity where I can learn, contribute, and build useful things with a team.</p>
            <a href={`mailto:${resume.email}`} className="group mt-7 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0d1116] transition hover:bg-accent"><Mail size={16}/>{resume.email}<ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a>
          </motion.div>
          <div className="grid grid-cols-2 gap-8 md:pt-2">
            <div><p className="text-[10px] font-medium uppercase tracking-[.2em] text-white/40">Explore</p><ul className="mt-5 space-y-3 text-sm text-zinc-300">{[{ label: 'About', href: '#about' }, { label: 'Projects', href: '#projects' }, { label: 'Process', href: '#process' }, { label: 'Skills', href: '#skills' }, { label: 'Certifications', href: '#certifications' }].map((item) => <li key={item.href}><a href={item.href} className="transition hover:text-accent">{item.label}</a></li>)}</ul></div>
            <div><p className="text-[10px] font-medium uppercase tracking-[.2em] text-white/40">Find me</p><ul className="mt-5 space-y-3 text-sm text-zinc-300"><li><a href={resume.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-accent"><LinkedInIcon size={15}/>LinkedIn<ArrowUpRight size={12}/></a></li><li><a href={`tel:${resume.phoneHref}`} className="transition hover:text-accent">{resume.phone}</a></li><li className="inline-flex items-center gap-2 text-muted"><MapPin size={14} className="text-accent"/>{resume.shortLocation}</li></ul></div>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-3 border-t border-white/10 pt-5 text-[11px] text-subtle sm:flex-row sm:items-center sm:justify-between"><p>© {year} {resume.name}. All rights reserved.</p><a href="#home" className="w-fit transition hover:text-accent">Back to top ↑</a></div>
      </div>
    </footer>
  )
}
