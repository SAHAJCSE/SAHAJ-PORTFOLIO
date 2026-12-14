import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Sparkles, X } from 'lucide-react';

const RATING_LABELS = {
  0: 'Tap a star to rate',
  1: 'Needs work',
  2: 'Fair enough',
  3: 'Really nice',
  4: 'Loved it',
  5: 'Exceptional!',
};

const STAR_NOTES = [523.25, 587.33, 659.25, 783.99, 1046.5];

const BURST_PARTICLES = Array.from({ length: 8 }, (_, idx) => {
  const angle = (idx / 8) * Math.PI * 2 - Math.PI / 2;
  const dist = idx % 2 === 0 ? 30 : 22;
  return {
    id: idx,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: idx % 2 === 0 ? 5.5 : 4,
    color: idx % 3 === 0 ? '#ffd84d' : idx % 3 === 1 ? '#ff9f43' : '#fff3b0',
  };
});

function playGlassChime(freq, duration = 0.24, volume = 0.045) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
    osc.onended = () => ctx.close().catch(() => {});
  } catch {
    // Ignore audio errors when autoplay is blocked
  }
}

function playSubmitChord() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    window.setTimeout(() => playGlassChime(freq, 0.34, 0.035), i * 55);
  });
}

function AnimatedStar({
  value,
  active,
  hovered,
  isSelectedLead,
  burstTick,
  onHover,
  onSelect,
  index,
}) {
  const gradientId = `lg-star-grad-${value}`;

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={isSelectedLead}
      aria-label={`${value} ${value === 1 ? 'star' : 'stars'} — ${RATING_LABELS[value]}`}
      className={`fb-star-btn ${active ? 'is-active' : ''} ${hovered ? 'is-hovered' : ''}`}
      onMouseEnter={() => onHover(value)}
      onFocus={() => onHover(value)}
      onClick={() => onSelect(value)}
      whileHover={{ scale: 1.22, y: -4, rotate: value % 2 === 0 ? 7 : -7 }}
      whileTap={{ scale: 0.84, rotate: 0 }}
      animate={
        active
          ? {
              scale: [1, 1.32, 0.94, 1.06, 1],
              rotate: [0, value % 2 === 0 ? 10 : -10, 0],
            }
          : { scale: 1, rotate: 0 }
      }
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 16,
        delay: active ? index * 0.035 : 0,
      }}
    >
      {/* Expanding ripple ring + sparkle particles on selection */}
      <AnimatePresence>
        {isSelectedLead && burstTick > 0 && (
          <React.Fragment key={`burst-${burstTick}`}>
            <motion.span
              className="fb-star-ring"
              initial={{ scale: 0.4, opacity: 0.85 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            />
            {BURST_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                className="fb-star-spark"
                style={{
                  width: p.size,
                  height: p.size,
                  background: p.color,
                }}
                initial={{ x: 0, y: 0, scale: 0.3, opacity: 1 }}
                animate={{ x: p.x, y: p.y, scale: [0.4, 1.15, 0], opacity: [1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
            ))}
          </React.Fragment>
        )}
      </AnimatePresence>

      <svg
        className="fb-star-svg"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="4" y1="2" x2="24" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffe47a" />
            <stop offset="52%" stopColor="#ffbc2e" />
            <stop offset="100%" stopColor="#f5930b" />
          </linearGradient>
        </defs>
        <motion.path
          d="M14 2.8L17.28 9.45L24.62 10.52L19.31 15.69L20.56 23L14 19.55L7.44 23L8.69 15.69L3.38 10.52L10.72 9.45L14 2.8Z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={active ? 1.4 : 1.7}
          animate={{
            fill: active ? `url(#${gradientId})` : 'rgba(255, 255, 255, 0)',
            stroke: active ? '#e58e07' : 'currentColor',
          }}
          transition={{ duration: 0.2 }}
        />
      </svg>
    </motion.button>
  );
}

export default function FeedbackModal({ open, onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [burstTick, setBurstTick] = useState(0);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const cardRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setHoverRating(0);
    setRating(0);
    setMessage('');
    try {
      const savedName = localStorage.getItem('portfolio-visitor-name') || '';
      setName(savedName);
    } catch {
      setName('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const activeRating = hoverRating || rating;
  const canSubmit = rating > 0 && message.trim().length > 0;

  const handleSelectStar = (val) => {
    setRating(val);
    setBurstTick((t) => t + 1);
    playGlassChime(STAR_NOTES[val - 1]);
    if (textareaRef.current && !message) {
      window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 160);
    }
  };

  const handleCardPointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    const cleanName = name.trim() || 'Guest';
    const entry = {
      id: `fb-${Date.now()}`,
      rating,
      message: message.trim(),
      name: cleanName,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };

    onSubmit(entry);
    playSubmitChord();
    setSubmitted(true);
  };

  const handleRatingKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      handleSelectStar(Math.min(5, (rating || 0) + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleSelectStar(Math.max(1, (rating || 2) - 1));
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fb-glass-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="fb-modal-title"
        >
          {/* Ambient drifting liquid-refraction orbs behind the frosted glass */}
          <div className="fb-liquid-orbs" aria-hidden="true">
            <span className="fb-orb fb-orb-1" />
            <span className="fb-orb fb-orb-2" />
            <span className="fb-orb fb-orb-3" />
          </div>

          <motion.div
            ref={cardRef}
            className="fb-glass-card"
            onClick={(e) => e.stopPropagation()}
            onPointerMove={handleCardPointerMove}
            initial={{ opacity: 0, scale: 0.9, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: 16, filter: 'blur(8px)' }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <span className="fb-glass-sheen" aria-hidden="true" />

            <button
              type="button"
              className="fb-glass-close"
              onClick={onClose}
              aria-label="Close feedback popup"
            >
              <X size={18} strokeWidth={2.1} />
            </button>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="fb-form"
                  className="fb-form"
                  onSubmit={handleFormSubmit}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="fb-head">
                    <h3 id="fb-modal-title" className="fb-title">
                      Leave a note
                    </h3>
                    <p className="fb-sub">How was exploring my work?</p>
                  </div>

                  {/* React Bits-style interactive spring star rating */}
                  <div className="fb-rating-block">
                    <div
                      className="fb-stars-row"
                      role="radiogroup"
                      aria-label="Star rating"
                      onMouseLeave={() => setHoverRating(0)}
                      onKeyDown={handleRatingKeyDown}
                    >
                      {[1, 2, 3, 4, 5].map((starVal, idx) => (
                        <AnimatedStar
                          key={starVal}
                          value={starVal}
                          index={idx}
                          active={starVal <= activeRating}
                          hovered={hoverRating > 0 && starVal <= hoverRating}
                          isSelectedLead={starVal === rating}
                          burstTick={burstTick}
                          onHover={setHoverRating}
                          onSelect={handleSelectStar}
                        />
                      ))}
                    </div>

                    <div className="fb-rating-caption-wrap" aria-live="polite">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={activeRating}
                          className={`fb-rating-caption ${activeRating > 0 ? 'has-rating' : ''}`}
                          initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
                          transition={{ duration: 0.18 }}
                        >
                          {RATING_LABELS[activeRating]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="fb-fields">
                    <textarea
                      ref={textareaRef}
                      className="fb-input fb-textarea"
                      rows={3}
                      maxLength={280}
                      placeholder="Write a simple message..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-label="Feedback message"
                    />
                    <input
                      type="text"
                      className="fb-input fb-name-input"
                      maxLength={40}
                      placeholder="Your name (optional)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-label="Your name"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="fb-submit-btn"
                    disabled={!canSubmit}
                    whileHover={canSubmit ? { scale: 1.015, y: -1 } : undefined}
                    whileTap={canSubmit ? { scale: 0.98 } : undefined}
                  >
                    <span>Send Feedback</span>
                    <Send size={15} strokeWidth={2.2} />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="fb-thanks"
                  className="fb-thanks"
                  initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                >
                  <div className="fb-thanks-icon" aria-hidden="true">
                    <svg viewBox="0 0 56 56" fill="none">
                      <motion.circle
                        cx="28"
                        cy="28"
                        r="24"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                      />
                      <motion.path
                        d="M18.5 28.5L25 35L38 21.5"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.36, delay: 0.22, ease: 'easeOut' }}
                      />
                    </svg>
                  </div>

                  <h3 className="fb-title">Thank you!</h3>
                  <p className="fb-thanks-msg">
                    Your {rating}-star note means a lot and is now pinned below.
                  </p>

                  <div className="fb-thanks-stars" aria-hidden="true">
                    {Array.from({ length: rating }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0, rotate: -25 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 14,
                          delay: 0.14 + i * 0.06,
                        }}
                      >
                        <Sparkles size={16} />
                      </motion.span>
                    ))}
                  </div>

                  <motion.button
                    type="button"
                    className="fb-submit-btn"
                    onClick={onClose}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Done
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
