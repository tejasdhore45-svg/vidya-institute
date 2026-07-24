import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate, FaStar, FaMedal, FaLeaf, FaAward } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import awards from '../../data/awards.json';

const iconMap = { award: FaAward, trophy: FaTrophy, certificate: FaCertificate, star: FaStar, leaf: FaLeaf, ranking: FaMedal };

export default function AwardsRankings() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-950" aria-labelledby="awards-heading">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="Recognition" title="Awards & Rankings" description="Our commitment to excellence recognized nationally and internationally." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((item, i) => {
            const Icon = iconMap[item.icon] || FaTrophy;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-hover flex items-start gap-4 rounded-2xl bg-white p-5 shadow-md dark:bg-slate-800"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-warning/20 text-warning">
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.issuer}</p>
                  <span className="mt-1 inline-block text-xs font-medium text-accent">{item.year}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
