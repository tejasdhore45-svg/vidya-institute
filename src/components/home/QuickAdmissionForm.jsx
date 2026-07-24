import { useState } from 'react';
import { motion } from 'framer-motion';
import courses from '../../data/courses.json';
import collegeInfo from '../../data/collegeInfo.json';
import { submitQuickAdmission } from '../../services/formService';

export default function QuickAdmissionForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const applicationId = `VBHI-${Date.now().toString(36).toUpperCase()}`;

    try {
      const result = await submitQuickAdmission(form, applicationId);
      if (result.ok) {
        setStatus({
          type: 'success',
          message: `Application submitted! Your ID: ${applicationId}. Our team will contact you within 24 hours.`,
        });
        setForm({ name: '', email: '', phone: '', course: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch {      setStatus({
        type: 'error',
        message: 'Something went wrong. Please call +91 9370247537 or email tejasdhore45@gmail.com',
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-slate-600 dark:bg-slate-800';

  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              Quick Apply
            </span>
            <h2 className="mt-2 mb-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              Start Your Admission Journey
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Fill this quick form and our admission team will contact you within 24 hours.
              For full application, visit the Courses & Admissions page.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>✓ Free counseling session</li>
              <li>✓ Application ID generated instantly</li>
              <li>✓ Confirmation sent to your email</li>
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium">Full Name *</label>
                <input type="text" name="name" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Enter your full name" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Email *</label>
                <input type="email" name="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="your@email.com" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Phone *</label>
                <input type="tel" name="phone" required value={form.phone} onChange={handleChange} className={inputClass} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium">Course Interested In *</label>
                <select name="course" required value={form.course} onChange={handleChange} className={inputClass}>
                  <option value="">Select a course</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-medium">Message (Optional)</label>
                <textarea name="message" rows={3} value={form.message} onChange={handleChange} className={inputClass} placeholder="Any questions or notes..." />
              </div>
            </div>

            {status.message && (
              <p className={`mt-4 rounded-lg p-3 text-sm ${status.type === 'success' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-primary py-4 font-semibold text-white transition hover:bg-primary-dark disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit Quick Application'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
