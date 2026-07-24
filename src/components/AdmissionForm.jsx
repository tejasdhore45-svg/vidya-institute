import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCopy, FaWhatsapp } from 'react-icons/fa';
import courses from '../data/courses.json';
import collegeInfo from '../data/collegeInfo.json';
import { generateApplicationNumber } from '../utils/generateApplicationId';
import { validateStep } from '../utils/validation';
import { sanitizeObject, checkRateLimit } from '../utils/security';
import { submitAdmissionApplication } from '../services/formService';

const steps = ['Personal', 'Education', 'Documents', 'Review & Submit'];

const initialForm = {
  studentName: '',
  parentName: '',
  phone: '',
  email: '',
  dob: '',
  gender: '',
  address: '',
  previousSchool: '',
  previousMarks: '',
  course: '',
  declaration: false,
};

export default function AdmissionForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState({ photo: null, documents: [] });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [copied, setCopied] = useState(false);

  const inputClass = (field) =>
    `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 dark:bg-slate-800 ${
      errors[field]
        ? 'border-error focus:border-error focus:ring-error/20'
        : 'border-slate-200 focus:border-accent focus:ring-accent/20 dark:border-slate-600'
    }`;

  const update = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setFiles({ ...files, photo: file || null });
    if (errors.photo) setErrors({ ...errors, photo: '' });
  };

  const handleDocumentsChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles({ ...files, documents: selected });
    if (errors.documents) setErrors({ ...errors, documents: '' });
  };

  const goNext = () => {
    const stepErrors = validateStep(step, form, files);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    const stepErrors = validateStep(3, form, files);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    if (!checkRateLimit('admission-form', 3, 300000)) {
      setErrors({ submit: 'Too many submissions. Please wait 5 minutes or call +91 9370247537.' });
      return;
    }

    setLoading(true);
    const appId = generateApplicationNumber();
    setApplicationId(appId);
    const cleanForm = sanitizeObject(form);

    try {
      const result = await submitAdmissionApplication(cleanForm, files, appId);
      if (result.ok) {
        setStep(4);
      } else {
        throw new Error('Submission failed');
      }
    } catch {      setErrors({ submit: 'Submission failed. Please call +91 9370247537 or email tejasdhore45@gmail.com' });
    } finally {
      setLoading(false);
    }
  };

  const copyAppId = () => {
    navigator.clipboard.writeText(applicationId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (step === 4) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        role="alert"
        aria-live="polite"
        className="rounded-3xl border border-success/30 bg-success/5 p-8 text-center sm:p-12"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success text-4xl text-white">
          <FaCheckCircle />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-success sm:text-3xl">Application Submitted Successfully!</h3>
        <p className="mb-6 text-slate-600 dark:text-slate-300">
          Thank you, <strong>{form.studentName}</strong>. Your application has been received.
        </p>

        <div className="mx-auto mb-6 max-w-md rounded-2xl bg-white p-6 shadow-lg dark:bg-slate-800">
          <p className="mb-1 text-sm text-slate-500">Your Application Number</p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-2xl font-bold tracking-wider text-primary dark:text-accent">{applicationId}</span>
            <button
              onClick={copyAppId}
              aria-label="Copy application number"
              className="rounded-lg bg-slate-100 p-2 transition hover:bg-slate-200 dark:bg-slate-700"
            >
              <FaCopy className={copied ? 'text-success' : 'text-slate-500'} />
            </button>
          </div>
          {copied && <p className="mt-1 text-xs text-success">Copied!</p>}
        </div>

        <div className="mx-auto max-w-lg space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>✓ Confirmation sent to <strong>{collegeInfo.email}</strong></p>
          <p>✓ Save your Application Number for future reference</p>
          <p>✓ Our team will contact you within 24–48 hours</p>
          <p>✓ Bring original documents on verification day</p>
        </div>

        <a
          href={`https://wa.me/${collegeInfo.whatsapp}?text=${encodeURIComponent(`Hello, I submitted admission application ${applicationId}. Please confirm.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          <FaWhatsapp /> Confirm on WhatsApp
        </a>
      </motion.div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 sm:p-8" role="form" aria-label="Admission application form">
      {/* Progress Steps */}
      <div className="mb-8 flex justify-between" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={4}>
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 flex-col items-center">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition ${
                i < step ? 'bg-success text-white' : i === step ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500 dark:bg-slate-700'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </div>
            <span className="mt-1 hidden text-center text-xs sm:block">{s}</span>
          </div>
        ))}
      </div>

      {/* Step 0: Personal */}
      {step === 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="studentName" className="mb-1 block text-sm font-medium">Student Name *</label>
            <input id="studentName" name="studentName" value={form.studentName} onChange={update} className={inputClass('studentName')} placeholder="Full name as per marksheet" aria-invalid={!!errors.studentName} aria-describedby={errors.studentName ? 'err-studentName' : undefined} />
            {errors.studentName && <p id="err-studentName" className="mt-1 text-xs text-error" role="alert">{errors.studentName}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="parentName" className="mb-1 block text-sm font-medium">Parent / Guardian Name *</label>
            <input id="parentName" name="parentName" value={form.parentName} onChange={update} className={inputClass('parentName')} placeholder="Father or Mother name" aria-invalid={!!errors.parentName} />
            {errors.parentName && <p className="mt-1 text-xs text-error" role="alert">{errors.parentName}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium">Phone Number *</label>
            <input id="phone" name="phone" type="tel" value={form.phone} onChange={update} className={inputClass('phone')} placeholder="10-digit mobile number" aria-invalid={!!errors.phone} />
            {errors.phone && <p className="mt-1 text-xs text-error" role="alert">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">Email Address *</label>
            <input id="email" name="email" type="email" value={form.email} onChange={update} className={inputClass('email')} placeholder="your@email.com" aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1 text-xs text-error" role="alert">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="dob" className="mb-1 block text-sm font-medium">Date of Birth *</label>
            <input id="dob" name="dob" type="date" value={form.dob} onChange={update} className={inputClass('dob')} aria-invalid={!!errors.dob} />
            {errors.dob && <p className="mt-1 text-xs text-error" role="alert">{errors.dob}</p>}
          </div>
          <div>
            <label htmlFor="gender" className="mb-1 block text-sm font-medium">Gender *</label>
            <select id="gender" name="gender" value={form.gender} onChange={update} className={inputClass('gender')} aria-invalid={!!errors.gender}>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <p className="mt-1 text-xs text-error" role="alert">{errors.gender}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="address" className="mb-1 block text-sm font-medium">Full Address *</label>
            <textarea id="address" name="address" rows={3} value={form.address} onChange={update} className={inputClass('address')} placeholder="House no, street, city, state, PIN" aria-invalid={!!errors.address} />
            {errors.address && <p className="mt-1 text-xs text-error" role="alert">{errors.address}</p>}
          </div>
        </div>
      )}

      {/* Step 1: Education */}
      {step === 1 && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="previousSchool" className="mb-1 block text-sm font-medium">Previous School / College *</label>
            <input id="previousSchool" name="previousSchool" value={form.previousSchool} onChange={update} className={inputClass('previousSchool')} placeholder="Name of last institution attended" aria-invalid={!!errors.previousSchool} />
            {errors.previousSchool && <p className="mt-1 text-xs text-error" role="alert">{errors.previousSchool}</p>}
          </div>
          <div>
            <label htmlFor="previousMarks" className="mb-1 block text-sm font-medium">Previous Marks (%) *</label>
            <input id="previousMarks" name="previousMarks" type="number" min="0" max="100" step="0.01" value={form.previousMarks} onChange={update} className={inputClass('previousMarks')} placeholder="e.g. 85.5" aria-invalid={!!errors.previousMarks} />
            {errors.previousMarks && <p className="mt-1 text-xs text-error" role="alert">{errors.previousMarks}</p>}
          </div>
          <div>
            <label htmlFor="course" className="mb-1 block text-sm font-medium">Course Applying For *</label>
            <select id="course" name="course" value={form.course} onChange={update} className={inputClass('course')} aria-invalid={!!errors.course}>
              <option value="">Select course</option>
              {courses.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
            {errors.course && <p className="mt-1 text-xs text-error" role="alert">{errors.course}</p>}
          </div>
        </div>
      )}

      {/* Step 2: Documents */}
      {step === 2 && (
        <div className="space-y-6">
          <div>
            <label htmlFor="photo" className="mb-1 block text-sm font-medium">Passport Size Photo *</label>
            <p className="mb-2 text-xs text-slate-500">JPG, PNG or WEBP — Max 2 MB</p>
            <input id="photo" type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handlePhotoChange} className="w-full rounded-xl border border-dashed border-slate-300 p-4 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-white dark:border-slate-600" aria-invalid={!!errors.photo} />
            {files.photo && <p className="mt-1 text-xs text-success">✓ {files.photo.name} ({(files.photo.size / 1024).toFixed(0)} KB)</p>}
            {errors.photo && <p className="mt-1 text-xs text-error" role="alert">{errors.photo}</p>}
          </div>
          <div>
            <label htmlFor="documents" className="mb-1 block text-sm font-medium">Upload Documents *</label>
            <p className="mb-2 text-xs text-slate-500">Marksheet, TC, Aadhaar — JPG, PNG or PDF — Max 5 MB each</p>
            <input id="documents" type="file" accept="image/jpeg,image/jpg,image/png,application/pdf" multiple onChange={handleDocumentsChange} className="w-full rounded-xl border border-dashed border-slate-300 p-4 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-white dark:border-slate-600" aria-invalid={!!errors.documents} />
            {files.documents.length > 0 && (
              <ul className="mt-2 space-y-1">
                {files.documents.map((f) => (
                  <li key={f.name} className="text-xs text-success">✓ {f.name} ({(f.size / 1024).toFixed(0)} KB)</li>
                ))}
              </ul>
            )}
            {errors.documents && <p className="mt-1 text-xs text-error" role="alert">{errors.documents}</p>}
          </div>
        </div>
      )}

      {/* Step 3: Review */}
      {step === 3 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Review Your Application</h3>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm dark:bg-slate-800">
            {[
              ['Student Name', form.studentName],
              ['Parent Name', form.parentName],
              ['Phone', form.phone],
              ['Email', form.email],
              ['Date of Birth', form.dob],
              ['Gender', form.gender],
              ['Address', form.address],
              ['Previous School', form.previousSchool],
              ['Previous Marks', `${form.previousMarks}%`],
              ['Course', form.course],
              ['Photo', files.photo?.name || '—'],
              ['Documents', files.documents.map((d) => d.name).join(', ') || '—'],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between border-b border-slate-200 py-2 last:border-0 dark:border-slate-700">
                <span className="text-slate-500">{label}</span>
                <span className="max-w-[60%] text-right font-medium">{val}</span>
              </div>
            ))}
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-600">
            <input
              type="checkbox"
              name="declaration"
              checked={form.declaration}
              onChange={update}
              className="mt-1 h-4 w-4 accent-primary"
              aria-invalid={!!errors.declaration}
            />
            <span className="text-sm text-slate-600 dark:text-slate-300">
              I hereby declare that all information provided is true and correct. I understand that false information may lead to cancellation of admission. I agree to bring original documents for verification. *
            </span>
          </label>
          {errors.declaration && <p className="text-xs text-error" role="alert">{errors.declaration}</p>}
        </div>
      )}

      {errors.submit && <p className="mt-4 rounded-lg bg-error/10 p-3 text-sm text-error" role="alert">{errors.submit}</p>}

      <div className="mt-8 flex justify-between gap-4">
        <button
          type="button"
          onClick={() => { setStep((s) => s - 1); setErrors({}); }}
          disabled={step === 0}
          className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-medium transition disabled:opacity-40 dark:border-slate-600"
        >
          Back
        </button>
        {step < 3 ? (
          <button type="button" onClick={goNext} className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark">
            Next Step
          </button>
        ) : (
          <button type="button" onClick={handleSubmit} disabled={loading} className="rounded-xl bg-success px-8 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-60">
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>
        )}
      </div>
    </div>
  );
}
