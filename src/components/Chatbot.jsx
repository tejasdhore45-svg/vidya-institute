import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane, FaWhatsapp, FaGlobe } from 'react-icons/fa';
import { processMessage, quickReplies, detectLanguage } from '../utils/chatbotEngine';
import collegeInfo from '../data/collegeInfo.json';

const HINDI_CHARS = /[\u0900-\u097F]/;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [context, setContext] = useState({});
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! 👋 How can I help you today?\n\nI'm VBHI Smart Guide — ask me anything about admissions, courses, fees, hostel, placements, campus & more.\n\nनमस्ते! मैं हिंदी में भी मदद कर सकता हूं।", actions: ['quick'] },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    document.body.classList.toggle('chatbot-open', isOpen);
    return () => document.body.classList.remove('chatbot-open');
  }, [isOpen]);

  const toggleLang = () => {
    const next = language === 'en' ? 'hi' : 'en';
    setLanguage(next);
    const greeting = next === 'hi'
      ? 'भाषा हिंदी में बदल गई। अब आप हिंदी में प्रश्न पूछ सकते हैं।'
      : 'Language switched to English. You can now ask questions in English.';
    setMessages((prev) => [...prev, { role: 'bot', text: greeting }]);
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const detectedLang = detectLanguage(text);
    const activeLang = HINDI_CHARS.test(text) ? 'hi' : language;

    setMessages((prev) => [...prev, { role: 'user', text: text.trim() }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const result = processMessage(text, { ...context, language: activeLang });
      if (result.updateContext) setContext((c) => ({ ...c, ...result.updateContext }));
      setMessages((prev) => [...prev, { role: 'bot', text: result.text, actions: result.actions || [] }]);
      setTyping(false);
    }, 600 + Math.random() * 400);
  };

  const ActionButton = ({ action }) => {
    const waUrl = `https://wa.me/${collegeInfo.whatsapp}?text=${encodeURIComponent('Hello VBHI! I need admission help.')}`;
    const buttons = {
      apply_link: <Link to="/courses#apply" onClick={() => setIsOpen(false)} className="mt-2 inline-block rounded-lg bg-success px-3 py-1.5 text-xs font-medium text-white">Apply Now →</Link>,
      courses_link: <Link to="/courses" onClick={() => setIsOpen(false)} className="mt-2 inline-block rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white">View Courses →</Link>,
      whatsapp: <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-medium text-white"><FaWhatsapp /> WhatsApp</a>,
      contact: <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-2 inline-block rounded-lg bg-slate-600 px-3 py-1.5 text-xs font-medium text-white">Contact Us →</Link>,
      admission_next: <button onClick={() => sendMessage('next step')} className="mt-2 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white">Next Step →</button>,
    };
    return buttons[action] || null;
  };

  const replies = quickReplies[language] || quickReplies.en;

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI chatbot"
        className="fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-2xl text-white shadow-xl transition duration-300 hover:scale-110"
        style={{ boxShadow: '0 4px 24px rgba(12, 30, 58, 0.35)' }}
      >
        {isOpen ? <FaTimes /> : <FaRobot />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed right-4 bottom-24 z-40 flex h-[520px] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:right-6 dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="gradient-hero flex items-center justify-between px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <FaRobot className="text-2xl" />
                <div>
                  <h3 className="font-semibold">VBHI Smart Guide</h3>
                  <p className="text-xs text-blue-100">Ask about fees, courses, admissions & more • {language === 'hi' ? 'हिंदी' : 'English'}</p>
                </div>
              </div>
              <button onClick={toggleLang} aria-label="Toggle language" className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-1 text-xs transition hover:bg-white/30">
                <FaGlobe /> {language === 'en' ? 'हिं' : 'EN'}
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4" role="log" aria-live="polite">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'rounded-br-md bg-primary text-white'
                      : 'rounded-bl-md bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                  }`}>
                    {msg.text}
                    {msg.actions?.map((a) => <ActionButton key={a} action={a} />)}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3 dark:bg-slate-800">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '150ms' }} />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-slate-100 px-3 py-2 dark:border-slate-700">
              {replies.map((q) => (
                <button key={q} onClick={() => sendMessage(q)} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 transition hover:bg-accent/20 dark:bg-slate-800 dark:text-slate-200">
                  {q}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} className="flex gap-2 border-t border-slate-100 p-3 dark:border-slate-700">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={language === 'hi' ? 'प्रवेश, शुल्क, कोर्स के बारे में पूछें...' : 'Ask about admission, fees, courses...'}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-accent dark:border-slate-600 dark:bg-slate-800"
                aria-label="Chat message"
              />
              <button type="submit" className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-primary-dark" aria-label="Send">
                <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
