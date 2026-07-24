import { FaUserGraduate, FaBook, FaComments, FaRobot, FaEye, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';

const statCards = [
  { key: 'pageViews', label: 'Page Views', icon: FaEye, color: 'bg-blue-500' },
  { key: 'formSubmissions', label: 'Form Submissions', icon: FaUserGraduate, color: 'bg-success' },
  { key: 'chatbotQueries', label: 'Chatbot Queries', icon: FaRobot, color: 'bg-purple-500' },
  { key: 'whatsappClicks', label: 'WhatsApp Clicks', icon: FaWhatsapp, color: 'bg-[#25D366]' },
];

export default function AdminDashboard() {
  const { data, queries } = useAdmin();
  const analytics = data.analytics || {};
  const admissions = data.admissions || [];
  const emailConfigured = Boolean(data.settings?.web3formsAccessKey?.trim());

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Dashboard</h1>
      <p className="mb-8 text-sm text-slate-500">Welcome back! Here's your institution overview.</p>

      {!emailConfigured && (
        <div className="mb-6 rounded-2xl border border-warning/30 bg-warning/10 p-4">
          <p className="text-sm">
            <strong>Email notifications are off.</strong> Form data is saved here in Admissions, but you won&apos;t get Gmail messages until you add your Web3Forms key in{' '}
            <Link to="/admin/settings" className="font-semibold text-primary underline">Settings</Link>.
          </p>
        </div>
      )}

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.key} className="rounded-2xl bg-white p-5 shadow-md dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{card.label}</p>
                <p className="text-2xl font-bold">{analytics[card.key]?.toLocaleString() || 0}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${card.color}`}>
                <card.icon />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <FaUserGraduate className="text-success" /> Recent Form Submissions
          </h2>
          {admissions.length === 0 ? (
            <p className="text-sm text-slate-400">No form submissions yet. They appear here when students submit admission forms.</p>
          ) : (
            <div className="space-y-3">
              {admissions.slice(0, 5).map((a) => (
                <div key={a.id} className="rounded-xl border border-slate-100 p-3 dark:border-slate-700">
                  <p className="text-sm font-medium">{a.studentName} — {a.course}</p>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-400">
                    <span>{a.phone}</span>
                    <span>{a.applicationId}</span>
                    <span className="text-success">{a.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <FaComments className="text-warning" /> Recent Student Queries
          </h2>
          {queries.length === 0 ? (
            <p className="text-sm text-slate-400">No queries yet. They appear when chatbot can't answer.</p>
          ) : (
            <div className="space-y-3">
              {queries.slice(0, 5).map((q) => (
                <div key={q.id} className="rounded-xl border border-slate-100 p-3 dark:border-slate-700">
                  <p className="text-sm">{q.query}</p>
                  <div className="mt-1 flex gap-3 text-xs text-slate-400">
                    <span>{q.date}</span>
                    <span className={q.status === 'pending' ? 'text-warning' : 'text-success'}>{q.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <FaBook className="text-primary" /> Quick Stats
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span>Courses Managed</span>
              <span className="font-semibold">{data.courses?.length || 0} custom + 8 default</span>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span>Faculty Entries</span>
              <span className="font-semibold">{data.faculty?.length || 0} custom + 6 default</span>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span>Active Notices</span>
              <span className="font-semibold">{data.notices?.length || 0}</span>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span>Chatbot KB Entries</span>
              <span className="font-semibold">{data.chatbotKB?.length || 0} custom + 20 default</span>
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span>Admission Deadline</span>
              <span className="font-semibold text-warning">{data.settings?.admissionDeadline || '30 June 2026'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
