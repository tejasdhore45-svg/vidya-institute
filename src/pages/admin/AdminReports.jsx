import { useAdmin } from '../../context/AdminContext';

export default function AdminReports() {
  const { data, queries } = useAdmin();

  const report = {
    totalCourses: (data.courses?.length || 0) + 8,
    totalFaculty: (data.faculty?.length || 0) + 6,
    totalNotices: data.notices?.length || 0,
    totalNews: data.news?.length || 0,
    totalEvents: data.events?.length || 0,
    pendingQueries: queries.filter((q) => q.status === 'pending').length,
    resolvedQueries: queries.filter((q) => q.status === 'resolved').length,
    chatbotKBEntries: (data.chatbotKB?.length || 0) + 20,
    formSubmissions: data.analytics?.formSubmissions || 0,
  };

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Reports</h1>
      <p className="mb-8 text-sm text-slate-500">Summary report of all institution data.</p>

      <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-semibold">Institution Summary Report</h2>
        <p className="mb-4 text-xs text-slate-400">Generated: {new Date().toLocaleString('en-IN')}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {Object.entries(report).map(([key, val]) => (
            <div key={key} className="flex justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span className="capitalize text-slate-600 dark:text-slate-300">{key.replace(/([A-Z])/g, ' $1')}</span>
              <span className="font-bold">{val}</span>
            </div>
          ))}
        </div>
        <button
          onClick={() => window.print()}
          className="mt-6 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white"
        >
          Print Report
        </button>
      </div>
    </div>
  );
}
