import { motion } from 'framer-motion';
import {
  FaBook, FaFlask, FaDesktop, FaChalkboardTeacher, FaFutbol,
  FaBed, FaBus, FaHospital, FaMicrophone, FaUtensils, FaWifi, FaShieldAlt,
} from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import LazyImage from '../ui/LazyImage';
import campusFacilities from '../../data/campusFacilities.json';

const iconMap = {
  book: FaBook,
  flask: FaFlask,
  computer: FaDesktop,
  classroom: FaChalkboardTeacher,
  sport: FaFutbol,
  hostel: FaBed,
  bus: FaBus,
  medical: FaHospital,
  auditorium: FaMicrophone,
  cafe: FaUtensils,
  wifi: FaWifi,
  security: FaShieldAlt,
};

export default function CampusFacilities() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Infrastructure"
          title="Campus Facilities"
          description="World-class infrastructure designed for academic excellence, safety, and student comfort."
        />
        <div className="grid gap-8">
          {campusFacilities.map((facility, i) => {
            const Icon = iconMap[facility.icon] || FaBook;
            const isEven = i % 2 === 0;
            return (
              <motion.article
                key={facility.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className={`grid items-center gap-6 overflow-hidden rounded-3xl bg-white shadow-lg md:grid-cols-2 dark:bg-slate-800 ${
                  !isEven ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="relative h-56 md:h-72">
                  <LazyImage
                    src={facility.image}
                    alt={`${facility.title} at Vidya Bharati Institute`}
                    className="h-full"
                    width={700}
                    height={450}
                  />
                  <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/90 text-white">
                    <Icon className="text-xl" />
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{facility.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {facility.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {facility.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary dark:bg-accent/20 dark:text-accent"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
