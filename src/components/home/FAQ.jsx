import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import faq from '../../data/faq.json';

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="section-padding bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-3xl">
        <SectionTitle
          subtitle="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers to common questions about admissions, fees, and campus life."
        />
        <div className="space-y-3">
          {faq.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-700"
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="flex w-full items-center justify-between px-6 py-4 text-left font-medium text-slate-900 transition hover:bg-slate-50 dark:text-white dark:hover:bg-slate-800"
              >
                {item.question}
                <FaChevronDown
                  className={`shrink-0 transition-transform ${openId === item.id ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-700 dark:text-slate-300">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
