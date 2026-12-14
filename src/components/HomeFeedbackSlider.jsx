import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MessageSquarePlus, Star } from 'lucide-react';
import { TESTIMONIAL_CARDS } from '../data/portfolioData';
import {
  FEEDBACK_SYNC_EVENT,
  loadSavedFeedback,
  saveFeedbackList,
  visitorEntryToCard,
} from '../utils/feedbackStorage';
import ScrollBlurReveal from './ScrollBlurReveal';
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

const SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
    scale: 0.95,
    rotate: direction >= 0 ? 2.5 : -2.5,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
  exit: (direction) => ({
    x: direction >= 0 ? -72 : 72,
    opacity: 0,
    scale: 0.95,
    rotate: direction >= 0 ? -2.5 : 2.5,
  }),
};

export default function HomeFeedbackSlider() {
  const [visitorFeedback, setVisitorFeedback] = useState(loadSavedFeedback);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const syncFromEvent = (e) => {
      if (Array.isArray(e.detail)) {
        setVisitorFeedback(e.detail);
      } else {
        setVisitorFeedback(loadSavedFeedback());
      }
    };
    window.addEventListener(FEEDBACK_SYNC_EVENT, syncFromEvent);
    window.addEventListener('storage', syncFromEvent);
    return () => {
      window.removeEventListener(FEEDBACK_SYNC_EVENT, syncFromEvent);
      window.removeEventListener('storage', syncFromEvent);
    };
  }, []);

  const slides = useMemo(() => {
    const visitorCards = visitorFeedback.map((entry, idx) => visitorEntryToCard(entry, idx));
    const baseCards = TESTIMONIAL_CARDS.map((card) => ({
      ...card,
      rating: 5,
      isVisitor: false,
    }));
    return [...visitorCards, ...baseCards];
  }, [visitorFeedback]);

  const total = slides.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const currentCard = slides[safeIndex];

  const handleNext = () => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleGoTo = (idx) => {
    if (idx === safeIndex) return;
    setDirection(idx > safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handleLiveAddFeedback = (entry) => {
    const updated = [entry, ...visitorFeedback].slice(0, 12);
    setVisitorFeedback(updated);
    saveFeedbackList(updated);
    setDirection(-1);
    setActiveIndex(0);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <section className="home-feedback-section" aria-label="What Users Say">
      <ScrollBlurReveal className="t-header home-fb-header" distance={56} endOffset={0.66}>
        <p className="t-eyebrow">Community Notes</p>
        <h2 className="t-heading">What Users Say</h2>
      </ScrollBlurReveal>

      <div className="home-fb-slider-shell">
        <div className="home-fb-stage" role="region" aria-roledescription="carousel" aria-label="User feedback slider">
          <AnimatePresence mode="wait" custom={direction}>
            {currentCard && (
              <motion.div
                key={currentCard.id}
                className="home-fb-slide-wrap"
                custom={direction}
                variants={SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
              >
                <article className="tcard home-fb-tcard" style={{ background: currentCard.bg }}>
                  <SparkleMark posClass={`pos-${currentCard.sparklePos || 'top-right'}`} />

                  <div
                    className="tcard-stars"
                    aria-label={`${currentCard.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        size={16}
                        fill={sIdx < currentCard.rating ? '#141518' : 'none'}
                        stroke="#141518"
                        strokeWidth={1.8}
                      />
                    ))}
                  </div>

                  <p className="tcard-quote">{currentCard.quote}</p>

                  <div className="tcard-divider" />

                  <div className="tcard-author">
                    <span
                      className="tcard-avatar"
                      style={{
                        background: currentCard.avatarBg,
                        color: currentCard.avatarInk,
                      }}
                      aria-hidden="true"
                    >
                      {currentCard.initials}
                    </span>
                    <div>
                      <div className="tcard-name">{currentCard.name}</div>
                      <div className="tcard-role">{currentCard.role}</div>
                    </div>
                  </div>
                </article>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Slider controls: Prev, progress dots, Next */}
        <div className="home-fb-controls">
          <motion.button
            type="button"
            className="home-fb-nav-btn"
            onClick={handlePrev}
            aria-label="Previous note"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Prev</span>
          </motion.button>

          <div className="home-fb-dots" role="tablist" aria-label="Select feedback card">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Show note ${idx + 1} of ${total}`}
                className={`home-fb-dot ${idx === safeIndex ? 'is-active' : ''}`}
                onClick={() => handleGoTo(idx)}
              />
            ))}
          </div>

          <motion.button
            type="button"
            className="home-fb-nav-btn home-fb-next-btn"
            onClick={handleNext}
            aria-label="Next note"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
          >
            <span>Next</span>
            <ArrowRight size={16} aria-hidden="true" />
          </motion.button>
        </div>

        {/* Live Add Your Thoughts CTA */}
        <div className="home-fb-cta-wrap">
          <motion.button
            type="button"
            className="fb-open-btn"
            onClick={() => setModalOpen(true)}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          >
            <span className="fb-open-star" aria-hidden="true">
              <Star size={16} fill="#f59e0b" stroke="#d97706" strokeWidth={1.8} />
            </span>
            <span>Add your thoughts</span>
            <MessageSquarePlus
              size={16}
              strokeWidth={1.9}
              className="fb-open-icon"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </div>

      <FeedbackModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleLiveAddFeedback}
      />
    </section>
  );
}
