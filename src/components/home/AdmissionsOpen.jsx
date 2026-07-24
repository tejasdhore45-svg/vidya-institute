import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';
import collegeInfo from '../../data/collegeInfo.json';

export default function AdmissionsOpen() {
  return (
    <section className="section-padding section-alt">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="premium-card mx-auto max-w-5xl border-success/20 p-8 text-center sm:p-12"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-success/20 px-4 py-2 text-success">
          <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
          <span className="text-sm font-semibold uppercase">Admissions Open</span>
        </div>
        <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          Session {collegeInfo.admission.session} — Apply Now!
        </h2>
        <p className="mx-auto mb-6 max-w-2xl text-slate-600 dark:text-slate-300">
          Online applications accepted from {collegeInfo.admission.startDate} to{' '}
          {collegeInfo.admission.lastDate}. Early applicants get 10% fee concession.
        </p>
        <div className="mb-8 flex flex-wrap items-center justify-center gap-6 text-sm">
          <span className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
            <FaCalendarAlt className="text-warning" />
            Last Date: <strong>{collegeInfo.admission.lastDate}</strong>
          </span>
        </div>
        <Link
          to="/courses#apply"
          className="btn-glow inline-flex items-center gap-2 rounded-xl bg-success px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-green-700"
        >
          Start Your Application <FaArrowRight />
        </Link>
      </motion.div>
    </section>
  );
}
