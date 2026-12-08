import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PHILOSOPHERS } from './hobbiesData';

function PhilosopherAvatar({ id, accent }) {
  return (
    <svg viewBox="0 0 64 64" className="philo-avatar-svg" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill={accent} stroke="#1f2328" strokeWidth="2.4" />
      <path d="M14 55 C17 44, 47 44, 50 55" fill="#1f2328" />
      <circle cx="32" cy="26" r="10.5" fill="#fffdf7" stroke="#1f2328" strokeWidth="2.2" />
      {id === 'osho' && (
        <>
          <path d="M21 22 C24 14, 40 14, 43 22 Z" fill="#1f2328" />
          <path d="M22 30 C24 44, 40 44, 42 30" fill="#f1f5f9" stroke="#1f2328" strokeWidth="1.8" />
        </>
      )}
      {id === 'krishnamurti' && (
        <path d="M21 25 C22 15, 42 15, 43 25 C39 19, 25 19, 21 25 Z" fill="#e2e8f0" stroke="#1f2328" strokeWidth="1.8" />
      )}
      {id === 'nietzsche' && (
        <>
          <path d="M22 23 C24 15, 40 15, 42 23" fill="#475569" stroke="#1f2328" strokeWidth="1.8" />
          <path d="M23 31 C27 27, 37 27, 41 31 C38 35, 26 35, 23 31 Z" fill="#334155" stroke="#1f2328" strokeWidth="1.5" />
        </>
      )}
      {id === 'marcus' && (
        <>
          <path d="M20 23 C21 13, 43 13, 44 23" fill="#cbd5e1" stroke="#1f2328" strokeWidth="2" />
          <path d="M22 31 C25 40, 39 40, 42 31" fill="#e2e8f0" stroke="#1f2328" strokeWidth="1.7" />
        </>
      )}
      {id === 'socrates' && (
        <path d="M21 29 C22 42, 42 42, 43 29" fill="#e2e8f0" stroke="#1f2328" strokeWidth="1.8" />
      )}
      {id === 'watts' && (
        <>
          <path d="M22 22 C25 15, 39 15, 42 22" fill="#94a3b8" stroke="#1f2328" strokeWidth="1.6" />
          <path d="M24 31 C26 39, 38 39, 40 31" fill="#cbd5e1" stroke="#1f2328" strokeWidth="1.6" />
        </>
      )}
      <circle cx="28.5" cy="25.5" r="1.4" fill="#1f2328" />
      <circle cx="35.5" cy="25.5" r="1.4" fill="#1f2328" />
    </svg>
  );
}

export default function PhilosophyModal() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="hobby-detail-body">
      <div className="philo-grid">
        {PHILOSOPHERS.map((p, idx) => {
          const isOpen = expandedId === p.id;
          return (
            <motion.article
              key={p.id}
              className="philo-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
            >
              <div className="philo-top">
                <PhilosopherAvatar id={p.id} accent={p.accent} />
                <div>
                  <h4 className="philo-name">{p.name}</h4>
                  <div className="philo-era">{p.era}</div>
                </div>
              </div>

              <p className="philo-intro">{p.intro}</p>

              <div className="philo-ideas">
                {p.ideas.map((idea) => (
                  <span key={idea} className="philo-tag" style={{ backgroundColor: `${p.accent}33` }}>
                    {idea}
                  </span>
                ))}
              </div>

              <blockquote className="philo-thought">“{p.thought}”</blockquote>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    className="philo-more"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {p.more}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="button"
                className="philo-read-btn"
                onClick={() => setExpandedId((prev) => (prev === p.id ? null : p.id))}
                aria-expanded={isOpen}
              >
                <span>{isOpen ? 'Show less' : 'Read More'}</span>
                {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
