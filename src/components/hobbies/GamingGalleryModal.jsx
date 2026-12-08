import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Crosshair, Flame, Blocks, Shield, Zap, Target, Car } from 'lucide-react';
import { GAMES } from './hobbiesData';

function GameLogoBadge({ id, accent }) {
  const iconProps = { size: 22, strokeWidth: 2.2, style: { color: accent } };
  if (id === 'bgmi') {
    return (
      <div className="game-emblem" style={{ borderColor: accent }}>
        <Crosshair {...iconProps} />
        <span style={{ color: accent }}>BGMI</span>
      </div>
    );
  }
  if (id === 'freefire') {
    return (
      <div className="game-emblem" style={{ borderColor: accent }}>
        <Flame {...iconProps} />
        <span style={{ color: accent }}>FF</span>
      </div>
    );
  }
  if (id === 'roblox') {
    return (
      <div className="game-emblem" style={{ borderColor: accent }}>
        <Blocks {...iconProps} />
        <span style={{ color: accent }}>RBLX</span>
      </div>
    );
  }
  if (id === 'coc') {
    return (
      <div className="game-emblem" style={{ borderColor: accent }}>
        <Shield {...iconProps} />
        <span style={{ color: accent }}>CLASH</span>
      </div>
    );
  }
  if (id === 'brawlstars') {
    return (
      <div className="game-emblem" style={{ borderColor: accent }}>
        <Zap {...iconProps} />
        <span style={{ color: accent }}>BRAWL</span>
      </div>
    );
  }
  if (id === 'cod') {
    return (
      <div className="game-emblem" style={{ borderColor: accent }}>
        <Target {...iconProps} />
        <span style={{ color: accent }}>COD</span>
      </div>
    );
  }
  return (
    <div className="game-emblem" style={{ borderColor: accent }}>
      <Car {...iconProps} />
      <span style={{ color: accent }}>GTA V</span>
    </div>
  );
}

export default function GamingGalleryModal() {
  return (
    <div className="hobby-detail-body">
      <div className="games-grid">
        {GAMES.map((game, idx) => (
          <motion.a
            key={game.id}
            href={game.url}
            target="_blank"
            rel="noopener noreferrer"
            className="game-card"
            style={{ backgroundColor: game.bg }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="game-card-top">
              <GameLogoBadge id={game.id} accent={game.accent} />
              <span className="game-ext" aria-hidden="true">
                <ExternalLink size={15} />
              </span>
            </div>
            <div className="game-name">{game.name}</div>
            <div className="game-tagline" style={{ color: game.accent }}>
              {game.tagline}
            </div>
            <p className="game-desc">{game.desc}</p>
            <span className="game-visit">Official page →</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
