import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft } from 'lucide-react';
import DrawingStudioModal from './hobbies/DrawingStudioModal';
import GamingGalleryModal from './hobbies/GamingGalleryModal';
import MusicPlayerModal from './hobbies/MusicPlayerModal';
import PhilosophyModal from './hobbies/PhilosophyModal';
import PsychologyModal from './hobbies/PsychologyModal';
import SportsGalleryModal from './hobbies/SportsGalleryModal';

const HOBBIES = [
  {
    id: 'drawing',
    title: 'Drawing',
    note: 'Sketching ideas & Mandala color art.',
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
    id: 'philosophy',
    title: 'Philosophy',
    note: 'Big questions & deeper meaning.',
    bg: '#64aeff',
    backBg: '#468fe6',
    bevel: '#377fd4',
  },
  {
    id: 'psychology',
    title: 'Psychology',
    note: 'How minds & habits work.',
    bg: '#7375ff',
    backBg: '#5557e0',
    bevel: '#4547cc',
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

function FolderHobbyIcon({ id }) {
  if (id === 'drawing') {
    return (
      <svg viewBox="0 0 64 64" className="folder-hobby-svg" aria-hidden="true">
        {/* Paint Palette */}
        <path
          d="M30 14 C16 14 9 24 10 35 C11 45 20 51 31 50 C36 49.5 39 46 37 42 C35.5 39 38 37 42 37 C48 37 53 33 52 26 C50 18 41 14 30 14 Z"
          fill="#ffe09e"
          stroke="#1f2328"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="24" r="3.1" fill="#ff4d6d" stroke="#1f2328" strokeWidth="1.4" />
        <circle cx="34" cy="21" r="3.1" fill="#ffc845" stroke="#1f2328" strokeWidth="1.4" />
        <circle cx="18" cy="34" r="3.1" fill="#38bdf8" stroke="#1f2328" strokeWidth="1.4" />
        <circle cx="24" cy="43" r="3" fill="#4ade80" stroke="#1f2328" strokeWidth="1.4" />
        {/* Angled Paintbrush */}
        <path
          d="M34 44 L51 15 L55 18 L39 47 Z"
          fill="#d97706"
          stroke="#1f2328"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M50 16 L54 10 C56 12 57 15 55 18 Z"
          fill="#38bdf8"
          stroke="#1f2328"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'gaming') {
    return (
      <svg viewBox="0 0 64 64" className="folder-hobby-svg" aria-hidden="true">
        <path
          d="M19 22 H45 C52 22 56 28 54 38 C53 45 48 48 44 45 L39 39 H25 L20 45 C16 48 11 45 10 38 C8 28 12 22 19 22 Z"
          fill="#2d3748"
          stroke="#141821"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M18 28 V35 M14.5 31.5 H21.5" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="44" cy="28" r="2.1" fill="#ffc845" />
        <circle cx="48" cy="31.5" r="2.1" fill="#ff6898" />
        <circle cx="44" cy="35" r="2.1" fill="#48d195" />
        <circle cx="40" cy="31.5" r="2.1" fill="#64aeff" />
        <circle cx="27" cy="34" r="2.5" fill="#1a202c" stroke="#94a3b8" strokeWidth="1.2" />
        <circle cx="37" cy="34" r="2.5" fill="#1a202c" stroke="#94a3b8" strokeWidth="1.2" />
      </svg>
    );
  }
  if (id === 'music') {
    return (
      <svg viewBox="0 0 64 64" className="folder-hobby-svg" aria-hidden="true">
        <path
          d="M14 36 V29 C14 18 22 12 32 12 C42 12 50 18 50 29 V36"
          fill="none"
          stroke="#1f2328"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <rect
          x="10"
          y="31"
          width="10"
          height="19"
          rx="5"
          fill="#fbbf24"
          stroke="#1f2328"
          strokeWidth="2.5"
        />
        <rect
          x="44"
          y="31"
          width="10"
          height="19"
          rx="5"
          fill="#fbbf24"
          stroke="#1f2328"
          strokeWidth="2.5"
        />
        <rect x="17" y="34" width="4" height="13" rx="2" fill="#2d3748" />
        <rect x="43" y="34" width="4" height="13" rx="2" fill="#2d3748" />
      </svg>
    );
  }
  if (id === 'philosophy') {
    return (
      <svg viewBox="0 0 64 64" className="folder-hobby-svg" aria-hidden="true">
        {/* Classical Greek Column / Pillar */}
        <path
          d="M14 15 H50 C52 15 53 20 49 22 H15 C11 20 12 15 14 15 Z"
          fill="#eef6ff"
          stroke="#1f2328"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="19.5" r="2.6" fill="#dbeafe" stroke="#1f2328" strokeWidth="2" />
        <circle cx="47" cy="19.5" r="2.6" fill="#dbeafe" stroke="#1f2328" strokeWidth="2" />
        <rect
          x="20"
          y="22"
          width="24"
          height="24"
          fill="#eef6ff"
          stroke="#1f2328"
          strokeWidth="2.4"
        />
        <path
          d="M27 25 V43 M32 25 V43 M37 25 V43"
          stroke="#64748b"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="15"
          y="46"
          width="34"
          height="6"
          rx="2"
          fill="#dbeafe"
          stroke="#1f2328"
          strokeWidth="2.4"
        />
      </svg>
    );
  }
  if (id === 'psychology') {
    return (
      <svg viewBox="0 0 64 64" className="folder-hobby-svg" aria-hidden="true">
        {/* Pink Illustrated Brain */}
        <path
          d="M21 44 C13 44 10 37 12 30 C10 23 15 16 23 16 C26 13 31 13 33 16 C39 14 47 17 48 24 C53 26 54 34 49 40 C48 45 42 47 36 45 C32 48 25 47 21 44 Z"
          fill="#ff8db3"
          stroke="#1f2328"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M32 16 V44 M20 26 C24 24 26 28 23 31 M42 25 C38 24 37 29 41 31 M21 37 C25 36 27 39 25 42 M41 37 C38 35 36 39 39 42"
          fill="none"
          stroke="#1f2328"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="folder-hobby-svg" aria-hidden="true">
      {/* Angled White & Coral Shuttlecock */}
      <g transform="rotate(36 32 34)">
        <path
          d="M22 13 L42 13 L36 37 H28 Z"
          fill="#ffffff"
          stroke="#1f2328"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M27 13 L30 37 M37 13 L34 37 M32 13 V37" stroke="#64748b" strokeWidth="1.7" />
        <path
          d="M27 37 H37 V43 C37 46.5 34.8 49.5 32 49.5 C29.2 49.5 27 46.5 27 43 Z"
          fill="#ff7b54"
          stroke="#1f2328"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}

export default function HobbiesModal({ open, onClose }) {
  const [selectedHobby, setSelectedHobby] = useState(null);

  useEffect(() => {
    if (!open) {
      setSelectedHobby(null);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (selectedHobby) setSelectedHobby(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, selectedHobby, onClose]);

  const activeMeta = HOBBIES.find((h) => h.id === selectedHobby) || null;

  const modalTree = (
    <AnimatePresence>
      {open && (
        <motion.div
          className="hobbies-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={`hobbies-modal ${selectedHobby ? 'is-detail' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={activeMeta ? `${activeMeta.title} — Hobbies` : "Sahaj's Hobbies"}
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ type: 'spring', stiffness: 230, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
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
                  aria-label="Close hobbies popup"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {!selectedHobby ? (
                <motion.div
                  key="overview"
                  className="hobbies-folder-grid"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {HOBBIES.map((h, idx) => (
                    <motion.button
                      key={h.id}
                      type="button"
                      className={`hobby-folder-card ${h.folderImage ? 'is-image-folder' : ''}`}
                      aria-label={h.folderImage ? `${h.title} — ${h.note}` : undefined}
                      initial={{ opacity: 0, y: 20, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 19,
                        delay: 0.04 + idx * 0.05,
                      }}
                      whileHover={{
                        y: -5,
                        scale: 1.025,
                        transition: { type: 'spring', stiffness: 340, damping: 18 },
                      }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedHobby(h.id)}
                    >
                      {h.folderImage ? (
                        <img
                          src={h.folderImage}
                          alt={h.title}
                          className="uploaded-folder-img"
                          draggable={false}
                        />
                      ) : (
                        <>
                          {/* Folder sloped top-left tab backplate */}
                          <svg
                            className="hobby-folder-back"
                            viewBox="0 0 320 210"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M 18 8 L 116 8 Q 130 8 139 22 L 150 36 L 300 36 Q 318 36 318 54 L 318 192 Q 318 206 304 206 L 16 206 Q 2 206 2 192 L 2 24 Q 2 8 18 8 Z"
                              fill={h.backBg}
                            />
                          </svg>

                          {/* Inner folder front pocket with dashed stitch + bevel */}
                          <span
                            className="hobby-folder-front"
                            style={{
                              backgroundColor: h.bg,
                              boxShadow: `inset 0 -5px 0 ${h.bevel}, 0 12px 22px -8px rgba(20, 24, 34, 0.24)`,
                            }}
                          >
                            <span className="hobby-folder-stitch" aria-hidden="true" />
                            <span className="hobby-folder-icon">
                              <FolderHobbyIcon id={h.id} />
                            </span>
                            <span className="hobby-folder-title">{h.title}</span>
                            <span className="hobby-folder-note">{h.note}</span>
                          </span>
                        </>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={selectedHobby}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  {selectedHobby === 'drawing' && <DrawingStudioModal />}
                  {selectedHobby === 'gaming' && <GamingGalleryModal />}
                  {selectedHobby === 'music' && <MusicPlayerModal />}
                  {selectedHobby === 'philosophy' && <PhilosophyModal />}
                  {selectedHobby === 'psychology' && <PsychologyModal />}
                  {selectedHobby === 'sports' && <SportsGalleryModal />}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalTree;
  return createPortal(modalTree, document.body);
}
