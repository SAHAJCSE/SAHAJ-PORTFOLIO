import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Layers, X, Star } from 'lucide-react';
import { ASSETS, WORK_ITEMS, TESTIMONIAL_CARDS } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import ScrollBlurReveal from './ScrollBlurReveal';

function WorkModal({ item, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const gallery = item.gallery || [];
  const currentImg = gallery[activeSlide];

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card"
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
      >
        <div className="modal-head">
          <div>
            <h3>{item.title}</h3>
            <div className="modal-meta">{item.meta}</div>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-stage">
          {item.type === 'video' ? (
            <video src={item.video} poster={item.poster} controls autoPlay loop muted playsInline />
          ) : (
            <>
              <img src={currentImg ? currentImg.src : item.image} alt={item.title} />
              {currentImg?.caption && (
                <div className="modal-caption">
                  {activeSlide + 1} / {gallery.length} — {currentImg.caption}
                </div>
              )}
            </>
          )}
        </div>

        {gallery.length > 0 && (
          <div className="gallery-strip">
            {gallery.map((g, idx) => (
              <button
                key={g.src}
                type="button"
                className={`gallery-thumb ${idx === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={g.caption}
              >
                <img src={g.src} alt={g.caption} />
              </button>
            ))}
          </div>
        )}

        <p className="modal-summary">{item.summary}</p>
        <ul className="modal-list">
          {item.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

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
  const [selectedWork, setSelectedWork] = useState(null);
  const [focusedCard, setFocusedCard] = useState(null);

  return (
    <section className="page show">
      <motion.h2
        className="ptitle"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <img className="ic" src={ASSETS.icons.tools} alt="" aria-hidden="true" />
        Work
        <img className="ic" src={ASSETS.icons.tree} alt="" aria-hidden="true" />
      </motion.h2>

      <div className="grid">
        {WORK_ITEMS.map((item, idx) => {
          const card = (
            <DoodleWrapper
              as="article"
              className="wk"
              doodle="underline"
              role="button"
              tabIndex={0}
              onClick={() => setSelectedWork(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedWork(item);
                }
              }}
            >
              {item.badge && <span className="badge">{item.badge}</span>}
              <div className="thumb">
                {item.type === 'video' ? (
                  <>
                    <video
                      src={item.video}
                      poster={item.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                    <span className="media-pill">
                      <Play size={11} fill="currentColor" /> Video
                    </span>
                  </>
                ) : (
                  <>
                    <img src={item.image} alt={item.title} />
                    <span className="media-pill">
                      <Layers size={11} /> {item.gallery.length} Screens
                    </span>
                  </>
                )}
              </div>
              <div className="cap">
                <span>{item.title}</span>
                <b>{item.meta}</b>
              </div>
            </DoodleWrapper>
          );

          if (idx < 2) {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 * (idx + 1) }}
              >
                {card}
              </motion.div>
            );
          }

          return <ScrollBlurReveal key={item.id}>{card}</ScrollBlurReveal>;
        })}
      </div>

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
      </section>

      <AnimatePresence>
        {selectedWork && (
          <WorkModal item={selectedWork} onClose={() => setSelectedWork(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

