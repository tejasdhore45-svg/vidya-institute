import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from '../Chatbot';
import WhatsAppButton from '../WhatsAppButton';

export default function Layout() {
  return (
    <div className="bg-mesh min-h-screen text-slate-900 dark:text-slate-100">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <Footer />
      <Chatbot />
      <WhatsAppButton />
    </div>
  );
}
