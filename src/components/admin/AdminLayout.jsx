import { Navigate, Outlet } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout() {
  const { authenticated } = useAdmin();

  if (!authenticated) return <Navigate to="/admin" replace />;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <AdminSidebar />
      <main className="ml-64 p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
