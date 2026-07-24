import { motion } from 'framer-motion';
import { FaTrophy, FaCode, FaFutbol, FaBriefcase } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import achievements from '../../data/achievements.json';

const iconMap = { trophy: FaTrophy, code: FaCode, sport: FaFutbol, briefcase: FaBriefcase };

export default function StudentAchievements() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Achievements"
          title="Student Success Stories"
          description="Our students consistently excel in academics, sports, placements, and innovation."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {achievements.map((item, i) => {
            const Icon = iconMap[item.icon] || FaTrophy;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card-hover flex gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-md dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-warning/20 text-warning">
                  <Icon className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm text-accent">{item.student} — {item.course}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
