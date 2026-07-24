import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import testimonials from '../../data/testimonials.json';

export default function Testimonials() {
  return (
    <section className="section-padding section-alt">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Testimonials"
          title="What Our Community Says"
          description="Hear from students, alumni, and parents about their VBHI experience."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="card-hover premium-card rounded-2xl p-6"
            >
              <div className="mb-4 flex gap-1 text-warning">
                {[...Array(t.rating)].map((_, j) => (
                  <FaStar key={j} />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-slate-600 italic dark:text-slate-300">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.course}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
