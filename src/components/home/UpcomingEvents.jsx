import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import events from '../../data/events.json';

export default function UpcomingEvents() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="Events" title="Upcoming Events" description="Mark your calendar for these important campus events." />
        <div className="space-y-4">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-hover flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-md sm:flex-row sm:items-center dark:bg-slate-800"
            >
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary text-white">
                <span className="text-xs">{event.date.split(' ')[1]}</span>
                <span className="text-2xl font-bold">{event.date.split(' ')[0]}</span>
                <span className="text-xs">{event.date.split(' ')[2]}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{event.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{event.description}</p>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><FaClock /> {event.time}</span>
                  <span className="flex items-center gap-1"><FaMapMarkerAlt /> {event.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
