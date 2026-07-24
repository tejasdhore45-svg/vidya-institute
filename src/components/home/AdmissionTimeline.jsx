import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import timeline from '../../data/admissionTimeline.json';

export default function AdmissionTimeline() {
  return (
    <section className="section-padding bg-white dark:bg-slate-900" aria-labelledby="timeline-heading">
      <div className="mx-auto max-w-3xl">
        <SectionTitle subtitle="Admissions" title="Admission Timeline 2026-27" description="Key dates you need to know for a smooth admission process." />
        <div className="relative">
          <div className="absolute top-0 left-6 h-full w-0.5 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-6 flex gap-4 pl-14"
            >
              <div className={`absolute left-4 h-4 w-4 rounded-full border-2 ${
                item.status === 'active' ? 'border-success bg-success' :
                item.status === 'deadline' ? 'border-error bg-error' :
                'border-primary bg-white dark:bg-slate-900'
              }`} aria-hidden="true" />
              <div>
                <time className="text-xs font-medium text-accent">{item.date}</time>
                <p className="font-medium text-slate-900 dark:text-white">{item.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
