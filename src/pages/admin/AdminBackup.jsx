import { useState, useRef } from 'react';
import { FaDownload, FaUpload, FaCheck } from 'react-icons/fa';
import { useAdmin } from '../../context/AdminContext';

export default function AdminBackup() {
  const { backup, restore } = useAdmin();
  const [message, setMessage] = useState('');
  const fileRef = useRef();

  const handleExport = () => {
    const data = backup();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vbhi-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage('Backup downloaded successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const ok = restore(ev.target.result);
      setMessage(ok ? 'Backup restored successfully!' : 'Failed to restore backup. Invalid file.');
      setTimeout(() => setMessage(''), 3000);
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Backup & Restore</h1>
      <p className="mb-8 text-sm text-slate-500">Export or import all admin data, settings, and student queries.</p>

      {message && (
        <div className="mb-6 flex items-center gap-2 rounded-xl bg-success/10 p-4 text-sm text-success">
          <FaCheck /> {message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <FaDownload className="mb-4 text-3xl text-primary" />
          <h2 className="mb-2 text-lg font-semibold">Export Backup</h2>
          <p className="mb-4 text-sm text-slate-500">Download all data as a JSON file.</p>
          <button onClick={handleExport} className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white">
            Download Backup
          </button>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <FaUpload className="mb-4 text-3xl text-accent" />
          <h2 className="mb-2 text-lg font-semibold">Import Backup</h2>
          <p className="mb-4 text-sm text-slate-500">Restore data from a previous backup file.</p>
          <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
          <button onClick={() => fileRef.current?.click()} className="rounded-xl border-2 border-primary px-6 py-2.5 text-sm font-semibold text-primary">
            Upload Backup
          </button>
        </div>
      </div>
    </div>
  );
}
