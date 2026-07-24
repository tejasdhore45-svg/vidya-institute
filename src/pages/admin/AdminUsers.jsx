import { FaUserShield } from 'react-icons/fa';
import { useAdmin } from '../../context/AdminContext';

export default function AdminUsers() {
  const { data } = useAdmin();
  const users = data.users || [];

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Users</h1>
      <p className="mb-8 text-sm text-slate-500">Manage admin and staff accounts.</p>

      <div className="grid gap-4 sm:grid-cols-2">
        {users.map((user) => (
          <div key={user.id} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md dark:bg-slate-900">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FaUserShield />
            </div>
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-slate-500">{user.email}</p>
              <span className="mt-1 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium text-primary">{user.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
