import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FEEDBACK_SYNC_EVENT,
  getInitials,
  loadSavedFeedback,
  saveFeedbackList,
} from '../utils/feedbackStorage';

const AUTOPLAY_MS = 6000;
const REACTIONS_STORAGE_KEY = 'sahaj-community-notes-reactions';

const CARD_THEMES = ['#b8f98f', '#f3a6ee', '#e8ff4a', '#c4cbff', '#ffd08a'];

const DEFAULT_NOTES = [
  {
    id: 'cn-neha',
    n: 'Neha D.',
    r: 'Principal Product Manager',
    t: 'Sahaj didn’t just build the interface — he helped us rethink the entire user journey. Every prototype felt alive, sharp, and effortless to test.',
    s: 5,
    l: 24,
    f: 9,
    c: '#b8f98f',
  },
  {
    id: 'cn-arjun',
    n: 'Arjun S.',
    r: 'Frontend Lead',
    t: 'Clean components, zero hand-holding needed. The handoff was the smoothest I’ve had, and it shipped a week early.',
    s: 5,
    l: 18,
    f: 6,
    c: '#f3a6ee',
  },
  {
    id: 'cn-meera',
    n: 'Meera K.',
    r: 'Startup Founder',
    t: 'We went from a rough idea to a demo investors could click through in days. The details made it feel like a real product.',
    s: 5,
    l: 31,
    f: 12,
    c: '#e8ff4a',
  },
];

function StarIcon({ dimmed = false }) {
  return (
    <svg viewBox="0 0 24 24" className={dimmed ? 'dim' : undefined} aria-hidden="true">
      <path d="M12 1.5l3 7 7.5.6-5.7 4.9 1.8 7.4L12 17.5 5.4 21.4l1.8-7.4L1.5 9.1 9 8.5z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21C3 14.5 1.5 8.5 6 5.3c2.8-1.8 5 0 6 2 1-2 3.2-3.8 6-2 4.5 3.2 3 9.2-6 15.7z" />
    </svg>
  );
}

function FireIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22c-4.2 0-7-2.8-7-6.5 0-3 2-4.8 3.2-7 .6 1.2 1.2 1.8 2 2C10 7 11.5 4 14 2c0 3 3.5 5 4.5 8.5.6 2.2.5 3.2.5 5C19 19.2 16.2 22 12 22z" />
    </svg>
  );
}

function SparkBadge() {
  return (
    <svg className="cn-spark" viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 3C54 32 68 46 97 50C68 54 54 68 50 97C46 68 32 54 3 50C32 46 46 32 50 3Z"
        fill="#fff"
        stroke="#1b1d22"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function loadSavedReactions() {
  try {
    const raw = window.localStorage.getItem(REACTIONS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveReactions(map) {
  try {
    window.localStorage.setItem(REACTIONS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function stripOuterQuotes(str) {
  return String(str || '')
    .trim()
    .replace(/^[“"]+|[”"]+$/g, '');
}

export default function HomeFeedbackSlider() {
  const [visitorFeedback, setVisitorFeedback] = useState(loadSavedFeedback);
  const [reactions, setReactions] = useState(loadSavedReactions);
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [narrow, setNarrow] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 760 : false
  );
  const [burstParticles, setBurstParticles] = useState([]);
  const [toastMsg, setToastMsg] = useState('');
  const [dotCycle, setDotCycle] = useState(0);

  // Modal state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [msgInput, setMsgInput] = useState('');
  const [formErr, setFormErr] = useState('');

  const nameInputRef = useRef(null);
  const dragRef = useRef({ on: false, x: 0, moved: false });
  const toastTimerRef = useRef(null);

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const syncFromEvent = (e) => {
      if (Array.isArray(e.detail)) {
        setVisitorFeedback(e.detail);
      } else {
        setVisitorFeedback(loadSavedFeedback());
      }
    };
    window.addEventListener(FEEDBACK_SYNC_EVENT, syncFromEvent);
    window.addEventListener('storage', syncFromEvent);
    return () => {
      window.removeEventListener(FEEDBACK_SYNC_EVENT, syncFromEvent);
      window.removeEventListener('storage', syncFromEvent);
    };
  }, []);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 760);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const notes = useMemo(() => {
    const visitorNotes = visitorFeedback.map((entry, idx) => ({
      id: String(entry.id ?? `visitor-${idx}`),
      n: entry.name || 'Guest',
      r: entry.role || (entry.createdAt ? `Visitor · ${entry.createdAt}` : 'Community member'),
      t: stripOuterQuotes(entry.message),
      s: Math.max(1, Math.min(5, Number(entry.rating) || 5)),
      l: 0,
      f: 0,
      c: entry.bg || CARD_THEMES[(DEFAULT_NOTES.length + idx) % CARD_THEMES.length],
    }));

    return [...visitorNotes, ...DEFAULT_NOTES].map((note, idx) => {
      const saved = reactions[note.id] || {};
      const lk = Boolean(saved.lk);
      const fr = Boolean(saved.fr);
      return {
        ...note,
        c: note.c || CARD_THEMES[idx % CARD_THEMES.length],
        lk,
        fr,
        likeCount: note.l + (lk ? 1 : 0),
        fireCount: note.f + (fr ? 1 : 0),
      };
    });
  }, [visitorFeedback, reactions]);

  const total = notes.length;
  const safeCur = total > 0 ? ((cur % total) + total) % total : 0;

  const go = useCallback(
    (nextIndex) => {
      if (total === 0) return;
      setCur(((nextIndex % total) + total) % total);
      setDotCycle((c) => c + 1);
    },
    [total]
  );

  // Autoplay timer
  useEffect(() => {
    if (paused || dialogOpen || reducedMotion || total <= 1) return undefined;
    const id = window.setTimeout(() => {
      go(safeCur + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [safeCur, paused, dialogOpen, reducedMotion, total, go]);

  // Keyboard arrows (when modal closed & not focused inside an input)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (dialogOpen) {
        if (e.key === 'Escape') setDialogOpen(false);
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') go(safeCur + 1);
      if (e.key === 'ArrowLeft') go(safeCur - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dialogOpen, safeCur, go]);

  // Drag / swipe listeners
  useEffect(() => {
    const onPointerMove = (e) => {
      if (dragRef.current.on && Math.abs(e.clientX - dragRef.current.x) > 8) {
        dragRef.current.moved = true;
      }
    };
    const onPointerUp = (e) => {
      if (!dragRef.current.on) return;
      dragRef.current.on = false;
      const d = e.clientX - dragRef.current.x;
      if (Math.abs(d) > 50) {
        go(safeCur + (d < 0 ? 1 : -1));
      }
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
    };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [safeCur, go]);

  useEffect(() => {
    if (dialogOpen) {
      const t = window.setTimeout(() => nameInputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [dialogOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 2200);
  };

  const triggerReactionBurst = (btnEl, kind) => {
    if (reducedMotion || !btnEl) return;
    const rect = btnEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2 - 9;
    const cy = rect.top + rect.height / 2 - 9;
    const batchId = Date.now() + Math.random();
    const color = kind === 'like' ? '#ff2a3a' : '#ffab2e';

    const created = Array.from({ length: 8 }, (_, k) => {
      const a = (Math.PI * 2 * k) / 8 + Math.random() * 0.5;
      const dist = 40 + Math.random() * 40;
      return {
        id: `${batchId}-${k}`,
        kind,
        color,
        x: cx,
        y: cy,
        tx: Math.cos(a) * dist,
        ty: Math.sin(a) * dist - 30,
        rot: Math.random() * 80 - 40,
      };
    });

    setBurstParticles((prev) => [...prev, ...created]);
    window.setTimeout(() => {
      setBurstParticles((prev) => prev.filter((p) => !p.id.startsWith(`${batchId}-`)));
    }, 820);
  };

  const handleToggleReaction = (e, noteId, kind) => {
    e.stopPropagation();
    const key = kind === 'like' ? 'lk' : 'fr';
    const currentVal = Boolean(reactions[noteId]?.[key]);
    const nextVal = !currentVal;

    const updated = {
      ...reactions,
      [noteId]: {
        ...(reactions[noteId] || {}),
        [key]: nextVal,
      },
    };
    setReactions(updated);
    saveReactions(updated);

    if (nextVal) {
      triggerReactionBurst(e.currentTarget, kind);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedMsg = msgInput.trim();
    if (!trimmedName || trimmedMsg.length < 10) {
      setFormErr('Add your name and a note of at least 10 characters.');
      return;
    }

    const nextThemeBg =
      CARD_THEMES[(DEFAULT_NOTES.length + visitorFeedback.length) % CARD_THEMES.length];

    const newEntry = {
      id: `note-${Date.now()}`,
      name: trimmedName,
      role: roleInput.trim() || 'Community member',
      rating: ratingInput,
      message: trimmedMsg,
      bg: nextThemeBg,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };

    const updated = [newEntry, ...visitorFeedback].slice(0, 12);
    setVisitorFeedback(updated);
    saveFeedbackList(updated);

    setFormErr('');
    setNameInput('');
    setRoleInput('');
    setRatingInput(5);
    setMsgInput('');
    setDialogOpen(false);
    setCur(0);
    setDotCycle((c) => c + 1);
    showToast('Note posted');
  };

  const shift = narrow ? 16 : 60;
  const isAutoplayPaused = paused || dialogOpen;

  return (
    <section className="cn-notes" aria-labelledby="cn-heading">
      <p className="cn-kicker">Community Notes</p>
      <h2 id="cn-heading" className="cn-title">
        What Users Say
      </h2>

      {/* 3-Card Peeking Carousel Stage */}
      <div
        className="cn-stage"
        role="region"
        aria-roledescription="carousel"
        aria-live="polite"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onPointerDown={(e) => {
          if (e.target.closest('button')) return;
          dragRef.current = { on: true, x: e.clientX, moved: false };
        }}
      >
        {notes.map((o, i) => {
          let offset = (((i - safeCur) % total) + total) % total;
          if (offset > total / 2) offset -= total;
          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 1;
          const tx = -50 + offset * shift;
          const rot = isActive ? 0 : offset * 6;
          const sc = isActive ? 1 : 0.86;

          return (
            <article
              key={o.id}
              className={`cn-card${isActive ? ' active' : ''}${!isVisible ? ' off' : ''}`}
              style={{
                '--cn-bg': o.c,
                opacity: isVisible ? 1 : 0,
                zIndex: 10 - Math.abs(offset),
                transform: `translateX(${tx}%) translateY(${isActive ? 0 : 22}px) rotate(${rot}deg) scale(${sc})`,
                filter: isActive ? 'none' : 'saturate(.85)',
              }}
              aria-label={`Note ${i + 1} of ${total}`}
              aria-hidden={!isActive}
              onClick={() => {
                if (i !== safeCur && !dragRef.current.moved) {
                  go(i);
                }
              }}
            >
              <SparkBadge />

              <div className="cn-stars" aria-label={`${o.s} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((k) => (
                  <StarIcon key={k} dimmed={k > o.s} />
                ))}
              </div>

              <blockquote>“{o.t}”</blockquote>

              <div className="cn-who">
                <div className="cn-avatar" aria-hidden="true">
                  {getInitials(o.n)}
                </div>
                <div className="cn-who-meta">
                  <b>{o.n}</b>
                  <span>{o.r}</span>
                </div>
                <div className="cn-react">
                  <button
                    type="button"
                    className={`cn-like${o.lk ? ' on' : ''}`}
                    aria-pressed={o.lk}
                    aria-label="Like"
                    onClick={(e) => handleToggleReaction(e, o.id, 'like')}
                  >
                    <HeartIcon />
                    <span>{o.likeCount}</span>
                  </button>
                  <button
                    type="button"
                    className={`cn-fire${o.fr ? ' on' : ''}`}
                    aria-pressed={o.fr}
                    aria-label="Fire"
                    onClick={(e) => handleToggleReaction(e, o.id, 'fire')}
                  >
                    <FireIcon />
                    <span>{o.fireCount}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Controls: Prev, Animated Progress Dots, Next */}
      <div className={`cn-controls${isAutoplayPaused ? ' paused' : ''}`}>
        <button
          type="button"
          className="cn-btn"
          onClick={() => go(safeCur - 1)}
          aria-label="Previous note"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Prev
        </button>

        <div className="cn-dots" style={{ '--cn-ap': `${AUTOPLAY_MS}ms` }}>
          {notes.map((note, idx) => (
            <button
              key={note.id}
              type="button"
              className={`cn-dot${idx === safeCur ? ' on' : ''}`}
              aria-label={`Go to note ${idx + 1}`}
              onClick={() => go(idx)}
            >
              <i key={idx === safeCur ? `active-${dotCycle}` : `idle-${idx}`} />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="cn-btn dark"
          onClick={() => go(safeCur + 1)}
          aria-label="Next note"
        >
          Next
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* Add your thoughts CTA */}
      <div className="cn-add">
        <button
          type="button"
          className="cn-btn"
          onClick={() => {
            setFormErr('');
            setDialogOpen(true);
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add your thoughts
        </button>
      </div>

      {/* Reaction Burst Particles */}
      {burstParticles.map((p) => (
        <div
          key={p.id}
          className="cn-burst-particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            color: p.color,
            '--cn-tx': `${p.tx}px`,
            '--cn-ty': `${p.ty}px`,
            '--cn-rot': `${p.rot}deg`,
          }}
          aria-hidden="true"
        >
          {p.kind === 'like' ? <HeartIcon /> : <FireIcon />}
        </div>
      ))}

      {/* Leave a Note Modal */}
      {dialogOpen && (
        <div
          className="cn-dialog-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDialogOpen(false);
          }}
        >
          <div
            className="cn-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cn-dialog-title"
          >
            <h3 id="cn-dialog-title">Leave a note</h3>
            <form onSubmit={handleFormSubmit} noValidate>
              <label htmlFor="cn-nm">Your name</label>
              <input
                ref={nameInputRef}
                id="cn-nm"
                type="text"
                maxLength={30}
                autoComplete="name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />

              <label htmlFor="cn-rl">What do you do?</label>
              <input
                id="cn-rl"
                type="text"
                maxLength={40}
                placeholder="e.g. Design Lead"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
              />

              <label>Rating</label>
              <div className="cn-rate" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={ratingInput === k}
                    aria-label={`${k} star${k > 1 ? 's' : ''}`}
                    className={k <= ratingInput ? 'on' : undefined}
                    onClick={() => setRatingInput(k)}
                  >
                    <StarIcon />
                  </button>
                ))}
              </div>

              <label htmlFor="cn-msg">Your note</label>
              <textarea
                id="cn-msg"
                maxLength={160}
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
              />

              <div className="cn-err" role="alert">
                {formErr}
              </div>

              <div className="cn-row">
                <span className="cn-count">{msgInput.length} / 160</span>
                <span className="cn-row-actions">
                  <button
                    type="button"
                    className="cn-btn"
                    onClick={() => setDialogOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="cn-btn dark">
                    Post note
                  </button>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      <div className={`cn-toast${toastMsg ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </section>
  );
}
