import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import LazyImage from '../ui/LazyImage';
import leadership from '../../data/leadership.json';

export default function LeadershipMessage() {
  const { principal } = leadership;

  return (
    <section className="section-padding bg-white dark:bg-slate-900" aria-labelledby="leadership-heading">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="Leadership" title="Message from the Principal" description="Hear from our academic leadership about the VBHI vision." />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid items-center gap-8 lg:grid-cols-5"
        >
          <div className="lg:col-span-2">
            <LazyImage
              src={principal.image}
              alt={`${principal.name}, ${principal.designation}`}
              className="rounded-3xl shadow-2xl"
              width={500}
              height={500}
            />
            <div className="mt-4 text-center lg:text-left">
              <h3 className="text-lg font-bold">{principal.name}</h3>
              <p className="text-sm text-accent">{principal.designation}</p>
              <p className="text-xs text-slate-500">{principal.qualification}</p>
            </div>
          </div>
          <div className="relative lg:col-span-3">
            <FaQuoteLeft className="absolute -top-2 -left-2 text-4xl text-primary/20" aria-hidden="true" />
            <blockquote className="rounded-2xl bg-slate-50 p-8 text-lg leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {principal.message}
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
