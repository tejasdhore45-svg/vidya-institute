import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import courses from '../../data/courses.json';

export default function FeaturedCourses() {
  const featured = courses.filter((c) => c.featured);

  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          subtitle="Programs"
          title="Featured Courses"
          description="Explore our most popular programs across Engineering, Medical, Management, and more."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="card-hover group overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-lg dark:border-slate-700/60 dark:bg-slate-800"
            >
              <div className="gradient-hero-static px-6 py-5">
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
                  {course.category}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{course.name}</h3>
              </div>
              <div className="p-6">
                <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Duration</p>
                    <p className="font-medium">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">Seats</p>
                    <p className="font-medium">{course.seats}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-slate-500 dark:text-slate-400">Annual Fee</p>
                    <p className="font-semibold text-primary dark:text-accent">{course.fee}</p>
                  </div>
                </div>
                <p className="mb-4 text-xs text-slate-500">{course.eligibility}</p>
                <Link
                  to="/courses#apply"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition group-hover:gap-2 dark:text-accent"
                >
                  Apply Now <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary px-8 py-3 font-semibold text-primary transition hover:bg-primary hover:text-white dark:border-accent dark:text-accent"
          >
            View All Courses <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
