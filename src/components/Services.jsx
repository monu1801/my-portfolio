import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import SectionHeading from './SectionHeading'

const steps = [
  { title: 'Understand', text: 'Start with the goal, the people using it, and the problem the product needs to solve.' },
  { title: 'Plan', text: 'Break the idea into clear features, data needs, and a practical build sequence.' },
  { title: 'Prototype', text: 'Sketch the main screens and flows early so the structure is easy to review and refine.' },
  { title: 'Build', text: 'Turn the plan into a responsive interface and connect the pieces into a working product.' },
  { title: 'Validate', text: 'Walk through real user flows, check edge cases, and polish the rough parts.' },
  { title: 'Keep learning', text: 'Use feedback and new challenges to improve the product and the way I build it.' },
]

export default function Services() {
  const [open, setOpen] = useState(0)
  return (
    <section id="process" aria-labelledby="process-heading" className="py-24 md:py-32">
      <div className="mx-auto max-w-[900px] px-6 md:px-12">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <SectionHeading className="text-center" eyebrow="A thoughtful approach" title="From first question to finished build." titleId="process-heading" description="A simple process keeps the work grounded, clear, and moving forward." />
        </div>
        <div className="border-t border-white/10">
          {steps.map((step, index) => {
            const isOpen = open === index
            return <motion.div key={step.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: .45, delay: index * .06 }} className="border-b border-white/10">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : index)} className="flex w-full items-center gap-4 py-5 text-left sm:gap-7 sm:py-6">
                <span className="w-8 shrink-0 font-mono text-xs text-accent">0{index + 1}</span><span className={`flex-1 font-display text-xl font-medium tracking-tight transition-colors sm:text-2xl ${isOpen ? 'text-white' : 'text-white/75'}`}>{step.title}</span><span className={`grid size-9 shrink-0 place-items-center rounded-full border transition ${isOpen ? 'border-accent/40 bg-accent/10 text-accent' : 'border-white/15 text-white/55'}`}>{isOpen ? <Minus size={15}/> : <Plus size={15}/>}</span>
              </button>
              <AnimatePresence initial={false}><motion.div key={isOpen ? 'open' : 'closed'} initial={{ height: 0, opacity: 0 }} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35, ease: 'easeInOut' }} className="overflow-hidden"><p className="max-w-2xl pb-6 pl-12 text-sm leading-relaxed text-muted sm:pl-[60px] sm:text-base">{step.text}</p></motion.div></AnimatePresence>
            </motion.div>
          })}
        </div>
      </div>
    </section>
  )
}
