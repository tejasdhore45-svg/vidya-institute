import { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminSEO() {
  const { data, saveSEO } = useAdmin();
  const [seo, setSeo] = useState(data.seo || {});
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    saveSEO(seo);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">SEO Settings</h1>
      <p className="mb-8 text-sm text-slate-500">Optimize your website for search engines.</p>

      <form onSubmit={handleSave} className="max-w-2xl space-y-4 rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
        <div>
          <label className="mb-1 block text-sm font-medium">Site Title</label>
          <input value={seo.title || ''} onChange={(e) => setSeo({ ...seo, title: e.target.value })} className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Meta Description</label>
          <textarea value={seo.description || ''} onChange={(e) => setSeo({ ...seo, description: e.target.value })} rows={3} className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Keywords</label>
          <input value={seo.keywords || ''} onChange={(e) => setSeo({ ...seo, keywords: e.target.value })} className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800" />
        </div>
        <button type="submit" className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white">
          {saved ? '✓ Saved!' : 'Save SEO Settings'}
        </button>
      </form>
    </div>
  );
}
