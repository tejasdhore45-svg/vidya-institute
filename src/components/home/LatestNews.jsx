import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import news from '../../data/news.json';

export default function LatestNews() {
  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="News" title="Latest News & Notices" description="Stay updated with the latest announcements from VBHI." />
        <div className="grid gap-6 md:grid-cols-2">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-hover flex gap-4 rounded-2xl border border-slate-100 p-5 dark:border-slate-700"
            >
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/20 dark:text-accent">
                <span className="text-xs font-medium">{item.date.split(' ')[1]}</span>
                <span className="text-lg font-bold">{item.date.split(' ')[0]}</span>
              </div>
              <div>
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-primary dark:text-accent">
                  {item.category}
                </span>
                <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
