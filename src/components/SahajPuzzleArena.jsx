import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ScrollBlurReveal from './ScrollBlurReveal';

const PUZZLE_BG_SRC = '/assets/aistudio/2fc6706004fe899333fdac8217e0fc3e_e6364ad5.jpg';

/* ─── Gentle Web Audio Pencil / Pen & Victory Chimes ─── */
let sharedAudioCtx = null;

function getAudioCtx() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(freq, duration = 0.08, type = 'triangle', gainPeak = 0.075, delay = 0) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore browser audio restrictions
  }
}

function playSketchSfx(muted, isSahaj = false) {
  if (muted) return;
  if (isSahaj) {
    playTone(392, 0.08, 'sine', 0.06);
    playTone(329.63, 0.09, 'triangle', 0.055, 0.055);
  } else {
    playTone(466, 0.07, 'triangle', 0.065);
    playTone(622, 0.08, 'sine', 0.05, 0.045);
  }
}

function playWinSfx(muted) {
  if (muted) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((n, i) =>
    playTone(n, 0.22, 'triangle', 0.08, i * 0.085)
  );
}

function playLoseSfx(muted) {
  if (muted) return;
  [440, 392, 349.23, 293.66].forEach((n, i) => playTone(n, 0.18, 'sine', 0.065, i * 0.09));
}

function playDrawSfx(muted) {
  if (muted) return;
  playTone(392, 0.12, 'triangle', 0.055, 0);
  playTone(440, 0.16, 'triangle', 0.055, 0.1);
}

/* ─── Hand-Drawn Doodle Confetti Celebration ─── */
function HandDrawnConfetti({ active, variant = 'win' }) {
  const reduced = useReducedMotion();
  const doodles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: ((i * 31 + 5) % 92) + 4,
        delay: (i % 9) * 0.06,
        duration: 1.7 + (i % 5) * 0.26,
        drift: ((i % 7) - 3) * 32,
        rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i % 5) * 60),
        kind: i % 4, // 0: star, 1: squiggle, 2: sparkle, 3: mini-loop
        size: 18 + (i % 4) * 5,
        color:
          variant === 'sahaj'
            ? ['#1f5eff', '#f59e0b', '#0ea5e9', '#1e293b'][i % 4]
            : ['#e11d48', '#1f5eff', '#f59e0b', '#10b981', '#ec4899'][i % 5],
      })),
    [variant]
  );

  if (!active || reduced) return null;

  return (
    <div className="hd-confetti-layer" aria-hidden="true">
      {doodles.map((d) => (
        <motion.svg
          key={d.id}
          viewBox="0 0 32 32"
          className="hd-confetti-doodle"
          style={{ left: `${d.left}%`, width: d.size, height: d.size }}
          initial={{ y: -28, x: 0, opacity: 1, rotate: 0, scale: 0.7 }}
          animate={{
            y: '105vh',
            x: d.drift,
            opacity: [1, 1, 0.88, 0],
            rotate: d.rotate,
            scale: [0.8, 1.18, 0.96],
          }}
          transition={{ duration: d.duration, delay: d.delay, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {d.kind === 0 && (
            <path
              d="M16 3 L19 12 L29 12 L21 18 L24 28 L16 22 L8 28 L11 18 L3 12 L13 12 Z"
              fill="none"
              stroke={d.color}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {d.kind === 1 && (
            <path
              d="M4 22 C8 8, 14 26, 20 12 C23 6, 27 14, 29 10"
              fill="none"
              stroke={d.color}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}
          {d.kind === 2 && (
            <path
              d="M16 4 L16 28 M4 16 L28 16 M8 8 L24 24 M24 8 L8 24"
              fill="none"
              stroke={d.color}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {d.kind === 3 && (
            <path
              d="M17 6 C25 6, 27 16, 23 23 C18 28, 8 27, 6 19 C4 11, 11 5, 19 8"
              fill="none"
              stroke={d.color}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}
        </motion.svg>
      ))}
    </div>
  );
}

/* ─── Tic-Tac-Toe AI ("Sahaj's Move") ─── */
const TTT_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Slightly organic curved SVG paths in 300x300 viewBox for hand-drawn winning strike
const HAND_WIN_PATHS = {
  '0,1,2': 'M18 52 Q150 43 284 51',
  '3,4,5': 'M16 151 Q152 145 285 153',
  '6,7,8': 'M18 250 Q148 257 283 248',
  '0,3,6': 'M50 18 Q57 152 48 284',
  '1,4,7': 'M151 16 Q145 148 152 285',
  '2,5,8': 'M250 18 Q256 150 248 283',
  '0,4,8': 'M24 26 Q152 146 276 274',
  '2,4,6': 'M276 24 Q148 154 24 276',
};

function evaluateTTT(cells) {
  for (const line of TTT_LINES) {
    const [a, b, c] = line;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return { winner: cells[a], line };
    }
  }
  if (cells.every(Boolean)) return { winner: 'draw', line: null };
  return null;
}

function minimax(cells, depth, isMaximizing) {
  const result = evaluateTTT(cells);
  if (result) {
    if (result.winner === 'O') return 10 - depth;
    if (result.winner === 'X') return depth - 10;
    return 0;
  }

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!cells[i]) {
        cells[i] = 'O';
        best = Math.max(best, minimax(cells, depth + 1, false));
        cells[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!cells[i]) {
        cells[i] = 'X';
        best = Math.min(best, minimax(cells, depth + 1, true));
        cells[i] = null;
      }
    }
    return best;
  }
}

function chooseSahajMove(cells, difficulty) {
  const empty = [];
  for (let i = 0; i < 9; i++) if (!cells[i]) empty.push(i);
  if (empty.length === 0) return { index: -1, note: '' };

  // 1. Always take an immediate win for Sahaj
  for (const idx of empty) {
    const copy = [...cells];
    copy[idx] = 'O';
    if (evaluateTTT(copy)?.winner === 'O') {
      return { index: idx, note: "Sahaj's Move — winning line!" };
    }
  }

  // 2. Block player's immediate winning threat (always in Unbeatable, 85% in Playful)
  for (const idx of empty) {
    const copy = [...cells];
    copy[idx] = 'X';
    if (evaluateTTT(copy)?.winner === 'X') {
      if (difficulty === 'unbeatable' || Math.random() < 0.85) {
        return { index: idx, note: "Sahaj's Move — blocked your trap!" };
      }
    }
  }

  // 3. Playful mode sometimes picks a surprise square so the player can outsmart Sahaj
  if (difficulty === 'playful' && Math.random() < 0.34) {
    const pick = empty[Math.floor(Math.random() * empty.length)];
    return { index: pick, note: "Sahaj's Move — creative sketch!" };
  }

  // 4. Full Minimax optimal move
  let bestScore = -Infinity;
  let bestMoves = [];
  for (const idx of empty) {
    const copy = [...cells];
    copy[idx] = 'O';
    const score = minimax(copy, 0, false);
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [idx];
    } else if (score === bestScore) {
      bestMoves.push(idx);
    }
  }
  const chosen = bestMoves[Math.floor(Math.random() * bestMoves.length)];
  const note =
    chosen === 4
      ? "Sahaj's Move — claimed the center"
      : [0, 2, 6, 8].includes(chosen)
      ? "Sahaj's Move — corner play"
      : "Sahaj's Move — side step";
  return { index: chosen, note };
}

/* ─── Sketchy Hand-Drawn X & O Marks ─── */
function HandDrawnMark({ type, isWinning }) {
  if (type === 'X') {
    return (
      <svg viewBox="0 0 100 100" className="hd-mark-svg" aria-hidden="true">
        {isWinning && (
          <motion.path
            d="M16 52 C14 22, 38 10, 62 14 C86 18, 92 48, 84 72 C76 92, 34 94, 18 76 C12 68, 12 58, 16 52"
            fill="rgba(253, 224, 71, 0.42)"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
          />
        )}
        <motion.path
          d="M20 22 Q51 47 80 79"
          fill="none"
          stroke="#e11d48"
          strokeWidth="8.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        />
        <motion.path
          d="M23 26 Q49 52 76 77"
          fill="none"
          stroke="#e11d48"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.45"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.24, delay: 0.05, ease: 'easeOut' }}
        />
        <motion.path
          d="M80 20 Q48 53 20 81"
          fill="none"
          stroke="#e11d48"
          strokeWidth="8.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.24, delay: 0.12, ease: 'easeOut' }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className="hd-mark-svg" aria-hidden="true">
      {isWinning && (
        <motion.path
          d="M16 52 C14 22, 38 10, 62 14 C86 18, 92 48, 84 72 C76 92, 34 94, 18 76 C12 68, 12 58, 16 52"
          fill="rgba(147, 197, 253, 0.44)"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        />
      )}
      {/* Expressive hand-drawn slightly overlapping blue ink circle */}
      <motion.path
        d="M52 17 C73 16, 84 34, 82 54 C80 74, 63 85, 44 82 C24 79, 15 62, 18 42 C21 24, 38 15, 58 21"
        fill="none"
        stroke="#1f5eff"
        strokeWidth="8.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.35 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M49 20 C68 19, 80 35, 78 53 C76 70, 62 80, 46 79"
        fill="none"
        stroke="#1f5eff"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.38"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, delay: 0.08 }}
      />
    </svg>
  );
}

/* ─── Full-Screen Hand-Drawn Tic-Tac-Toe Arena ─── */
function HandDrawnTicTacToe({ muted, onToggleMute, onClose }) {
  const [cells, setCells] = useState(Array(9).fill(null));
  const [isSahajTurn, setIsSahajTurn] = useState(false);
  const [difficulty, setDifficulty] = useState('playful');
  const [lastMoveNote, setLastMoveNote] = useState('Sketch your X anywhere to begin');
  const [lastSahajCell, setLastSahajCell] = useState(null);
  const [scores, setScores] = useState(() => {
    try {
      const saved = window.localStorage.getItem('sahaj-ttt-scores');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return { you: 0, sahaj: 0, draws: 0 };
  });
  const aiTimerRef = useRef(null);

  const outcome = useMemo(() => evaluateTTT(cells), [cells]);

  useEffect(() => {
    try {
      window.localStorage.setItem('sahaj-ttt-scores', JSON.stringify(scores));
    } catch {
      // ignore
    }
  }, [scores]);

  useEffect(() => {
    return () => {
      if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
    };
  }, []);

  // Automatically execute Sahaj's Move on AI turn
  useEffect(() => {
    if (!isSahajTurn || outcome) return undefined;

    setLastMoveNote("Sahaj's Move — sketching…");
    aiTimerRef.current = window.setTimeout(() => {
      const { index, note } = chooseSahajMove(cells, difficulty);
      if (index === -1) return;

      const next = [...cells];
      next[index] = 'O';
      setCells(next);
      setLastSahajCell(index);
      setIsSahajTurn(false);

      const nextOutcome = evaluateTTT(next);
      if (nextOutcome?.winner === 'O') {
        setLastMoveNote("Sahaj's Move won this round!");
        setScores((s) => ({ ...s, sahaj: s.sahaj + 1 }));
        playLoseSfx(muted);
      } else if (nextOutcome?.winner === 'draw') {
        setLastMoveNote('Sketchbook tie — try another round!');
        setScores((s) => ({ ...s, draws: s.draws + 1 }));
        playDrawSfx(muted);
      } else {
        setLastMoveNote(note);
        playSketchSfx(muted, true);
      }
    }, 520);

    return () => {
      if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
    };
  }, [isSahajTurn, outcome, cells, difficulty, muted]);

  const handleCellClick = (idx) => {
    if (cells[idx] || isSahajTurn || outcome) return;

    const next = [...cells];
    next[idx] = 'X';
    setCells(next);
    setLastSahajCell(null);

    const nextOutcome = evaluateTTT(next);
    if (nextOutcome?.winner === 'X') {
      setLastMoveNote('You beat Sahaj!');
      setScores((s) => ({ ...s, you: s.you + 1 }));
      playWinSfx(muted);
    } else if (nextOutcome?.winner === 'draw') {
      setLastMoveNote('A clean draw — rematch?');
      setScores((s) => ({ ...s, draws: s.draws + 1 }));
      playDrawSfx(muted);
    } else {
      playSketchSfx(muted, false);
      setIsSahajTurn(true);
    }
  };

  const resetRound = useCallback(
    (sahajStarts = false) => {
      if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
      setCells(Array(9).fill(null));
      setLastSahajCell(null);
      setIsSahajTurn(sahajStarts);
      setLastMoveNote(
        sahajStarts ? "Sahaj's Move — going first…" : 'Sketch your X anywhere to begin'
      );
      playSketchSfx(muted, false);
    },
    [muted]
  );

  const winPath = outcome?.line ? HAND_WIN_PATHS[outcome.line.join(',')] : null;

  return (
    <div className="hd-arena-shell">
      <HandDrawnConfetti
        active={Boolean(outcome && outcome.winner !== 'draw')}
        variant={outcome?.winner === 'O' ? 'sahaj' : 'win'}
      />

      {/* Top sketchbook bar: Sound button left, Exit button right */}
      <div className="hd-topbar">
        <button
          type="button"
          className="hd-sketch-btn hd-icon-btn"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
          title={muted ? 'Sound off' : 'Sound on'}
        >
          {muted ? 'Sound Off' : 'Sound On'}
        </button>

        <button
          type="button"
          className="hd-sketch-btn hd-exit-btn"
          onClick={onClose}
          aria-label="Exit Tic-Tac-Toe"
        >
          Exit ×
        </button>
      </div>

      {/* Center sketchbook stage */}
      <div className="hd-stage">
        <div className="hd-header">
          <div className="hd-title-wrap">
            <h2 className="hd-title">Tic-Tac-Toe</h2>
            <svg viewBox="0 0 210 18" className="hd-title-underline" aria-hidden="true">
              <motion.path
                d="M6 12 Q68 3 136 10 T204 8"
                fill="none"
                stroke="#1f5eff"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </svg>
          </div>

          <p className="hd-scoreboard">
            <span className="hd-score-x">You (X) {scores.you}</span>
            <span aria-hidden="true">·</span>
            <span>Draws {scores.draws}</span>
            <span aria-hidden="true">·</span>
            <span className="hd-score-o">Sahaj (O) {scores.sahaj}</span>
          </p>
        </div>

        {/* Live handwritten turn callout */}
        <div className={`hd-turn-note ${isSahajTurn ? 'is-sahaj' : ''}`}>
          <span className="hd-turn-who">
            {outcome
              ? outcome.winner === 'X'
                ? 'You Won!'
                : outcome.winner === 'O'
                ? "Sahaj's Move Wins!"
                : 'Draw!'
              : isSahajTurn
              ? "Sahaj's Move"
              : 'Your Move'}
          </span>
          <span aria-hidden="true">—</span>
          <span>{lastMoveNote}</span>
        </div>

        {/* Hand-drawn # Hash Grid Board */}
        <div className="hd-board-wrap">
          {/* Animated hand-sketched # grid lines */}
          <svg viewBox="0 0 300 300" className="hd-hash-svg" aria-hidden="true">
            {/* Vertical line 1 */}
            <motion.path
              d="M101 10 Q96 152 102 290"
              fill="none"
              stroke="#1e293b"
              strokeWidth="5.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
            <motion.path
              d="M99 18 Q103 150 98 282"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.35"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.05 }}
            />
            {/* Vertical line 2 */}
            <motion.path
              d="M199 12 Q204 148 198 290"
              fill="none"
              stroke="#1e293b"
              strokeWidth="5.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
            />
            {/* Horizontal line 1 */}
            <motion.path
              d="M10 100 Q154 95 290 102"
              fill="none"
              stroke="#1e293b"
              strokeWidth="5.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.18, ease: 'easeOut' }}
            />
            {/* Horizontal line 2 */}
            <motion.path
              d="M12 201 Q148 206 289 198"
              fill="none"
              stroke="#1e293b"
              strokeWidth="5.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.26, ease: 'easeOut' }}
            />
            <motion.path
              d="M18 198 Q152 202 282 202"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.7"
              strokeLinecap="round"
              opacity="0.32"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.3 }}
            />
          </svg>

          {/* 3x3 Interactive Cells */}
          <div className="hd-grid" role="grid" aria-label="Hand-drawn Tic Tac Toe vs Sahaj">
            {cells.map((cell, idx) => {
              const isWinCell = Boolean(outcome?.line?.includes(idx));
              const isRecentSahaj = idx === lastSahajCell && cell === 'O';
              return (
                <motion.button
                  key={idx}
                  type="button"
                  className={`hd-cell ${cell ? 'is-filled' : ''} ${isWinCell ? 'is-win' : ''}`}
                  disabled={Boolean(cell) || isSahajTurn || Boolean(outcome)}
                  onClick={() => handleCellClick(idx)}
                  whileTap={!cell && !isSahajTurn && !outcome ? { scale: 0.92 } : undefined}
                  animate={
                    isWinCell
                      ? {
                          scale: [1, 1.12, 1.02],
                          rotate: [0, -4, 3, 0],
                          transition: {
                            duration: 0.55,
                            delay: outcome.line.indexOf(idx) * 0.09,
                          },
                        }
                      : { scale: 1, rotate: 0 }
                  }
                  aria-label={`Square ${idx + 1}${cell ? `, ${cell === 'X' ? 'Your X' : "Sahaj's O"}` : ', empty'}`}
                >
                  {cell ? (
                    <HandDrawnMark type={cell} isWinning={isWinCell} />
                  ) : (
                    !isSahajTurn &&
                    !outcome && (
                      <span className="hd-cell-ghost" aria-hidden="true">
                        ×
                      </span>
                    )
                  )}
                  {isRecentSahaj && !outcome && (
                    <span className="hd-sahaj-pencil-tag">Sahaj&apos;s Move</span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Animated Hand-Drawn Winning Strike-Through */}
          {winPath && (
            <svg viewBox="0 0 300 300" className="hd-win-strike-svg" aria-hidden="true">
              <motion.path
                d={winPath}
                fill="none"
                stroke={outcome.winner === 'X' ? '#e11d48' : '#1f5eff'}
                strokeWidth="9"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 0.92 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d={winPath}
                fill="none"
                stroke="#facc15"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.7"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          )}

          {/* Hand-drawn Sticky-Note Win Banner */}
          <AnimatePresence>
            {outcome && (
              <motion.div
                className="hd-win-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, delay: 0.58 }}
              >
                <motion.div
                  className="hd-win-note"
                  initial={{ scale: 0.82, rotate: -6, y: 18 }}
                  animate={{ scale: 1, rotate: -1.5, y: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.58 }}
                >
                  <span className="hd-win-eyebrow">
                    {outcome.winner === 'X'
                      ? 'Sketchbook Champion'
                      : outcome.winner === 'O'
                      ? "Sahaj's Move"
                      : 'Even Sketch'}
                  </span>
                  <h3 className="hd-win-title">
                    {outcome.winner === 'X'
                      ? 'You Beat Sahaj!'
                      : outcome.winner === 'O'
                      ? 'Sahaj Won This One!'
                      : 'Draw Game!'}
                  </h3>
                  <p className="hd-win-sub">
                    You {scores.you} · Draws {scores.draws} · Sahaj {scores.sahaj}
                  </p>
                  <div className="hd-win-btns">
                    <button
                      type="button"
                      className="hd-sketch-btn hd-primary-btn"
                      onClick={() => resetRound(false)}
                    >
                      Play Again
                    </button>
                    <button
                      type="button"
                      className="hd-sketch-btn"
                      onClick={() => resetRound(true)}
                    >
                      Let Sahaj Start
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom sketchbook controls */}
        <div className="hd-controls">
          <div className="hd-diff-switch" role="group" aria-label="Sahaj AI difficulty">
            <button
              type="button"
              className={`hd-sketch-btn ${difficulty === 'playful' ? 'is-selected' : ''}`}
              onClick={() => {
                setDifficulty('playful');
                resetRound(false);
              }}
            >
              Playful AI
            </button>
            <button
              type="button"
              className={`hd-sketch-btn ${difficulty === 'unbeatable' ? 'is-selected' : ''}`}
              onClick={() => {
                setDifficulty('unbeatable');
                resetRound(false);
              }}
            >
              Unbeatable AI
            </button>
          </div>
          <button
            type="button"
            className="hd-sketch-btn"
            onClick={() => resetRound(false)}
          >
            Erase Board
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Home Screen Puzzle Trigger (with user's continuous-line puzzle bg) + Fullscreen Modal ─── */
export default function SahajPuzzleArena({ showTrigger = true }) {
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!showTrigger && !open) return null;

  return (
    <>
      {showTrigger && (
        <section className="sp-trigger-band" aria-label="Play Sahaj's Tic-Tac-Toe">
          <ScrollBlurReveal
            className="sp-trigger-inner"
            distance={52}
            scaleFrom={0.96}
            endOffset={0.68}
          >
            <div className="sp-challenge-head">
              <h3 className="sp-challenge-title">Let&apos;s play a game</h3>
              <p className="sp-challenge-sub">Think you can beat Sahaj? Challenge me ↓</p>
            </div>

            <motion.button
              type="button"
              className="sp-puzzle-art-trigger"
              onClick={() => setOpen(true)}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              aria-label="Open Sahaj's hand-drawn Tic-Tac-Toe game"
            >
              <img
                src={PUZZLE_BG_SRC}
                alt=""
                className="sp-puzzle-art-bg"
                aria-hidden="true"
                draggable={false}
              />
              <span className="sp-puzzle-art-text">Puzzle</span>
            </motion.button>
          </ScrollBlurReveal>
        </section>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="hd-fullscreen-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Hand-drawn Tic-Tac-Toe against Sahaj's Move"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <HandDrawnTicTacToe
              muted={muted}
              onToggleMute={() => setMuted((m) => !m)}
              onClose={() => setOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
