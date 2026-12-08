import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUp, RotateCcw } from 'lucide-react';

const MAX_QUESTIONS = 10;

const SUGGESTED_QUESTIONS = [
  'What projects have you worked on?',
  'How do you approach product strategy?',
  'What are your favorite parts of design?',
  'What are you most proud of?',
];

const KNOWLEDGE_BASE = [
  {
    keywords: ['project', 'work', 'built', 'build', 'portfolio', 'shipped', 'made'],
    answer:
      'I build at the intersection of AI products, design systems, and frontend code. My featured projects include:\n\n• **AI agent in the taskbar (2026)** — an ambient system-tray companion built end-to-end in design & code.\n• **A scalable design system (2026)** — unified 9 error and recovery states into one accessible token spec.\n• **Quick view shortcuts (2025)** — high-craft interaction design for inline research previews.\n• **Desktop home experience (2025)** — calm notification grouping and daily planning.',
    action: { label: 'View Work', page: 'work' },
  },
  {
    keywords: ['strategy', 'approach', 'process', 'product', 'think', 'problem'],
    answer:
      'My approach to product strategy starts by building real interactive prototypes early rather than staying stuck in static slides. As a CSE student and builder, I pair user clarity with technical constraints from day one — simplifying edge cases (like system errors and latency states) before adding visual polish.',
    action: { label: 'Read Case Study', page: 'work' },
  },
  {
    keywords: ['favorite', 'favourite', 'design', 'love', 'enjoy', 'craft', 'animation', 'motion'],
    answer:
      'My favorite part of design is interaction craft — micro-animations, tactile physics, and turning complex AI workflows into calm, playful moments. I love sketching rough ideas in old notebooks first, then bringing them alive directly in React, CSS, and motion code.',
    action: { label: 'Explore Sidequests', page: 'sidequests' },
  },
  {
    keywords: ['proud', 'sonu', 'diesel', 'bathi', 'bhatti', 'dad', 'business', 'achievement', 'best', 'highlight'],
    answer:
      'One project I’m especially proud of is **Sonu Diesel Bhatti** (sonu-disel-bathi.vercel.app) — where I brought my dad’s business online completely on my own using tech. It taught me how to take a real-world business from offline to online, design for everyday customers, and ship end-to-end.',
    action: { label: 'About Me', page: 'about' },
  },
  {
    keywords: ['who', 'sahaj', 'about', 'you', 'cse', 'student', 'background', 'bio', 'education', 'school', 'college', 'university', 'chitkara', 'kendriya', 'kv', 'sirsa', '10th', '12th'],
    answer:
      'I’m **Sahaj** — a B.E. CSE student at **Chitkara University (2025 – 2029)**, product designer, and frontend builder. Before college, I completed my 10th (2023 – 2024) and 12th (2024 – 2025) from **Kendriya Vidyalaya No. 1, Air Force Station Sirsa (A.F.S.)**.',
    action: { label: 'About Me & Education', page: 'about' },
  },
  {
    keywords: ['skill', 'stack', 'tech', 'code', 'react', 'frontend', 'backend', 'java', 'sql', 'supabase', 'n8n', 'make', 'figma', 'tools', 'language'],
    answer:
      '• **Frontend**: React, TypeScript, HTML5 / CSS3, Tailwind, Vite\n• **Backend**: Supabase, Java, SQL, JDBC, Firebase, Redis\n• **AI & Automation**: n8n, Make, OpenAI / Claude API, AI Agent Orchestration\n• **Other**: Figma, Linux / CLI, Vercel, Netlify, Railway, GitHub, Python, C, C++',
    action: { label: 'View Toolkit', page: 'about' },
  },
  {
    keywords: ['sidequest', 'hobby', 'hobbies', 'fun', 'play', 'sketch', 'game', 'drawing', 'music', 'philosophy', 'psychology', 'badminton', 'sport'],
    answer:
      'Outside of tech, my hobbies are **Drawing**, **Gaming**, **Listening to Music**, **Philosophy**, **Psychology**, and playing **Badminton** — plus fun web Sidequests like **Frog Friend**, **In Full Bloom**, and **Tiny Games**!',
    action: { label: 'My Hobbies & About', page: 'about' },
  },
  {
    keywords: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github', 'instagram', 'social', 'talk'],
    answer:
      'You can reach me anytime at **sahajsingh81844@gmail.com**, or connect via GitHub (**SAHAJCSE**), LinkedIn, and Instagram (**@sahaj_pvt.67**) in the footer below. Always happy to chat about AI product design, frontend engineering, or new collaborations!',
  },
];

function getReplyForQuery(raw) {
  const q = raw.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += kw.length > 5 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best) return best;

  return {
    answer:
      'Great question! I’m **S-AI**, Sahaj’s portfolio assistant. Sahaj is a CSE student, product designer, and frontend builder focused on AI products, design systems, and playful interactions.\n\nTry asking about his **projects**, **product strategy**, **tech stack**, **sidequests**, or **how to get in touch**!',
    action: { label: 'Explore Work', page: 'work' },
  };
}

function SparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C12.9 8.2 15.8 11.1 22 12C15.8 12.9 12.9 15.8 12 22C11.1 15.8 8.2 12.9 2 12C8.2 11.1 11.1 8.2 12 2Z"
        fill="#e87a2e"
      />
    </svg>
  );
}

function FormattedAnswer({ text }) {
  const paragraphs = text.split('\n\n');
  return (
    <div className="sai-answer-text">
      {paragraphs.map((p, idx) => {
        const lines = p.split('\n');
        return (
          <p key={idx}>
            {lines.map((line, lIdx) => {
              const parts = line.split(/(\*\*[^*]+\*\*)/g);
              return (
                <React.Fragment key={lIdx}>
                  {parts.map((part, pIdx) =>
                    part.startsWith('**') && part.endsWith('**') ? (
                      <strong key={pIdx}>{part.slice(2, -2)}</strong>
                    ) : (
                      part
                    )
                  )}
                  {lIdx < lines.length - 1 && <br />}
                </React.Fragment>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}

export default function SahajAISidebar({ open, onClose, onNavigate }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  const userCount = messages.filter((m) => m.role === 'user').length;
  const limitReached = userCount >= MAX_QUESTIONS;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 220);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const askQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed || typing || limitReached) return;

    const userMsg = { id: Date.now(), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = getReplyForQuery(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'ai',
          text: reply.answer,
          action: reply.action,
        },
      ]);
      setTyping(false);
    }, 380);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  const handleReset = () => {
    setMessages([]);
    setInput('');
    setTyping(false);
    inputRef.current?.focus();
  };

  const handleActionClick = (e, page) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onClose();
    onNavigate(page, rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sai-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="sai-sidebar"
            aria-label="S-AI Ask Sahaj sidebar"
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <div className="sai-top-pattern" aria-hidden="true" />

            <header className="sai-header">
              <div className="sai-title">
                <SparkleIcon />
                <span>Ask Sahaj</span>
                <span className="sai-badge">S-AI</span>
              </div>

              <div className="sai-header-actions">
                {messages.length > 0 && (
                  <button
                    type="button"
                    className="sai-icon-btn"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="Reset chat"
                  >
                    <RotateCcw size={15} />
                  </button>
                )}
                <button
                  type="button"
                  className="sai-icon-btn"
                  onClick={onClose}
                  aria-label="Close S-AI sidebar"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </header>

            <div className="sai-body" ref={bodyRef}>
              {messages.length === 0 ? (
                <div className="sai-welcome">
                  <h2>Hi! Ask me anything about my work.</h2>
                  <div className="sai-suggestions">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        className="sai-chip"
                        onClick={() => askQuestion(q)}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="sai-thread">
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      className={`sai-msg sai-msg-${m.role}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24 }}
                    >
                      {m.role === 'ai' ? (
                        <div className="sai-ai-bubble">
                          <FormattedAnswer text={m.text} />
                          {m.action && (
                            <button
                              type="button"
                              className="sai-action-pill"
                              onClick={(e) => handleActionClick(e, m.action.page)}
                            >
                              {m.action.label} →
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="sai-user-bubble">{m.text}</div>
                      )}
                    </motion.div>
                  ))}

                  {typing && (
                    <div className="sai-msg sai-msg-ai">
                      <div className="sai-ai-bubble sai-typing" aria-label="Thinking">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="sai-composer-wrap">
              <form className="sai-composer" onSubmit={handleSubmit}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={limitReached ? 'Limit reached — reset to ask more' : 'Ask me anything...'}
                  disabled={limitReached}
                  aria-label="Ask Sahaj AI anything"
                />
                <button
                  type="submit"
                  className="sai-send-btn"
                  disabled={!input.trim() || typing || limitReached}
                  aria-label="Send question"
                >
                  <ArrowUp size={16} />
                </button>
              </form>

              <div className="sai-footer-note">
                <span>AI answers can be wrong. Check anything important.</span>
                <span>
                  {userCount}/{MAX_QUESTIONS}
                </span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

