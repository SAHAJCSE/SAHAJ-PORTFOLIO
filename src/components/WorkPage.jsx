import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquarePlus, Star, X } from 'lucide-react';
import { ASSETS, WORK_ITEMS, TESTIMONIAL_CARDS } from '../data/portfolioData';
import {
  FEEDBACK_SYNC_EVENT,
  loadSavedFeedback,
  saveFeedbackList,
} from '../utils/feedbackStorage';
import ScrollBlurReveal from './ScrollBlurReveal';
import WorkGrid from './WorkGrid';
import FeedbackModal from './FeedbackModal';

function SparkleMark({ posClass }) {
  return (
    <svg
      className={`tcard-sparkle ${posClass}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 2 C21.5 14 26 18.5 38 20 C26 21.5 21.5 26 20 38 C18.5 26 14 21.5 2 20 C14 18.5 18.5 14 20 2 Z"
        fill="#ffffff"
        stroke="#141518"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WorkPage() {
  const [focusedCard, setFocusedCard] = useState(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [visitorFeedback, setVisitorFeedback] = useState(loadSavedFeedback);
  const featuredWork = WORK_ITEMS.slice(0, 3);

  useEffect(() => {
    const sync = (e) => {
      setVisitorFeedback(Array.isArray(e.detail) ? e.detail : loadSavedFeedback());
    };
    window.addEventListener(FEEDBACK_SYNC_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(FEEDBACK_SYNC_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleAddFeedback = (entry) => {
    const updated = [entry, ...visitorFeedback].slice(0, 12);
    setVisitorFeedback(updated);
    saveFeedbackList(updated);
  };

  const handleRemoveFeedback = (id) => {
    const updated = visitorFeedback.filter((item) => item.id !== id);
    setVisitorFeedback(updated);
    saveFeedbackList(updated);
  };

  return (
    <section className="page show">
      <motion.h1
        className="ptitle"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <img className="ic" src={ASSETS.icons.tools} alt="" aria-hidden="true" />
        Work
        <img className="ic" src={ASSETS.icons.tree} alt="" aria-hidden="true" />
      </motion.h1>

      <WorkGrid items={featuredWork} />

      <section className="testimonials-section" aria-label="Client Testimonials">
        <ScrollBlurReveal className="t-header">
          <p className="t-eyebrow">Client Testimonial</p>
          <h2 className="t-heading">What They Say?</h2>
        </ScrollBlurReveal>

        <div className="t-dots t-dots-tl" aria-hidden="true" />
        <div className="t-dots t-dots-tr" aria-hidden="true" />
        <div className="t-dots t-dots-bl" aria-hidden="true" />
        <div className="t-dots t-dots-br" aria-hidden="true" />

        <div className="t-cluster">
          {TESTIMONIAL_CARDS.map((card, idx) => {
            const isFront = focusedCard === card.id;
            return (
              <motion.div
                key={card.id}
                className={`tcard-wrap tcard-${card.slot} ${isFront ? 'is-front' : ''}`}
                initial={{ opacity: 0, y: 36, rotate: card.tilt * 1.4, scale: 0.94 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: isFront ? 0 : card.tilt,
                  scale: isFront ? 1.03 : 1,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 135,
                  damping: 15,
                  delay: idx * 0.12,
                }}
                whileHover={{
                  y: -12,
                  rotate: 0,
                  scale: 1.04,
                  zIndex: 12,
                  transition: { type: 'spring', stiffness: 280, damping: 18 },
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFocusedCard((prev) => (prev === card.id ? null : card.id))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFocusedCard((prev) => (prev === card.id ? null : card.id));
                  }
                }}
                aria-label={`Testimonial from ${card.name}, ${card.role}`}
              >
                <article className="tcard" style={{ background: card.bg }}>
                  <SparkleMark posClass={`pos-${card.sparklePos}`} />

                  <div className="tcard-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star key={sIdx} size={16} fill="#141518" stroke="#141518" />
                    ))}
                  </div>

                  <p className="tcard-quote">{card.quote}</p>

                  <div className="tcard-divider" />

                  <div className="tcard-author">
                    <span
                      className="tcard-avatar"
                      style={{ background: card.avatarBg, color: card.avatarInk }}
                      aria-hidden="true"
                    >
                      {card.initials}
                    </span>
                    <div>
                      <div className="tcard-name">{card.name}</div>
                      <div className="tcard-role">{card.role}</div>
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        {/* Add Feedback option + visitor notes right after testimonials */}
        <div className="fb-after-band">
          <AnimatePresence>
            {visitorFeedback.length > 0 && (
              <motion.div
                className="fb-visitor-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <AnimatePresence>
                  {visitorFeedback.map((item) => (
                    <motion.article
                      key={item.id}
                      layout
                      className="fb-visitor-card"
                      initial={{ opacity: 0, scale: 0.92, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -8 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    >
                      <button
                        type="button"
                        className="fb-visitor-remove"
                        onClick={() => handleRemoveFeedback(item.id)}
                        aria-label={`Remove feedback from ${item.name}`}
                      >
                        <X size={13} />
                      </button>

                      <div
                        className="fb-visitor-stars"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < item.rating ? '#f59e0b' : 'none'}
                            stroke={i < item.rating ? '#d97706' : 'currentColor'}
                            strokeWidth={1.8}
                          />
                        ))}
                      </div>

                      <p className="fb-visitor-msg">“{item.message}”</p>

                      <div className="fb-visitor-meta">
                        <span className="fb-visitor-name">{item.name}</span>
                        {item.createdAt && (
                          <span className="fb-visitor-date">{item.createdAt}</span>
                        )}
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="button"
            className="fb-open-btn"
            onClick={() => setFeedbackOpen(true)}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          >
            <span className="fb-open-star" aria-hidden="true">
              <Star size={16} fill="#f59e0b" stroke="#d97706" strokeWidth={1.8} />
            </span>
            <span>Add Feedback</span>
            <MessageSquarePlus size={16} strokeWidth={1.9} className="fb-open-icon" aria-hidden="true" />
          </motion.button>
        </div>
      </section>

      <FeedbackModal
        open={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
        onSubmit={handleAddFeedback}
      />
    </section>
  );
}


