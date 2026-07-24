import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function CallToAction() {
  return (
    <section className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="gradient-hero relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-10 text-center shadow-2xl sm:p-16"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="floating-orb absolute -top-10 -right-10 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
          <div className="floating-orb-delayed absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-highlight/20 blur-2xl" />
        </div>
        <div className="relative">
        <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Ready to Begin Your Journey?
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-blue-100">
          Join thousands of successful students. Apply online today or chat with our AI assistant for instant answers.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/courses#apply"
            className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-primary transition hover:bg-blue-50"
          >
            Apply for Admission <FaArrowRight />
          </Link>
          <Link
            to="/contact"
            className="btn-glow inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
          >
            Contact Us
          </Link>
        </div>
        </div>
      </motion.div>
    </section>
  );
}
