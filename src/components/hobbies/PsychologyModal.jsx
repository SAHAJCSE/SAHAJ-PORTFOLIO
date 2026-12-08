import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { PSYCHOLOGY_FAQS } from './hobbiesData';

export default function PsychologyModal() {
  const [openId, setOpenId] = useState(PSYCHOLOGY_FAQS[0].id);

  return (
    <div className="hobby-detail-body psych-faq-wrap">
      <div className="psych-faq-list">
        {PSYCHOLOGY_FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className={`psych-faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="psych-faq-q"
                onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown size={17} className="psych-faq-chevron" />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="psych-faq-a-wrap"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="psych-faq-a">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
