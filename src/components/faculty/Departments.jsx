import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import LazyImage from '../ui/LazyImage';
import departments from '../../data/departments.json';

export default function Departments() {
  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Academics"
          title="Our Departments"
          description="Six distinguished departments offering 85+ programs across engineering, medical, management, and more."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept, i) => (
            <motion.article
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-hover overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800"
            >
              <LazyImage
                src={dept.image}
                alt={`${dept.name} department`}
                className="h-44"
                width={600}
                height={400}
              />
              <div className="p-5">
                <h3 className="font-semibold text-slate-900 dark:text-white">{dept.name}</h3>
                <p className="text-xs text-accent">HOD: {dept.hod}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{dept.description}</p>
                <div className="mt-3 flex gap-4 text-xs font-medium text-slate-500">
                  <span>{dept.programs} Programs</span>
                  <span>{dept.faculty} Faculty</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
