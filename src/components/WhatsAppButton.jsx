import { FaWhatsapp } from 'react-icons/fa';
import collegeInfo from '../data/collegeInfo.json';

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    'Hello! I am interested in admission at Vidya Bharati Institute. Please provide more information.'
  );
  const url = `https://wa.me/${collegeInfo.whatsapp}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-float fixed right-6 bottom-24 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg transition duration-300 hover:scale-110 hover:shadow-2xl"
      style={{ boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)' }}
    >
      <FaWhatsapp />
    </a>
  );
}
