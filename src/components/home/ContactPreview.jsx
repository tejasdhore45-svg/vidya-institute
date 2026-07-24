import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import collegeInfo from '../../data/collegeInfo.json';

export default function ContactPreview() {
  const waUrl = `https://wa.me/${collegeInfo.whatsapp}?text=${encodeURIComponent('Hello VBHI! I have a query.')}`;

  return (
    <section className="section-padding bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <SectionTitle subtitle="Get in Touch" title="Contact Us" description="We're here to help with admissions, courses, and campus visits." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FaPhone, label: 'Phone', value: collegeInfo.phone, href: `tel:${collegeInfo.phone.replace(/\s/g, '')}` },
            { icon: FaEnvelope, label: 'Email', value: collegeInfo.email, href: `mailto:${collegeInfo.email}` },
            { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat with us', href: waUrl },
            { icon: FaMapMarkerAlt, label: 'Address', value: 'Pune, Maharashtra', href: '/contact' },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.icon === FaWhatsapp ? '_blank' : undefined}
              rel={item.icon === FaWhatsapp ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-hover rounded-2xl bg-white p-6 text-center shadow-md dark:bg-slate-800"
            >
              <item.icon className="mx-auto mb-3 text-2xl text-primary dark:text-accent" />
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-white">{item.value}</p>
            </motion.a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/contact" className="font-semibold text-primary hover:underline dark:text-accent">
            View Full Contact Page →
          </Link>
        </div>
      </div>
    </section>
  );
}
