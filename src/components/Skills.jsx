import { motion } from 'framer-motion'
import { BrainCircuit, Code2, PanelsTopLeft, ShieldCheck, Wrench } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { resume } from '../data/resume'

const icons = {
  code: Code2,
  web: PanelsTopLeft,
  ai: BrainCircuit,
  security: ShieldCheck,
  tools: Wrench,
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] py-16 md:py-24"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.035] blur-[100px]" />

      <div className="relative mx-auto max-w-[1100px] px-6 md:px-12">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          titleId="skills-heading"
          description="The languages, tools, and concepts I use to turn ideas into working projects — with plenty of room left to learn."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-6"
        >
          {resume.skills.map((skill, index) => {
            const Icon = icons[skill.icon] ?? Code2
            const spanClass =
              index < 3
                ? 'lg:col-span-2'
                : index === resume.skills.length - 1
                  ? 'md:col-span-2 lg:col-span-3'
                  : 'lg:col-span-3'

            return (
              <motion.article
                key={skill.category}
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  transition: { duration: 0.25, ease: 'easeOut' },
                }}
                className={`group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-surface p-5 transition-colors duration-300 hover:border-accent/30 md:p-6 ${spanClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-white/20" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-medium tracking-tight text-white">
                  {skill.category}
                </h3>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${skill.category} skills`}>
                  {skill.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300 transition-colors duration-300 group-hover:border-white/[0.12]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
