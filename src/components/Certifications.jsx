import { motion } from 'framer-motion'
import { CheckCircle2, Code2, ShieldCheck, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { resume } from '../data/resume'

const icons = {
  code: Code2,
  ai: Sparkles,
  security: ShieldCheck,
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1100px] px-6 md:px-12">
        <SectionHeading
          eyebrow="Certifications"
          title="Certifications & learning"
          titleId="certifications-heading"
          description="Focused courses and simulations that helped me strengthen my foundations in Java, cloud and AI, and security."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-12"
        >
          {resume.certifications.map((certification, index) => {
            const Icon = icons[certification.icon] ?? CheckCircle2

            return (
              <motion.article
                key={certification.title}
                variants={cardVariants}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.25, ease: 'easeOut' },
                }}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-surface/70 p-5 transition-colors duration-300 hover:border-accent/30 md:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] text-white/20" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-subtle">
                  {certification.issuer}
                </p>
                <h3 className="mt-2 font-display text-[17px] font-medium leading-snug tracking-tight text-white">
                  {certification.title}
                </h3>

                <div className="mt-auto flex items-center gap-2 pt-6 text-xs text-muted">
                  <CheckCircle2 size={14} className="text-accent" aria-hidden="true" />
                  Completed
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
