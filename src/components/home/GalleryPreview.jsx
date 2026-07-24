import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import LazyImage from '../ui/LazyImage';
import gallery from '../../data/gallery.json';

export default function GalleryPreview() {
  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Gallery"
          title="Life at VBHI"
          description="Glimpses of our vibrant campus, events, and student life."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg transition-shadow duration-500 hover:shadow-2xl"
            >
              <LazyImage
                src={item.image}
                alt={item.title}
                className="h-56 transition duration-500 group-hover:scale-110"
                width={600}
                height={400}
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-xs text-blue-100">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/faculty-campus"
            className="text-sm font-semibold text-primary hover:underline dark:text-accent"
          >
            View Full Campus Tour →
          </Link>
        </div>
      </div>
    </section>
  );
}
