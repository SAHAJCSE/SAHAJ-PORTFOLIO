import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { ASSETS, WORK_ITEMS, TESTIMONIAL_CARDS } from '../data/portfolioData';
import ScrollBlurReveal from './ScrollBlurReveal';
import WorkGrid from './WorkGrid';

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
  const featuredWork = WORK_ITEMS.slice(0, 3);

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
      </section>
    </section>
  );
}

