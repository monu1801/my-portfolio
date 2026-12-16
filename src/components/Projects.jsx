import { motion } from 'framer-motion'
import { FolderCode, PlaneTakeoff } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { resume } from '../data/resume'

const icons = {
  travel: PlaneTakeoff,
  mini: FolderCode,
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-y border-white/[0.06] bg-bg-soft py-16 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-20 top-24 size-72 rounded-full bg-accent/[0.06] blur-[90px]" />
        <div className="absolute -right-12 bottom-0 size-80 rounded-full bg-accent/[0.04] blur-[100px]" />
        <div className="dot-grid absolute right-0 top-10 h-44 w-56 opacity-45 [mask-image:linear-gradient(to_bottom_left,black,transparent)]" />
        <div className="absolute bottom-10 right-10 size-24 rounded-full border border-dashed border-white/10 sm:size-32" />
        <div className="absolute bottom-28 left-8 size-14 rotate-12 rounded-2xl border border-white/[0.07]" />
        <span className="absolute left-[42%] top-24 size-2 rounded-full bg-accent/60" />
      </div>

      <div className="relative mx-auto max-w-[1100px] px-6 md:px-12">
        <SectionHeading
          eyebrow="Projects"
          title="Selected projects"
          titleId="projects-heading"
          description="A couple of builds that show how I turn coursework and self-learning into working software."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6 lg:mt-12"
        >
          {resume.projects.map((project) => {
            const Icon = icons[project.icon] ?? FolderCode

            return (
              <motion.article
                key={project.title}
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.25, ease: 'easeOut' },
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface p-6 transition-colors duration-300 hover:border-accent/30 md:p-7"
              >
                <span
                  className="absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-subtle">
                    {project.period}
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-accent/90">
                  {project.type}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-white">
                  {project.title}
                </h3>

                <ul className="mt-5 space-y-3">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm font-light leading-relaxed text-muted"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <ul
                    className="flex flex-wrap gap-2 border-t border-white/[0.07] pt-5"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-300"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
