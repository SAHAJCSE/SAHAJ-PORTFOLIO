import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { SPORTS_LIST } from './hobbiesData';

function SportArtwork({ id }) {
  if (id === 'badminton') {
    return (
      <svg viewBox="0 0 64 64" className="scatter-sport-svg" aria-hidden="true">
        <ellipse cx="26" cy="22" rx="11" ry="14" transform="rotate(-35 26 22)" fill="#fff" stroke="#1f2328" strokeWidth="2.2" />
        <path d="M19 14 L32 29 M23 11 L35 25 M16 20 L31 19" stroke="#64748b" strokeWidth="1.2" />
        <path d="M34 33 L48 50" stroke="#1f2328" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M44 13 L53 13 L49.5 23 H46 Z" fill="#fff" stroke="#1f2328" strokeWidth="1.7" />
        <circle cx="48" cy="25" r="2.8" fill="#ff5277" />
      </svg>
    );
  }
  if (id === 'cricket') {
    return (
      <svg viewBox="0 0 64 64" className="scatter-sport-svg" aria-hidden="true">
        <path d="M19 44 L38 15 L45 20 L26 49 Z" fill="#f59e0b" stroke="#1f2328" strokeWidth="2" strokeLinejoin="round" />
        <path d="M41.5 17.5 L47 10" stroke="#1f2328" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="46" cy="43" r="7" fill="#e11d48" stroke="#1f2328" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="scatter-sport-svg" aria-hidden="true">
      <circle cx="32" cy="32" r="19" fill="#ffffff" stroke="#1f2328" strokeWidth="2.2" />
      <polygon points="32,22 39,28 36,36 28,36 25,28" fill="#1f2328" />
      <path d="M32 22 V13 M39 28 L49 25 M36 36 L43 46 M28 36 L21 46 M25 28 L15 25" stroke="#1f2328" strokeWidth="1.8" />
    </svg>
  );
}

export default function SportsGalleryModal() {
  const canvasRef = useRef(null);

  return (
    <div className="hobby-detail-body">
      <div className="scatter-canvas sports-canvas" ref={canvasRef}>
        <span className="scatter-hint" aria-hidden="true">
          Drag around
        </span>

        {SPORTS_LIST.map((sport, idx) => (
          <motion.div
            key={sport.id}
            className="scatter-token scatter-sport"
            style={{
              left: sport.pos.left,
              top: sport.pos.top,
              rotate: sport.pos.rotate,
            }}
            drag
            dragConstraints={canvasRef}
            dragElastic={0.14}
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: idx * 0.06 }}
            whileHover={{ scale: 1.09, rotate: 0, y: -5, zIndex: 12 }}
            whileDrag={{ scale: 1.14, rotate: 0, zIndex: 24, cursor: 'grabbing' }}
          >
            <span className="scatter-logo-circle scatter-logo-lg" style={{ backgroundColor: sport.tint }}>
              <SportArtwork id={sport.id} />
            </span>
            <span className="scatter-name">
              {sport.name}
              {sport.favourite && <span className="scatter-fav-pill">★ Fav</span>}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
