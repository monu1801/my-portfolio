import { motion } from 'framer-motion'
import { Braces, Database, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { resume } from '../data/resume'

function CodeIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[470px]" aria-hidden="true">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.12] blur-3xl" />
      <div className="dot-grid pointer-events-none absolute -left-5 -top-6 h-28 w-28 opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]" />
      <div className="pointer-events-none absolute -bottom-4 -right-4 size-24 rounded-full border border-dashed border-white/10" />

      <Sparkles
        size={18}
        className="absolute -left-2 top-7 text-accent/70 animate-float-slower"
      />

      <div className="relative">
        <div className="relative rounded-2xl border border-white/10 bg-[#171717] p-2 shadow-[0_30px_80px_-32px_rgba(0,0,0,0.95)]">
          <span className="absolute inset-x-14 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />
          <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#0f0f0f]">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="size-2 rounded-full bg-accent/80" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/10" />
              <span className="ml-2 font-mono text-[10px] text-subtle">developer.py</span>
              <span className="ml-auto hidden font-mono text-[10px] text-subtle sm:inline">
                Python
              </span>
            </div>

            <pre className="overflow-x-auto p-4 font-mono text-[10px] leading-[1.85] text-zinc-300 [scrollbar-width:none] sm:p-5 sm:text-xs sm:leading-6 [&::-webkit-scrollbar]:hidden">
              <code>
                <span className="text-zinc-600"># a little about me</span>
                {'\n'}
                <span className="text-blue-300">class</span>{' '}
                <span className="text-white">Developer</span>
                <span className="text-zinc-500">:</span>
                {'\n'}
                {'  '}
                <span className="text-zinc-300">name</span>{' '}
                <span className="text-zinc-500">=</span>{' '}
                <span className="text-blue-200">"Monu Kumar"</span>
                {'\n'}
                {'  '}
                <span className="text-zinc-300">focus</span>{' '}
                <span className="text-zinc-500">=</span> [
                <span className="text-blue-200">"Python"</span>,{' '}
                <span className="text-blue-200">"Web"</span>,{' '}
                <span className="text-blue-200">"AI"</span>]
                {'\n'}
                {'  '}
                <span className="text-zinc-300">mindset</span>{' '}
                <span className="text-zinc-500">=</span>{' '}
                <span className="text-blue-200">"learn · build · grow"</span>
                {'\n\n'}
                {'  '}
                <span className="text-blue-300">def</span>{' '}
                <span className="text-blue-100">next_chapter</span>
                <span className="text-zinc-500">(</span>self
                <span className="text-zinc-500">):</span>
                {'\n'}
                {'    '}
                <span className="text-blue-300">return</span>{' '}
                <span className="text-blue-200">"keep building"</span>
              </code>
            </pre>

            <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5 font-mono text-[10px] text-subtle">
              <span>main</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-accent" />
                ready to build
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-3 w-[90%] rounded-b-2xl border border-t-0 border-white/10 bg-linear-to-b from-[#252525] to-[#151515]">
          <span className="absolute left-1/2 top-0 h-1 w-14 -translate-x-1/2 rounded-b-md bg-black/50" />
        </div>
      </div>

      <div className="absolute -right-3 top-12 flex animate-float-slow items-center gap-2 rounded-2xl border border-white/10 bg-[#181818]/95 px-3 py-2.5 shadow-xl shadow-black/40 backdrop-blur-sm sm:-right-5 sm:top-16">
        <span className="grid size-7 place-items-center rounded-lg bg-accent/[0.12] text-accent">
          <Braces size={15} />
        </span>
        <span className="text-[11px] font-medium text-zinc-200">Clean code</span>
      </div>

      <div className="absolute -left-3 bottom-16 flex animate-float-slower items-center gap-2 rounded-2xl border border-white/10 bg-[#181818]/95 px-3 py-2.5 shadow-xl shadow-black/40 backdrop-blur-sm sm:-left-5">
        <span className="grid size-7 place-items-center rounded-lg bg-accent/[0.12] text-accent">
          <Database size={15} />
        </span>
        <span className="text-[11px] font-medium text-zinc-200">SQL &amp; data</span>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1100px] px-6 md:px-12">
        <div className="grid items-center gap-12 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-2 md:order-1"
          >
            <CodeIllustration />
          </motion.div>

          <div className="order-1 md:order-2">
            <SectionHeading
              eyebrow="About me"
              title="A little about me"
              titleId="about-heading"
            />

            <div className="mt-6 space-y-4">
              {resume.about.map((paragraph, index) => (
                <motion.p
                  key={paragraph}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 * (index + 1) }}
                  className="text-[15px] font-light leading-relaxed text-muted md:text-base"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
              className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-300"
            >
              <span className="inline-flex items-center gap-2">
                <GraduationCap size={16} className="text-accent" aria-hidden="true" />
                B.Sc. IT, 2025
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-accent" aria-hidden="true" />
                Patna, Bihar
              </span>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-16 border-t border-white/[0.07] pt-10 md:mt-24 md:pt-12"
        >
          <div className="flex items-center gap-3.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent">
              <GraduationCap size={19} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-medium tracking-tight text-white">
                Education
              </h3>
              <p className="mt-0.5 text-sm font-light text-subtle">
                My academic journey, step by step.
              </p>
            </div>
          </div>

          <ol className="relative mt-8">
            <span
              className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10"
              aria-hidden="true"
            />
            {resume.education.map((item, index) => (
              <motion.li
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                className="relative pb-7 pl-7 last:pb-0"
              >
                <span
                  className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-accent bg-bg ring-4 ring-accent/10"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <h4 className="font-display text-base font-medium text-white md:text-lg">
                      {item.degree}
                      {item.board ? (
                        <span className="ml-2 font-body text-xs font-normal text-subtle">
                          {item.board}
                        </span>
                      ) : null}
                    </h4>
                    <p className="mt-1 text-sm font-light text-muted">{item.institution}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 sm:pt-0.5">
                    <span className="text-xs text-subtle">{item.period}</span>
                    <span className="rounded-full border border-accent/20 bg-accent/[0.06] px-2.5 py-1 text-xs font-medium text-accent-light">
                      <span className="sr-only">Percentage: </span>
                      {item.score}
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  )
}
