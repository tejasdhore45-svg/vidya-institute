import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { AdminProvider } from './context/AdminContext';
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const CoursesAdmissions = lazy(() => import('./pages/CoursesAdmissions'));
const FacultyCampus = lazy(() => import('./pages/FacultyCampus'));
const Contact = lazy(() => import('./pages/Contact'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminAdmissions = lazy(() => import('./pages/admin/AdminAdmissions'));
const AdminCourses = lazy(() => import('./pages/admin/AdminCourses'));
const AdminFaculty = lazy(() => import('./pages/admin/AdminFaculty'));
const AdminGallery = lazy(() => import('./pages/admin/AdminGallery'));
const AdminNews = lazy(() => import('./pages/admin/AdminNews'));
const AdminEvents = lazy(() => import('./pages/admin/AdminEvents'));
const AdminNotices = lazy(() => import('./pages/admin/AdminNotices'));
const AdminQueries = lazy(() => import('./pages/admin/AdminQueries'));
const AdminChatbot = lazy(() => import('./pages/admin/AdminChatbot'));
const AdminSEO = lazy(() => import('./pages/admin/AdminSEO'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminMedia = lazy(() => import('./pages/admin/AdminMedia'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'));
const AdminReports = lazy(() => import('./pages/admin/AdminReports'));
const AdminBackup = lazy(() => import('./pages/admin/AdminBackup'));

function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading page">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <AdminProvider>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/courses" element={<CoursesAdmissions />} />
                  <Route path="/faculty-campus" element={<FacultyCampus />} />
                  <Route path="/contact" element={<Contact />} />
                </Route>

                <Route path="/admin" element={<AdminLogin />} />
                <Route element={<AdminLayout />}>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/admissions" element={<AdminAdmissions />} />
                  <Route path="/admin/courses" element={<AdminCourses />} />
                  <Route path="/admin/faculty" element={<AdminFaculty />} />
                  <Route path="/admin/gallery" element={<AdminGallery />} />
                  <Route path="/admin/news" element={<AdminNews />} />
                  <Route path="/admin/events" element={<AdminEvents />} />
                  <Route path="/admin/notices" element={<AdminNotices />} />
                  <Route path="/admin/queries" element={<AdminQueries />} />
                  <Route path="/admin/chatbot" element={<AdminChatbot />} />
                  <Route path="/admin/seo" element={<AdminSEO />} />
                  <Route path="/admin/settings" element={<AdminSettings />} />
                  <Route path="/admin/media" element={<AdminMedia />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                  <Route path="/admin/analytics" element={<AdminAnalytics />} />
                  <Route path="/admin/reports" element={<AdminReports />} />
                  <Route path="/admin/backup" element={<AdminBackup />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AdminProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
