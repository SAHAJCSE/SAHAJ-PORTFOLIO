import React from 'react';
import { motion } from 'framer-motion';
import { SIDEQUEST_TILES } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import ScrollBlurReveal from './ScrollBlurReveal';

export default function SidequestsPage() {
  return (
    <section className="page show">
      <motion.h1
        className="sq-title sq-title-illustrated"
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="sr-only">Sidequests</span>
        <span className="sq-title-art">
          <img
            src="/assets/aistudio/title-1772-lLWxm3Dd_9d7a04b4.webp"
            alt="SIDEQUESTS hand-drawn title with pencil, crown, and pen"
            className="sq-title-img"
          />
        </span>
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
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay: 0.08 * (idx + 1) }}
              >
                {content}
              </motion.div>
            );
          }

          return (
            <ScrollBlurReveal
              key={tile.title}
              distance={68 + (idx % 3) * 16}
              endOffset={0.62}
            >
              {content}
            </ScrollBlurReveal>
          );
        })}
      </div>
    </section>
  );
}

