import { useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { useAdmin } from '../../context/AdminContext';

export default function AdminChatbot() {
  const { data, saveChatbotKB } = useAdmin();
  const [kb, setKb] = useState(data.chatbotKB || []);
  const [form, setForm] = useState({ keywords: '', answer: '', answer_hi: '' });
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    const entry = {
      id: Date.now(),
      keywords: form.keywords.split(',').map((k) => k.trim()),
      answer: form.answer,
      answer_hi: form.answer_hi,
    };
    const updated = [...kb, entry];
    setKb(updated);
    saveChatbotKB(updated);
    setForm({ keywords: '', answer: '', answer_hi: '' });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    const updated = kb.filter((e) => e.id !== id);
    setKb(updated);
    saveChatbotKB(updated);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Chatbot Knowledge Base</h1>
          <p className="text-sm text-slate-500">Train the AI chatbot with custom Q&A (English + Hindi)</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">
          <FaPlus /> Add Entry
        </button>
      </div>

      <div className="mb-6 rounded-2xl bg-blue-50 p-4 text-sm text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
        Default knowledge has 20 topics. Custom entries here override or extend the chatbot responses.
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="mb-6 rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <div className="grid gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Keywords (comma separated)</label>
              <input value={form.keywords} onChange={(e) => setForm({ ...form, keywords: e.target.value })} required placeholder="fee, fees, cost, शुल्क" className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Answer (English)</label>
              <textarea value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} required rows={3} className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Answer (Hindi)</label>
              <textarea value={form.answer_hi} onChange={(e) => setForm({ ...form, answer_hi: e.target.value })} rows={3} className="w-full rounded-xl border px-4 py-2.5 text-sm dark:border-slate-600 dark:bg-slate-800" />
            </div>
          </div>
          <button type="submit" className="mt-4 rounded-xl bg-success px-6 py-2.5 text-sm font-semibold text-white">Save Entry</button>
        </form>
      )}

      <div className="space-y-3">
        {kb.length === 0 ? (
          <p className="text-center text-slate-400">No custom entries. Default 20 topics are active.</p>
        ) : (
          kb.map((entry) => (
            <div key={entry.id} className="rounded-2xl bg-white p-5 shadow-md dark:bg-slate-900">
              <div className="flex justify-between">
                <div>
                  <p className="text-xs text-accent">{entry.keywords?.join(', ')}</p>
                  <p className="mt-1 text-sm">{entry.answer}</p>
                  {entry.answer_hi && <p className="mt-1 text-sm text-slate-500">{entry.answer_hi}</p>}
                </div>
                <button onClick={() => handleDelete(entry.id)} className="text-error"><FaTrash /></button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
