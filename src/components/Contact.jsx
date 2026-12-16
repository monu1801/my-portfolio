import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Copy, Check, Send, ArrowUpRight } from 'lucide-react'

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

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resume.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // fallback
      const ta = document.createElement('textarea')
      ta.value = resume.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name || 'Visitor'}`)
    const body = encodeURIComponent(
      `Hi Monu,\n\n${form.message}\n\n---\nName: ${form.name}\nEmail: ${form.email}`
    )
    window.location.href = `mailto:${resume.email}?subject=${subject}&body=${body}`
    setStatus('Your email client was opened with the message draft. (Frontend demo — no backend configured.)')
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#07080A]" />
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#10B981]/[0.05] blur-3xl rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
          >
            CONTACT
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight mb-6"
          >
            <span className="text-white">LET'S BUILD</span>
            <br />
            <span className="chrome-text">SOMETHING.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#A1A1AA] text-base sm:text-lg leading-relaxed"
          >
            I'm open to internship and entry-level opportunities. If you have a role, a project, or just want to connect, feel free to reach out.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Left: contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="group p-6 bg-[#101216]/70 border border-white/8 hover:border-[#10B981]/30 transition-all duration-300">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 border border-[#10B981]/25 bg-[#10B981]/[0.06] flex items-center justify-center text-[#10B981] shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-1">EMAIL</p>
                    <a href={`mailto:${resume.email}`} className="text-white hover:text-[#10B981] transition-colors break-all text-sm sm:text-base">
                      {resume.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="shrink-0 w-10 h-10 border border-white/10 hover:border-[#10B981]/40 hover:text-[#10B981] text-[#A1A1AA] flex items-center justify-center transition-all"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? <Check size={16} className="text-[#10B981]" /> : <Copy size={16} />}
                </button>
              </div>
              {copied && <p className="mt-3 text-[11px] font-heading tracking-wider text-[#10B981]">Email copied to clipboard.</p>}
            </div>

            <a
              href={resume.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="group block p-6 bg-[#101216]/70 border border-white/8 hover:border-[#10B981]/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 border border-[#10B981]/25 bg-[#10B981]/[0.06] flex items-center justify-center text-[#10B981] shrink-0">
                    <LinkedinIcon size={18} />
                  </div>
                  <div>
                    <p className="font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-1">LINKEDIN</p>
                    <p className="text-white group-hover:text-[#10B981] transition-colors text-sm sm:text-base break-all">
                      {resume.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-[#A1A1AA] group-hover:text-[#10B981] transition-colors shrink-0 mt-1" />
              </div>
            </a>

            <div className="group p-6 bg-[#101216]/70 border border-white/8 hover:border-[#10B981]/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 border border-[#10B981]/25 bg-[#10B981]/[0.06] flex items-center justify-center text-[#10B981] shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-1">LOCATION</p>
                  <p className="text-white text-sm sm:text-base">{resume.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <a href={`mailto:${resume.email}`} className="btn-primary">
                <Mail size={15} />
                <span>EMAIL ME</span>
              </a>
              <a href={resume.linkedin} target="_blank" rel="noreferrer noopener" className="btn-outline">
                <LinkedinIcon size={15} />
                <span>LINKEDIN</span>
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="lg:col-span-3"
          >
            <form onSubmit={onSubmit} className="relative p-6 sm:p-8 bg-[#101216]/60 border border-white/8">
              <div className="absolute top-0 left-0 w-20 h-px bg-[#10B981]" />
              <div className="absolute top-0 left-0 w-px h-20 bg-[#10B981]" />
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <label className="block">
                  <span className="block font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-2">NAME</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-[#07080A] border border-white/10 px-4 py-3.5 text-white placeholder:text-white/20 outline-none focus:border-[#10B981]/60 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.08)] transition-all"
                  />
                </label>
                <label className="block">
                  <span className="block font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-2">EMAIL</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full bg-[#07080A] border border-white/10 px-4 py-3.5 text-white placeholder:text-white/20 outline-none focus:border-[#10B981]/60 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.08)] transition-all"
                  />
                </label>
              </div>
              <label className="block mb-5">
                <span className="block font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-2">SUBJECT</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  required
                  placeholder="What's this about?"
                  className="w-full bg-[#07080A] border border-white/10 px-4 py-3.5 text-white placeholder:text-white/20 outline-none focus:border-[#10B981]/60 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.08)] transition-all"
                />
              </label>
              <label className="block mb-6">
                <span className="block font-heading text-[10px] tracking-[0.25em] text-[#A1A1AA] mb-2">MESSAGE</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={6}
                  placeholder="Write your message here..."
                  className="w-full bg-[#07080A] border border-white/10 px-4 py-3.5 text-white placeholder:text-white/20 outline-none focus:border-[#10B981]/60 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.08)] transition-all resize-y min-h-[140px]"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <p className="text-[11px] text-[#71717A] font-heading tracking-wide max-w-sm">
                  Frontend demo: submitting opens your email client with a pre-filled message.
                </p>
                <button type="submit" className="btn-primary self-start sm:self-auto">
                  <Send size={15} />
                  <span>SEND MESSAGE</span>
                </button>
              </div>

              {status && (
                <div className="mt-5 p-4 border border-[#10B981]/25 bg-[#10B981]/[0.06] text-sm text-[#D4FBEA]">
                  {status}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
