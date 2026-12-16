import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
        <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white md:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-muted md:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
