import React from 'react';
import { motion } from 'framer-motion';
import { Crosshair, Flame, Blocks, Shield, Zap, Target, Car } from 'lucide-react';
import { GAMES } from './hobbiesData';

function GameLogo({ id, accent }) {
  const props = { size: 28, strokeWidth: 2, style: { color: accent } };
  if (id === 'bgmi') return <Crosshair {...props} />;
  if (id === 'freefire') return <Flame {...props} />;
  if (id === 'roblox') return <Blocks {...props} />;
  if (id === 'coc') return <Shield {...props} />;
  if (id === 'brawlstars') return <Zap {...props} />;
  if (id === 'cod') return <Target {...props} />;
  return <Car {...props} />;
}

export default function GamingGalleryModal() {
  return (
    <div className="hobby-detail-body">
      <div className="scatter-canvas gaming-canvas">
        {GAMES.map((game, idx) => (
          <motion.a
            key={game.id}
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            className="scatter-token"
            style={{
              left: game.pos.left,
              top: game.pos.top,
              rotate: game.pos.rotate,
            }}
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: idx * 0.045 }}
            whileHover={{ scale: 1.08, rotate: 0, y: -4 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="scatter-logo-circle" style={{ backgroundColor: game.tint }}>
              <GameLogo id={game.id} accent={game.accent} />
            </span>
            <span className="scatter-name">{game.name}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
