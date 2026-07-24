import { FaCheck, FaClock } from 'react-icons/fa';
import { useAdmin } from '../../context/AdminContext';

export default function AdminQueries() {
  const { queries, resolveQuery } = useAdmin();

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Student Queries</h1>
      <p className="mb-8 text-sm text-slate-500">Questions the chatbot couldn't answer — escalated automatically.</p>

      <div className="space-y-4">
        {queries.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center text-slate-400 shadow-md dark:bg-slate-900">
            No student queries yet. They appear when the chatbot escalates unknown questions.
          </div>
        ) : (
          queries.map((q) => (
            <div key={q.id} className="flex items-start justify-between rounded-2xl bg-white p-5 shadow-md dark:bg-slate-900">
              <div className="flex-1">
                <p className="font-medium">{q.query}</p>
                <div className="mt-2 flex gap-4 text-xs text-slate-400">
                  <span>{q.date}</span>
                  <span>Lang: {q.language === 'hi' ? 'Hindi' : 'English'}</span>
                  <span className={`flex items-center gap-1 ${q.status === 'pending' ? 'text-warning' : 'text-success'}`}>
                    {q.status === 'pending' ? <FaClock /> : <FaCheck />}
                    {q.status}
                  </span>
                </div>
              </div>
              {q.status === 'pending' && (
                <button
                  onClick={() => resolveQuery(q.id, 'resolved')}
                  className="ml-4 rounded-xl bg-success px-4 py-2 text-xs font-semibold text-white"
                >
                  Mark Resolved
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
