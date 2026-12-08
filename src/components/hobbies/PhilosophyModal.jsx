import React from 'react';
import { motion } from 'framer-motion';
import { FAVORITE_PHILOSOPHERS } from './hobbiesData';

export default function PhilosophyModal() {
  return (
    <div className="hobby-detail-body philo-minimal-wrap">
      <ul className="philo-marker-list" aria-label="Favorite philosophers">
        {FAVORITE_PHILOSOPHERS.map((item, idx) => (
          <motion.li
            key={item.id}
            className="philo-marker-item"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.08 }}
          >
            <span
              className="philo-highlighter"
              style={{
                '--hl-color': item.highlight,
                '--hl-tilt': item.tilt,
              }}
            >
              {item.name}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
