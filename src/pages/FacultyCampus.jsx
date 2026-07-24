import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionTitle from '../components/ui/SectionTitle';
import LazyImage from '../components/ui/LazyImage';
import Departments from '../components/faculty/Departments';
import CampusFacilities from '../components/faculty/CampusFacilities';
import faculty from '../data/faculty.json';
import gallery from '../data/gallery.json';
import collegeInfo from '../data/collegeInfo.json';

export default function FacultyCampus() {
  return (
    <>
      <SEO
        title="Faculty & Campus"
        description="Meet 350+ expert faculty, explore 6 departments, and discover world-class campus facilities — library, labs, hostel, sports, and more at VBHI Pune."
        keywords="faculty, campus, departments, library, laboratories, sports, hostel, transportation, classrooms, computer labs, medical room, auditorium, cafeteria, Wi-Fi, security, Pune college"
        path="/faculty-campus"
        breadcrumbs={[{ label: 'Faculty & Campus', path: '/faculty-campus' }]}
      />

      <div className="mx-auto max-w-7xl px-4 pt-24">
        <Breadcrumbs items={[{ label: 'Faculty & Campus', path: '/faculty-campus' }]} />
      </div>

      <section className="gradient-hero pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold sm:text-5xl"
          >
            Faculty & Campus
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-blue-100"
          >
            {collegeInfo.stats[1].value} expert educators on a 50-acre world-class campus
          </motion.p>
        </div>
      </section>

      {/* Faculty */}
      <section className="section-padding" aria-labelledby="faculty-heading">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            subtitle="Our Team"
            title="Meet Our Faculty"
            description="Experienced educators from IIT, IIM, and top medical colleges guiding the next generation."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.map((member, i) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-hover overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-slate-800"
              >
                <LazyImage
                  src={member.image}
                  alt={`${member.name}, ${member.designation}`}
                  className="h-56"
                  width={400}
                  height={400}
                />
                <div className="p-5">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                  <p className="text-sm text-accent">{member.designation}</p>
                  <p className="text-xs text-slate-500">{member.department}</p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{member.qualification}</p>
                  <p className="mt-1 text-xs font-medium text-primary dark:text-accent">{member.experience} experience</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Departments />
      <CampusFacilities />

      {/* Gallery */}
      <section className="section-padding bg-white dark:bg-slate-900" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl">
          <SectionTitle subtitle="Gallery" title="Campus Gallery" description="Glimpses of academic life, events, and campus beauty." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, i) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group overflow-hidden rounded-2xl"
              >
                <LazyImage
                  src={item.image}
                  alt={item.title}
                  className="h-64 transition duration-500 group-hover:scale-105"
                  width={600}
                  height={400}
                />
                <figcaption className="bg-slate-50 p-4 dark:bg-slate-800">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
