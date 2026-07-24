import { useState } from 'react';
import { FaPlus, FaTrash, FaEdit } from 'react-icons/fa';

export default function AdminCRUD({ title, description, items = [], fields, onAdd, onDelete, emptyMessage }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({});

  const initForm = () => {
    const f = {};
    fields.forEach((field) => { f[field.name] = ''; });
    return f;
  };

  const handleAdd = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm(initForm());
    setShowForm(false);
  };

  const update = (name, value) => setForm({ ...form, [name]: value });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
          {description && <p className="text-sm text-slate-500">{description}</p>}
        </div>
        <button
          onClick={() => { setShowForm(!showForm); setForm(initForm()); }}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
        >
          <FaPlus /> Add New
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="mb-6 rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                <label className="mb-1 block text-sm font-medium">{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    value={form[field.name] || ''}
                    onChange={(e) => update(field.name, e.target.value)}
                    required={field.required}
                    rows={3}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-accent dark:border-slate-600 dark:bg-slate-800"
                  />
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={form[field.name] || ''}
                    onChange={(e) => update(field.name, e.target.value)}
                    required={field.required}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-accent dark:border-slate-600 dark:bg-slate-800"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-3">
            <button type="submit" className="rounded-xl bg-success px-6 py-2.5 text-sm font-semibold text-white">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm dark:border-slate-600">Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl bg-white shadow-md dark:bg-slate-900">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
            <tr>
              {fields.map((f) => (
                <th key={f.name} className="px-4 py-3 font-semibold">{f.label}</th>
              ))}
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={fields.length + 1} className="px-4 py-8 text-center text-slate-400">
                  {emptyMessage || 'No items yet. Click Add New to create one.'}
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="border-b border-slate-50 dark:border-slate-800">
                  {fields.map((f) => (
                    <td key={f.name} className="max-w-[200px] truncate px-4 py-3">{item[f.name]}</td>
                  ))}
                  <td className="px-4 py-3">
                    <button onClick={() => onDelete(item.id)} className="rounded-lg p-2 text-error transition hover:bg-error/10" aria-label="Delete">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
