import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Layers, X } from 'lucide-react';
import DoodleWrapper from './DoodleWrapper';
import ScrollBlurReveal from './ScrollBlurReveal';

export function WorkModal({ item, onClose }) {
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

export default function WorkGrid({ items = [], scrollRevealAll = false }) {
  const [selectedWork, setSelectedWork] = useState(null);
  const isThreeLayout = items.length === 3;

  if (!items.length) {
    return (
      <div className="work-empty-state" role="status">
        <p className="work-empty-eyebrow">In the workshop</p>
        <h3 className="work-empty-title">Real projects coming soon</h3>
        <p className="work-empty-copy">
          Clearing out placeholders — only shipping original work I’m genuinely proud of.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className={`grid ${isThreeLayout ? 'grid-three' : ''}`}>
        {items.map((item, idx) => {
          const isFeatured = isThreeLayout && idx === 0;
          const card = (
            <DoodleWrapper
              as="article"
              className={`wk ${isFeatured ? 'wk-featured' : ''}`}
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

          const cellClass = isFeatured ? 'wk-cell wk-cell-featured' : 'wk-cell';

          if (!scrollRevealAll && idx === 0) {
            return (
              <motion.div
                key={item.id}
                className={cellClass}
                initial={{ opacity: 0, y: 36, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              >
                {card}
              </motion.div>
            );
          }

          return (
            <ScrollBlurReveal
              key={item.id}
              className={cellClass}
              distance={isFeatured ? 80 : idx % 2 === 1 ? 68 : 96}
              endOffset={idx % 2 === 1 ? 0.62 : 0.56}
            >
              {card}
            </ScrollBlurReveal>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedWork && (
          <WorkModal item={selectedWork} onClose={() => setSelectedWork(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
