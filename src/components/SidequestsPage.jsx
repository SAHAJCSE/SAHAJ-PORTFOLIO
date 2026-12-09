import React from 'react';
import { motion } from 'framer-motion';
import { SIDEQUEST_TILES } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import ScrollBlurReveal from './ScrollBlurReveal';

export default function SidequestsPage() {
  return (
    <section className="page show">
      <motion.h1
        className="sq-title"
        initial={{ opacity: 0, y: 18, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.55 }}
      >
        SIDEQUESTS
      </motion.h1>

      <div className="masonry">
        {SIDEQUEST_TILES.map((tile, idx) => {
          const content = (
            <DoodleWrapper
              as="div"
              className="tile"
              doodle={tile.doodle}
              style={{
                background: tile.bg,
                minHeight: tile.minHeight,
                color: tile.color || '#fff',
              }}
            >
              <div>
                {tile.title}
                <small>{tile.sub}</small>
              </div>
            </DoodleWrapper>
          );

          if (idx < 3) {
            return (
              <motion.div
                key={tile.title}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 * (idx + 1) }}
              >
                {content}
              </motion.div>
            );
          }

          return <ScrollBlurReveal key={tile.title}>{content}</ScrollBlurReveal>;
        })}
      </div>
    </section>
  );
}

