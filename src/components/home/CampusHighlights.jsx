import { motion } from 'framer-motion';
import { FaBook, FaFlask, FaFutbol, FaWifi, FaHospital, FaSwimmingPool } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';

const highlights = [
  { icon: FaBook, title: 'Central Library', desc: '1,00,000+ books & e-resources' },
  { icon: FaFlask, title: 'Advanced Labs', desc: 'AI, Robotics, Science & Computer labs' },
  { icon: FaFutbol, title: 'Sports Complex', desc: 'Cricket, football, basketball courts' },
  { icon: FaWifi, title: 'Smart Campus', desc: 'Wi-Fi enabled, smart classrooms' },
  { icon: FaHospital, title: 'Medical Center', desc: '500-bed teaching hospital' },
  { icon: FaSwimmingPool, title: 'Recreation', desc: 'Swimming pool, gym, auditorium' },
];

export default function CampusHighlights() {
  return (
    <section className="section-padding gradient-hero relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="floating-orb absolute top-0 right-0 h-64 w-64 rounded-full bg-highlight/15 blur-3xl" />
        <div className="floating-orb-delayed absolute bottom-0 left-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Campus Life"
          title="World-Class Campus Facilities"
          description="A 50-acre green campus designed for learning, innovation, and holistic development."
          light
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.04, y: -4, transition: { duration: 0.3 } }}
              className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md transition-shadow hover:bg-white/15 hover:shadow-xl"
            >
              <item.icon className="mb-4 text-3xl text-accent-light" />
              <h3 className="mb-2 text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-blue-100">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
