import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Gamepad2 } from 'lucide-react';
import { GAMES } from './hobbiesData';

export default function GamingGalleryModal() {
  const canvasRef = useRef(null);
  const draggingRef = useRef(false);
  const [failedIds, setFailedIds] = useState({});

  const handleLinkClick = (e) => {
    if (draggingRef.current) {
      e.preventDefault();
    }
  };

  return (
    <div className="hobby-detail-body">
      <div className="scatter-canvas gaming-canvas" ref={canvasRef}>
        <span className="scatter-hint" aria-hidden="true">
          Drag icons around · Click to open
        </span>

        {GAMES.map((game, idx) => {
          const failed = failedIds[game.id];
          return (
            <motion.a
              key={game.id}
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="scatter-token"
              draggable={false}
              style={{
                left: game.pos.left,
                top: game.pos.top,
                rotate: game.pos.rotate,
                '--token-accent': game.accent,
              }}
              drag
              dragConstraints={canvasRef}
              dragElastic={0.14}
              dragMomentum={false}
              onDragStart={() => {
                draggingRef.current = true;
              }}
              onDragEnd={() => {
                setTimeout(() => {
                  draggingRef.current = false;
                }, 120);
              }}
              onClick={handleLinkClick}
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: idx * 0.04 }}
              whileHover={{ scale: 1.11, rotate: 0, y: -6, zIndex: 12 }}
              whileDrag={{ scale: 1.15, rotate: 0, zIndex: 24, cursor: 'grabbing' }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="scatter-logo-circle" style={{ backgroundColor: game.tint }}>
                {!failed ? (
                  <img
                    src={game.logo}
                    alt={`${game.name} logo`}
                    className="scatter-game-img"
                    draggable={false}
                    onError={() => setFailedIds((p) => ({ ...p, [game.id]: true }))}
                  />
                ) : (
                  <Gamepad2 size={28} style={{ color: game.accent }} />
                )}
                <span className="scatter-open-badge" aria-hidden="true">
                  <ExternalLink size={11} />
                </span>
              </span>
              <span className="scatter-name">{game.name}</span>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}
