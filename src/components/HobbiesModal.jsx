import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft } from 'lucide-react';
import DrawingStudioModal from './hobbies/DrawingStudioModal';
import GamingGalleryModal from './hobbies/GamingGalleryModal';
import MusicPlayerModal from './hobbies/MusicPlayerModal';
import SportsGalleryModal from './hobbies/SportsGalleryModal';

const HOBBIES = [
  {
    id: 'drawing',
    title: 'Mandala Art',
    note: 'Color intricate mandalas with radial symmetry.',
    folderImage: '/assets/hobbies/drawing-folder.png',
    bg: '#ff6898',
    backBg: '#e2497d',
    bevel: '#da3f73',
  },
  {
    id: 'gaming',
    title: 'Gaming',
    note: 'Strategy, action & worlds.',
    folderImage: '/assets/hobbies/games-folder.png',
    bg: '#48d195',
    backBg: '#31b379',
    bevel: '#279e69',
  },
  {
    id: 'music',
    title: 'Listening Music',
    note: 'Vibes for every mood.',
    folderImage: '/assets/hobbies/music-folder.png',
    bg: '#ffc745',
    backBg: '#e0a21c',
    bevel: '#cf9212',
  },
  {
    id: 'sports',
    title: 'Sports',
    note: 'Energy, competition & teamwork.',
    folderImage: '/assets/hobbies/sports-folder.png',
    bg: '#ff9347',
    backBg: '#df7428',
    bevel: '#cc641c',
  },
];

export default function HobbiesModal({ open, onClose }) {
  const [selectedHobby, setSelectedHobby] = useState(null);

  useEffect(() => {
    if (!open) {
      setSelectedHobby(null);
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (selectedHobby) setSelectedHobby(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, selectedHobby, onClose]);

  const activeMeta = HOBBIES.find((h) => h.id === selectedHobby) || null;

  const modalTree = (
    <AnimatePresence>
      {open && (
        <motion.div
          className="hobbies-backdrop hobbies-fullscreen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
        >
          <motion.div
            className={`hobbies-modal hobbies-modal-fullscreen ${selectedHobby ? 'is-detail' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={activeMeta ? `${activeMeta.title} — Hobbies` : "Sahaj's Hobbies"}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hobbies-fullscreen-inner">
              <div className="hobbies-head">
                <div className="hobbies-head-left">
                  {activeMeta && (
                    <button
                      type="button"
                      className="hobbies-back-btn"
                      onClick={() => setSelectedHobby(null)}
                      aria-label="Back to My Hobbies"
                    >
                      <ArrowLeft size={16} />
                      <span>All Hobbies</span>
                    </button>
                  )}

                  <div className="hobbies-title-wrap">
                    <h3 className="hobbies-title">{activeMeta ? activeMeta.title : 'My Hobbies'}</h3>
                    <svg
                      className="hobbies-underline"
                      viewBox="0 0 210 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.path
                        key={activeMeta ? activeMeta.id : 'main'}
                        d="M4 11 Q95 3 204 7"
                        stroke="#ff6898"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.55, delay: 0.1 }}
                      />
                    </svg>
                    {activeMeta && <p className="hobbies-detail-sub">{activeMeta.note}</p>}
                  </div>
                </div>

                <div className="hobbies-head-right">
                  {!activeMeta && (
                    <svg
                      className="hobbies-rays"
                      viewBox="0 0 44 40"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M10 18 L14 6" stroke="#ffc745" strokeWidth="4" strokeLinecap="round" />
                      <path d="M22 24 L32 14" stroke="#ffc745" strokeWidth="4" strokeLinecap="round" />
                      <path d="M26 33 L39 30" stroke="#ffc745" strokeWidth="4" strokeLinecap="round" />
                    </svg>
                  )}
                  <button
                    type="button"
                    className="hobbies-close"
                    onClick={onClose}
                    aria-label="Close hobbies"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!selectedHobby ? (
                  <motion.div
                    key="overview"
                    className="hobbies-overview-stack"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="hobbies-folder-grid">
                      {HOBBIES.map((h, idx) => (
                        <motion.button
                          key={h.id}
                          type="button"
                          className={`hobby-folder-card ${h.folderImage ? 'is-image-folder' : ''}`}
                          aria-label={`${h.title} — ${h.note}`}
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            type: 'spring',
                            stiffness: 240,
                            damping: 19,
                            delay: 0.04 + idx * 0.05,
                          }}
                          whileHover={{
                            y: -6,
                            scale: 1.025,
                            transition: { type: 'spring', stiffness: 340, damping: 18 },
                          }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setSelectedHobby(h.id)}
                        >
                          <img
                            src={h.folderImage}
                            alt={h.title}
                            className="uploaded-folder-img"
                            draggable={false}
                          />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedHobby}
                    className="hobbies-detail-stage"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24 }}
                  >
                    {selectedHobby === 'drawing' && <DrawingStudioModal />}
                    {selectedHobby === 'gaming' && <GamingGalleryModal />}
                    {selectedHobby === 'music' && <MusicPlayerModal />}
                    {selectedHobby === 'sports' && <SportsGalleryModal />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalTree;
  return createPortal(modalTree, document.body);
}
