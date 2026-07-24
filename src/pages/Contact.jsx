import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import SectionTitle from '../components/ui/SectionTitle';
import leadership from '../data/leadership.json';
import collegeInfo from '../data/collegeInfo.json';
import { submitContactForm } from '../services/formService';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-accent dark:border-slate-600 dark:bg-slate-800';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await submitContactForm(form);
      if (result.ok) {
        setStatus({ type: 'success', message: 'Message sent! We will respond within 24 hours.' });
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else throw new Error();
    } catch {      setStatus({ type: 'error', message: 'Failed to send. Please call +91 9370247537.' });
    } finally {
      setLoading(false);
    }
  };

  const waUrl = `https://wa.me/${collegeInfo.whatsapp}?text=${encodeURIComponent('Hello VBHI! I need assistance.')}`;

  return (
    <>
      <SEO
        title="Contact Us"
        description={`Contact ${collegeInfo.name}. Phone: ${collegeInfo.phone}. Email: ${collegeInfo.email}. Pune, Maharashtra.`}
        keywords="contact college, admission enquiry, phone, email, WhatsApp, address Pune"
        path="/contact"
        breadcrumbs={[{ label: 'Contact', path: '/contact' }]}
      />

      <div className="mx-auto max-w-7xl px-4 pt-24">
        <Breadcrumbs items={[{ label: 'Contact', path: '/contact' }]} />
      </div>

      <section className="gradient-hero pb-16 text-center text-white">
        <h1 className="text-4xl font-bold sm:text-5xl">Contact Us</h1>
        <p className="mt-4 text-lg text-blue-100">We'd love to hear from you</p>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionTitle subtitle="Reach Us" title="Get in Touch" />
              <div className="space-y-6">
                {[
                  { icon: FaMapMarkerAlt, label: 'Address', value: collegeInfo.address },
                  { icon: FaPhone, label: 'Phone', value: collegeInfo.phone, href: `tel:${collegeInfo.phone.replace(/\s/g, '')}` },
                  { icon: FaEnvelope, label: 'Email', value: collegeInfo.email, href: `mailto:${collegeInfo.email}` },
                  { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat on WhatsApp', href: waUrl },
                  { icon: FaClock, label: 'Office Hours', value: collegeInfo.officeHours },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/20 dark:text-accent">
                      <item.icon />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.icon === FaWhatsapp ? '_blank' : undefined} rel="noopener noreferrer" className="font-medium hover:text-primary dark:hover:text-accent">
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-medium">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl">
                <iframe
                  title="VBHI Campus Location on Google Maps"
                  src="https://maps.google.com/maps?q=Hinjawadi+Pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>

              <div className="mt-8 rounded-2xl bg-primary/5 p-6 dark:bg-primary/10">
                <h3 className="mb-2 font-semibold">Admission Office</h3>
                <p className="text-sm font-medium">{leadership.admissionOfficer.name}</p>
                <p className="text-sm text-slate-500">{leadership.admissionOfficer.designation}</p>
                <p className="mt-2 text-sm">
                  <a href={`tel:${leadership.admissionOfficer.phone.replace(/\s/g, '')}`} className="text-primary hover:underline dark:text-accent">{leadership.admissionOfficer.phone}</a>
                  {' · '}
                  <a href={`mailto:${leadership.admissionOfficer.email}`} className="text-primary hover:underline dark:text-accent">{leadership.admissionOfficer.email}</a>
                </p>
                <p className="mt-1 text-xs text-slate-400">{leadership.admissionOfficer.officeHours}</p>
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-6 sm:p-8"
            >
              <h3 className="mb-6 text-xl font-semibold">Send a Message</h3>
              <div className="grid gap-4">
                <input name="name" required placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                <input type="email" name="email" required placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                <input type="tel" name="phone" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                <input name="subject" required placeholder="Subject *" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={inputClass} />
                <textarea name="message" required rows={5} placeholder="Your Message *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} />
              </div>
              {status.message && (
                <p className={`mt-4 rounded-lg p-3 text-sm ${status.type === 'success' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                  {status.message}
                </p>
              )}
              <button type="submit" disabled={loading} className="mt-6 w-full rounded-xl bg-primary py-4 font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </>
  );
}
