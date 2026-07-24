import { motion } from 'framer-motion';

export default function SectionTitle({ subtitle, title, description, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-12 text-center"
    >
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.2em' }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`mb-3 inline-block text-sm font-bold uppercase tracking-[0.2em] ${
            light ? 'text-accent-light' : 'text-accent'
          }`}
        >
          {subtitle}
        </motion.span>
      )}
      <h2
        className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-slate-900 dark:text-white'
        }`}
      >
        {title}
      </h2>
      <div className={`section-accent-line ${light ? 'opacity-80' : ''}`} />
      {description && (
        <p
          className={`mx-auto mt-5 max-w-2xl text-lg leading-relaxed ${
            light ? 'text-blue-100/90' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
