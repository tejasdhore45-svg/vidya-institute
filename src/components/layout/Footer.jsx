import { Link } from 'react-router-dom';
import { FaGraduationCap, FaFacebook, FaInstagram, FaYoutube, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import collegeInfo from '../../data/collegeInfo.json';
import leadership from '../../data/leadership.json';

export default function Footer() {
  const officer = leadership.admissionOfficer;
  return (
    <footer className="gradient-footer text-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-highlight/20 ring-1 ring-white/20">
                <FaGraduationCap className="text-xl" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold">{collegeInfo.shortName}</span>
            </div>
            <p className="text-sm leading-relaxed text-blue-100">{collegeInfo.tagline}</p>
            <p className="mt-2 text-xs text-blue-200">{collegeInfo.accreditation}</p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/courses" className="hover:text-white">Courses & Admissions</Link></li>
              <li><Link to="/faculty-campus" className="hover:text-white">Faculty & Campus</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Admission Office</h3>
            <ul className="space-y-3 text-sm text-blue-100">
              <li><strong>{officer.name}</strong></li>
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 shrink-0" aria-hidden="true" />
                <address className="not-italic">{collegeInfo.address}</address>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone aria-hidden="true" />
                <a href={`tel:${collegeInfo.phone.replace(/\s/g, '')}`} className="hover:text-white">{collegeInfo.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope aria-hidden="true" />
                <a href={`mailto:${collegeInfo.email}`} className="hover:text-white">{collegeInfo.email}</a>
              </li>
              <li className="text-xs text-blue-200">{officer.officeHours}</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="flex gap-3">
              <a href={collegeInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href={collegeInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href={collegeInfo.social.youtube} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30" aria-label="YouTube">
                <FaYoutube />
              </a>
              <a href={collegeInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
            <p className="mt-4 text-xs text-blue-200">{collegeInfo.officeHours}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-accent/20 pt-8 text-center text-sm text-blue-200/80">
          <p>&copy; {new Date().getFullYear()} {collegeInfo.name}. All rights reserved.</p>
          <p className="mt-1">Developed by {collegeInfo.owner}</p>
        </div>
      </div>
    </footer>
  );
}
