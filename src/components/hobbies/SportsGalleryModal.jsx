import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SPORTS_LIST } from './hobbiesData';

function SportArtwork({ id }) {
  if (id === 'badminton') {
    return (
      <svg viewBox="0 0 64 64" className="sport-svg" aria-hidden="true">
        <ellipse cx="26" cy="22" rx="12" ry="15" transform="rotate(-35 26 22)" fill="#fff" stroke="#1f2328" strokeWidth="2.4" />
        <path d="M19 14 L32 29 M23 11 L35 25 M16 20 L31 19" stroke="#1f2328" strokeWidth="1.2" />
        <path d="M34 33 L49 52" stroke="#1f2328" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M44 12 L54 12 L50 24 H46 Z" fill="#fff" stroke="#1f2328" strokeWidth="1.8" />
        <circle cx="48" cy="26" r="3" fill="#ff2d6a" stroke="#1f2328" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === 'cricket') {
    return (
      <svg viewBox="0 0 64 64" className="sport-svg" aria-hidden="true">
        <path d="M18 44 L38 14 L46 20 L26 50 Z" fill="#f59e0b" stroke="#1f2328" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M42 17 L48 9" stroke="#1f2328" strokeWidth="3" strokeLinecap="round" />
        <circle cx="46" cy="44" r="7.5" fill="#dc2626" stroke="#1f2328" strokeWidth="2.2" />
        <path d="M41 40 Q46 44 51 48" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
    );
  }
  if (id === 'volleyball') {
    return (
      <svg viewBox="0 0 64 64" className="sport-svg" aria-hidden="true">
        <circle cx="32" cy="32" r="20" fill="#ffffff" stroke="#1f2328" strokeWidth="2.4" />
        <path d="M16 20 Q32 28 48 20 M16 44 Q32 34 48 44 M32 12 V52" fill="none" stroke="#0284c7" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="sport-svg" aria-hidden="true">
      <circle cx="32" cy="32" r="20" fill="#ffffff" stroke="#1f2328" strokeWidth="2.4" />
      <polygon points="32,22 40,28 37,37 27,37 24,28" fill="#1f2328" />
      <path d="M32 22 V12 M40 28 L50 25 M37 37 L44 47 M27 37 L20 47 M24 28 L14 25" stroke="#1f2328" strokeWidth="2" />
    </svg>
  );
}

export default function SportsGalleryModal() {
  return (
    <div className="hobby-detail-body">
      <div className="sports-grid">
        {SPORTS_LIST.map((sport, idx) => (
          <motion.article
            key={sport.id}
            className={`sport-card ${sport.favourite ? 'favourite' : ''}`}
            style={{ backgroundColor: sport.bg }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
          >
            <div className="sport-card-head">
              <div className="sport-icon-wrap">
                <SportArtwork id={sport.id} />
              </div>
              {sport.favourite && (
                <span className="sport-fav-badge">
                  <Star size={12} fill="#1f2328" /> My Favourite Sport
                </span>
              )}
            </div>

            <h4 className="sport-name">{sport.name}</h4>
            <p className="sport-short">{sport.shortDesc}</p>

            <div className="sport-why">
              <span style={{ color: sport.accent }}>Why I enjoy it</span>
              <p>{sport.whyEnjoy}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
