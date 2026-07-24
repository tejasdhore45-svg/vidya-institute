import { motion } from 'framer-motion';
import { FaGraduationCap, FaBuilding, FaBriefcase, FaUsers, FaShieldAlt, FaGlobe } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import collegeInfo from '../../data/collegeInfo.json';

const iconMap = {
  graduation: FaGraduationCap,
  building: FaBuilding,
  briefcase: FaBriefcase,
  users: FaUsers,
  shield: FaShieldAlt,
  globe: FaGlobe,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding section-alt">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Why VBHI"
          title="Why Choose Vidya Bharati Institute?"
          description="Discover what makes us one of India's most trusted educational institutions."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collegeInfo.whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] || FaGraduationCap;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="card-hover glass-premium rounded-2xl p-6"
              >
                <div className="icon-glow mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-primary dark:text-accent-light">
                  <Icon className="text-xl" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
