import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import CampusVideoPlayer from '../ui/CampusVideoPlayer';
import collegeInfo from '../../data/collegeInfo.json';

export default function Hero() {
  return (
    <section className="gradient-hero relative min-h-screen overflow-hidden pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="floating-orb absolute top-24 left-[8%] h-80 w-80 rounded-full bg-highlight/20 blur-3xl" />
        <div className="floating-orb-delayed absolute right-[5%] bottom-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-20 sm:px-6 lg:flex-row lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-white backdrop-blur-md"
          >
            ✦ Admissions Open {collegeInfo.admission.session}
          </motion.span>
          <h1 className="mb-6 text-4xl leading-tight font-extrabold sm:text-5xl lg:text-6xl">
            <span className="text-gradient">{collegeInfo.name}</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-blue-100/90 sm:text-xl">
            {collegeInfo.tagline}. Join 12,500+ students in their journey to excellence.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              to="/courses#apply"
              className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-primary transition hover:bg-blue-50"
            >
              Apply for Admission <FaArrowRight />
            </Link>
            <Link
              to="/about"
              className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/15"
            >
              <FaPlay className="text-sm" /> Explore Campus
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="flex-1"
        >
          <div className="video-frame glass-premium p-2.5">
            <div className="video-frame-inner overflow-hidden">
              <CampusVideoPlayer className="!rounded-2xl !shadow-none" />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {collegeInfo.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="glass-premium rounded-2xl p-4 text-center"
              >
                <p className="stat-value">{stat.value}</p>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
