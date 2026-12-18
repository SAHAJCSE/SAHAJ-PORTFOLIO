import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import PixelWaveReveal from './PixelWaveReveal';
import IphoneFrame from './ui/IphoneFrame';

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
  const briefText = item.brief || item.summary;
  const compactTech = Array.isArray(item.tech) ? item.tech.slice(0, 6).join(' · ') : '';

  const stepSlide = (dir) => {
    if (gallery.length <= 1) return;
    setActiveSlide((prev) => (prev + dir + gallery.length) % gallery.length);
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card modal-card-compact"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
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

        <div className="modal-stage modal-stage-compact">
          {item.type === 'video' ? (
            <video src={item.video} poster={item.poster} controls autoPlay loop muted playsInline />
          ) : (
            <>
              {(currentImg?.type === 'iphone' || (!currentImg && item.previewStyle === 'iphone')) ? (
                <div className="modal-iphone-stage">
                  <IphoneFrame
                    src={currentImg ? currentImg.src : item.image}
                    alt={currentImg?.caption || item.title}
                    className="modal-iphone-device"
                  />
                </div>
              ) : (
                <img
                  src={currentImg ? currentImg.src : item.image}
                  alt={currentImg?.caption || item.title}
                  className={currentImg?.fit === 'contain' ? 'modal-img-contain' : undefined}
                  referrerPolicy="no-referrer"
                />
              )}
              {gallery.length > 1 && (
                <div className="modal-stage-nav">
                  <button
                    type="button"
                    className="modal-slide-btn"
                    onClick={() => stepSlide(-1)}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="modal-slide-count">
                    {activeSlide + 1} / {gallery.length}
                  </span>
                  <button
                    type="button"
                    className="modal-slide-btn"
                    onClick={() => stepSlide(1)}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {briefText && <p className="modal-brief">{briefText}</p>}

        {compactTech && <p className="modal-tech-line">{compactTech}</p>}

        {(item.liveUrl || item.githubUrl) && (
          <div className="modal-links">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="live-demo-orbit-btn"
              >
                <svg
                  className="live-demo-orbit-svg"
                  viewBox="0 0 180 48"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2"
                    width="176"
                    height="44"
                    rx="22"
                    ry="22"
                    fill="none"
                    className="live-demo-orbit-track"
                    vectorEffect="non-scaling-stroke"
                  />
                  <rect
                    x="2"
                    y="2"
                    width="176"
                    height="44"
                    rx="22"
                    ry="22"
                    fill="none"
                    pathLength="100"
                    className="live-demo-orbit-dot"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <span className="live-demo-orbit-label">Live Demo</span>
                <ArrowUpRight size={15} className="live-demo-orbit-icon" aria-hidden="true" />
              </a>
            )}
            {item.githubUrl && (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-link-btn"
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function WorkGrid({ items = [] }) {
  const [selectedWork, setSelectedWork] = useState(null);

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
      <div className="grid">
        {items.map((item) => (
          <article
            key={item.id}
            className="wk"
            role="button"
            tabIndex={0}
            onClick={() => setSelectedWork(item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedWork(item);
              }
            }}
            aria-label={`${item.title} — open details`}
          >
            <div className="thumb">
              {item.previewStyle === 'iphone' ? (
                <div className="wk-iphone-stage">
                  <IphoneFrame
                    src={item.image}
                    alt={item.title}
                    className="wk-iphone-device"
                  />
                </div>
              ) : (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              )}
              <PixelWaveReveal duration={2400} pixelSize={7} />
              {(item.liveUrl || item.githubUrl) && (
                <a
                  href={item.liveUrl || item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wk-corner-btn"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  aria-label={`Open ${item.title} live website`}
                >
                  <svg
                    className="wk-corner-ring"
                    viewBox="0 0 44 44"
                    aria-hidden="true"
                  >
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      className="wk-corner-ring-track"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      pathLength="100"
                      className="wk-corner-ring-spin"
                    />
                  </svg>
                  <ArrowUpRight size={18} strokeWidth={2.1} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="cap">
              <span className="cap-title">{item.title}</span>
              {item.meta && <b className="cap-tags">{item.meta}</b>}
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {selectedWork && (
          <WorkModal item={selectedWork} onClose={() => setSelectedWork(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
