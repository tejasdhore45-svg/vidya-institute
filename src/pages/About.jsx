import { motion } from 'framer-motion';
import { FaAward, FaEye, FaBullseye } from 'react-icons/fa';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionTitle from '../components/ui/SectionTitle';
import CampusVideoPlayer from '../components/ui/CampusVideoPlayer';
import collegeInfo from '../data/collegeInfo.json';

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${collegeInfo.name} - ${collegeInfo.accreditation}. Established ${collegeInfo.established}. Vision, mission, and achievements.`}
        keywords="about college, NAAC A+, affiliation, vision mission, Pune college"
        path="/about"
        breadcrumbs={[{ label: 'About', path: '/about' }]}
      />

      <div className="mx-auto max-w-7xl px-4 pt-24">
        <Breadcrumbs items={[{ label: 'About', path: '/about' }]} />
      </div>

      <section className="gradient-hero pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold sm:text-5xl"
          >
            About {collegeInfo.shortName}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-blue-100"
          >
            {collegeInfo.tagline}
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <CampusVideoPlayer />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionTitle subtitle="Our Story" title={`Established ${collegeInfo.established}`} />
              <p className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {collegeInfo.name} has been a beacon of educational excellence for over three decades.
                From a modest beginning with 200 students, we have grown into a multi-disciplinary
                institution serving 12,500+ students across School, Junior College, Degree, Diploma,
                Engineering, Medical, and Management programs.
              </p>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                Our {collegeInfo.accreditation} certifications reflect our unwavering commitment to
                quality education, research, and student welfare.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {collegeInfo.stats.map((s) => (
                  <div key={s.label} className="rounded-xl bg-primary/5 p-4 text-center dark:bg-accent/10">
                    <p className="text-2xl font-bold text-primary dark:text-accent">{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            { icon: FaEye, title: 'Our Vision', text: collegeInfo.vision },
            { icon: FaBullseye, title: 'Our Mission', text: collegeInfo.mission },
            { icon: FaAward, title: 'Accreditation', text: collegeInfo.accreditation },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 text-center"
            >
              <item.icon className="mx-auto mb-4 text-4xl text-primary dark:text-accent" />
              <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
