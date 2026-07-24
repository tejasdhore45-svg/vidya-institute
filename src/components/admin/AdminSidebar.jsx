import { NavLink, useNavigate } from 'react-router-dom';
import {
  FaTachometerAlt, FaUserGraduate, FaBook, FaChalkboardTeacher, FaImages,
  FaNewspaper, FaCalendarAlt, FaBell, FaComments, FaRobot, FaSearch,
  FaCog, FaPhotoVideo, FaUsers, FaChartBar, FaFileAlt, FaDatabase, FaSignOutAlt,
} from 'react-icons/fa';
import { useAdmin } from '../../context/AdminContext';

const menuItems = [
  { to: '/admin/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
  { to: '/admin/admissions', icon: FaUserGraduate, label: 'Admissions' },
  { to: '/admin/courses', icon: FaBook, label: 'Courses' },
  { to: '/admin/faculty', icon: FaChalkboardTeacher, label: 'Faculty' },
  { to: '/admin/gallery', icon: FaImages, label: 'Gallery' },
  { to: '/admin/news', icon: FaNewspaper, label: 'News' },
  { to: '/admin/events', icon: FaCalendarAlt, label: 'Events' },
  { to: '/admin/notices', icon: FaBell, label: 'Notices' },
  { to: '/admin/queries', icon: FaComments, label: 'Student Queries' },
  { to: '/admin/chatbot', icon: FaRobot, label: 'Chatbot KB' },
  { to: '/admin/seo', icon: FaSearch, label: 'SEO' },
  { to: '/admin/settings', icon: FaCog, label: 'Settings' },
  { to: '/admin/media', icon: FaPhotoVideo, label: 'Media Library' },
  { to: '/admin/users', icon: FaUsers, label: 'Users' },
  { to: '/admin/analytics', icon: FaChartBar, label: 'Analytics' },
  { to: '/admin/reports', icon: FaFileAlt, label: 'Reports' },
  { to: '/admin/backup', icon: FaDatabase, label: 'Backup' },
];

export default function AdminSidebar() {
  const { logout } = useAdmin();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <aside className="fixed top-0 left-0 z-30 flex h-screen w-64 flex-col bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-5">
        <h2 className="text-lg font-bold">VBHI Admin</h2>
        <p className="text-xs text-slate-400">Management Panel</p>
      </div>
      <nav className="flex-1 overflow-y-auto p-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                isActive ? 'bg-primary text-white' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <item.icon className="text-sm" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 border-t border-slate-700 p-4 text-sm text-slate-400 transition hover:text-white"
      >
        <FaSignOutAlt /> Logout
      </button>
    </aside>
  );
}
