import { FaEye, FaUserGraduate, FaRobot, FaWhatsapp } from 'react-icons/fa';
import { useAdmin } from '../../context/AdminContext';

export default function AdminAnalytics() {
  const { data } = useAdmin();
  const a = data.analytics || {};

  const metrics = [
    { label: 'Total Page Views', value: a.pageViews, icon: FaEye, change: '+12%' },
    { label: 'Form Submissions', value: a.formSubmissions, icon: FaUserGraduate, change: '+8%' },
    { label: 'Chatbot Queries', value: a.chatbotQueries, icon: FaRobot, change: '+24%' },
    { label: 'WhatsApp Clicks', value: a.whatsappClicks, icon: FaWhatsapp, change: '+15%' },
  ];

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Analytics</h1>
      <p className="mb-8 text-sm text-slate-500">Website performance and engagement metrics.</p>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-2xl bg-white p-5 shadow-md dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <m.icon className="text-2xl text-primary" />
              <span className="text-xs font-medium text-success">{m.change}</span>
            </div>
            <p className="mt-3 text-2xl font-bold">{m.value?.toLocaleString()}</p>
            <p className="text-sm text-slate-500">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-semibold">Traffic Overview (Demo Data)</h2>
        <div className="flex h-48 items-end gap-2">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-lg bg-primary/80 transition hover:bg-primary" style={{ height: `${h}%` }} title={`Month ${i + 1}`} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-slate-400">
          <span>Jan</span><span>Jun</span><span>Dec</span>
        </div>
      </div>
    </div>
  );
}
