import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminSettings() {
  const { data, saveSettings } = useAdmin();
  const [settings, setSettings] = useState(data.settings || {});
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Website Settings</h1>
      <p className="mb-8 text-sm text-slate-500">Configure institution details shown across the website.</p>

      {!settings.web3formsAccessKey && (
        <div className="mb-6 max-w-2xl rounded-2xl border border-warning/30 bg-warning/10 p-5">
          <h2 className="mb-2 font-semibold text-warning">Form emails not set up yet</h2>
          <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">
            Submissions are saved in Admin → Admissions, but you won&apos;t get email notifications until you add a Web3Forms key (free, takes 2 minutes).
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
            <li>Go to <a href="https://web3forms.com" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline">web3forms.com</a></li>
            <li>Enter your email: <strong>tejasdhore45@gmail.com</strong></li>
            <li>Copy the Access Key from your inbox</li>
            <li>Paste it below and click Save</li>
          </ol>
        </div>
      )}

      <form onSubmit={handleSave} className="max-w-2xl space-y-4 rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
        {[
          { key: 'collegeName', label: 'College Name' },
          { key: 'email', label: 'Email', type: 'email' },
          { key: 'phone', label: 'Phone', type: 'tel' },
          { key: 'address', label: 'Address' },
          { key: 'admissionDeadline', label: 'Admission Deadline' },
        ].map((field) => (
          <div key={field.key}>
            <label className="mb-1 block text-sm font-medium">{field.label}</label>
            <input
              type={field.type || 'text'}
              value={settings[field.key] || ''}
              onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })}
              className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800"
            />
          </div>
        ))}

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 dark:bg-primary/10">
          <label className="mb-1 block text-sm font-semibold">Web3Forms Access Key (for email notifications)</label>
          <p className="mb-2 text-xs text-slate-500">
            Required to receive form submissions in your Gmail inbox. Get free key at web3forms.com
          </p>
          <input
            type="text"
            value={settings.web3formsAccessKey || ''}
            onChange={(e) => setSettings({ ...settings, web3formsAccessKey: e.target.value })}
            placeholder="Paste your Web3Forms access key here"
            className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800"
          />
        </div>

        <button type="submit" className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white">
          {saved ? '✓ Saved!' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
