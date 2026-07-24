import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionTitle from '../components/ui/SectionTitle';
import AdmissionForm from '../components/AdmissionForm';
import courses from '../data/courses.json';
import collegeInfo from '../data/collegeInfo.json';

export default function CoursesAdmissions() {
  return (
    <>
      <SEO
        title="Courses & Admissions"
        description="Explore 85+ courses at VBHI. Engineering, Medical, MBA, Commerce, Polytechnic. Apply online for session 2026-27."
        keywords="courses, admission, apply online, B.Tech, MBA, MBBS, fees, eligibility, online form"
        path="/courses"
        breadcrumbs={[{ label: 'Courses & Admissions', path: '/courses' }]}
      />

      <div className="mx-auto max-w-7xl px-4 pt-24">
        <Breadcrumbs items={[{ label: 'Courses & Admissions', path: '/courses' }]} />
      </div>

      <section className="gradient-hero pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-bold sm:text-5xl">Courses & Admissions</h1>
          <p className="mt-4 text-lg text-blue-100">
            Session {collegeInfo.admission.session} — Admissions Open till {collegeInfo.admission.lastDate}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle subtitle="Programs" title="All Courses" description="Browse our complete list of academic programs." />
          <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-lg dark:border-slate-700">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="px-4 py-4">Course</th>
                  <th className="px-4 py-4">Category</th>
                  <th className="px-4 py-4">Duration</th>
                  <th className="px-4 py-4">Seats</th>
                  <th className="px-4 py-4">Fee/Year</th>
                  <th className="px-4 py-4">Eligibility</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c, i) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-slate-100 dark:border-slate-700"
                  >
                    <td className="px-4 py-3 font-medium">{c.name}</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs">{c.category}</span></td>
                    <td className="px-4 py-3">{c.duration}</td>
                    <td className="px-4 py-3">{c.seats}</td>
                    <td className="px-4 py-3 font-semibold text-primary dark:text-accent">{c.fee}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{c.eligibility}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionTitle subtitle="Admission" title="Admission Process & Documents" />
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 text-lg font-semibold">How to Apply</h3>
              <ol className="space-y-3">
                {collegeInfo.admission.process.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="mb-4 text-lg font-semibold">Required Documents</h3>
              <ul className="space-y-2">
                {collegeInfo.admission.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2 text-sm">
                    <FaCheckCircle className="mt-0.5 shrink-0 text-success" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="section-padding scroll-mt-24">
        <div className="mx-auto max-w-3xl">
          <SectionTitle
            subtitle="Apply Online"
            title="Admission Application Form"
            description="Complete this multi-step form. Your application will be sent directly to the admission office."
          />
          <AdmissionForm />
        </div>
      </section>
    </>
  );
}
