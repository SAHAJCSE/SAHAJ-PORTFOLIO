import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { X } from 'lucide-react';
import FlowerMenu from './ui/FlowerMenu';
import RippleButton from './ui/RippleButton';

const GMAIL_HREF =
  'https://mail.google.com/mail/?view=cm&fs=1&to=sahajsingh81844@gmail.com&su=Hi%20Sahaj';

const CROWN_SRC = '/assets/aistudio/b26e977cc8bf393b45fdcc1444efc3d0_1d9ef3f8.jpg';
const BUDDHA_SRC = '/assets/aistudio/file_0000000078708211872bf0e64e67bc27_db175fc1.png';

const BUDDHA_TEACHINGS = [
  {
    title: 'Be fully present',
    body: 'Real peace and honest craft happen right here in this moment—not by stressing over yesterday or racing ahead to tomorrow.',
  },
  {
    title: 'Stay calm inside the noise',
    body: 'Peace isn’t the absence of chaos; it is training your mind to respond with clarity instead of reacting in haste.',
  },
  {
    title: 'Build without ego',
    body: 'Pour genuine care into your work while letting go of attachment to praise, comparison, or perfection.',
  },
  {
    title: 'Lead with quiet compassion',
    body: 'Kindness and empathy toward every person—and every living being—is the truest measure of strength.',
  },
  {
    title: 'Grow patiently, step by step',
    body: 'Consistent mindful effort beats burnout; small honest steps each day reshape who you become.',
  },
  {
    title: 'Walk your own path with awareness',
    body: 'Question gently, stay curious, and test everything against your own lived wisdom rather than following blindly.',
  },
];

function BrandIcon({ id, className = 'footer-logo-svg' }) {
  switch (id) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="#ffffff" />
          <g transform="translate(12 12) scale(0.92) translate(-12 -12)">
            <path
              d="M5 17.5V9.7l7 5.1 7-5.1v7.8a1.3 1.3 0 01-1.3 1.3h-1.8v-5.7L12 15.8l-3.9-2.7v5.7H6.3A1.3 1.3 0 015 17.5z"
              fill="#ea4335"
              opacity="0.12"
            />
            <path d="M5 17.6V10l2.9 2.1v6.7H6.2A1.2 1.2 0 015 17.6z" fill="#4285f4" />
            <path d="M16.1 18.8v-6.7L19 10v7.6a1.2 1.2 0 01-1.2 1.2h-1.7z" fill="#34a853" />
            <path d="M16.1 12.1L19 10V8.2a1.45 1.45 0 00-2.32-1.16l-.58.44v4.62z" fill="#fbbc04" />
            <path d="M7.9 12.1V7.48L12 10.6l4.1-3.12v4.62L12 15.2l-4.1-3.1z" fill="#ea4335" />
            <path d="M5 8.2V10l2.9 2.1V7.48l-.58-.44A1.45 1.45 0 005 8.2z" fill="#c5221f" />
          </g>
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ig-full-circle-g" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#feda75" />
              <stop offset="28%" stopColor="#fa7e1e" />
              <stop offset="64%" stopColor="#d62976" />
              <stop offset="100%" stopColor="#4f5bd5" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#ig-full-circle-g)" />
          <rect
            x="5.6"
            y="5.6"
            width="12.8"
            height="12.8"
            rx="3.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.85"
          />
          <circle cx="12" cy="12" r="3" fill="none" stroke="#ffffff" strokeWidth="1.85" />
          <circle cx="16.3" cy="7.7" r="1.05" fill="#ffffff" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="#0a66c2" />
          <circle cx="7.4" cy="7.8" r="1.45" fill="#ffffff" />
          <rect x="6.15" y="10.4" width="2.5" height="7.4" rx="0.45" fill="#ffffff" />
          <path
            d="M10.8 10.4h2.4v1.05c.52-.75 1.46-1.28 2.62-1.28 2.2 0 3.38 1.38 3.38 3.68v3.95h-2.5v-3.52c0-1.15-.44-1.88-1.46-1.88-.96 0-1.94.64-1.94 2v3.4H10.8v-7.4z"
            fill="#ffffff"
          />
        </svg>
      );
    case 'github':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="#181b20" />
          <path
            d="M12 3.1C7.08 3.1 3.1 7.08 3.1 12c0 3.93 2.55 7.26 6.08 8.44.45.08.61-.19.61-.43v-1.52c-2.47.54-2.99-1.19-2.99-1.19-.4-1.03-.99-1.3-.99-1.3-.81-.55.06-.54.06-.54.9.06 1.37.92 1.37.92.79 1.36 2.09.97 2.6.74.08-.58.31-.97.57-1.19-1.97-.22-4.05-.99-4.05-4.39 0-.97.35-1.76.92-2.38-.09-.22-.4-1.13.09-2.35 0 0 .75-.24 2.45.91.71-.2 1.47-.3 2.23-.3.76 0 1.52.1 2.23.3 1.7-1.15 2.45-.91 2.45-.91.49 1.22.18 2.13.09 2.35.57.62.92 1.41.92 2.38 0 3.41-2.08 4.16-4.06 4.38.32.28.61.82.61 1.65v2.45c0 .24.16.52.61.43 3.53-1.18 6.08-4.51 6.08-8.44 0-4.92-3.98-8.9-8.9-8.9z"
            fill="#ffffff"
          />
        </svg>
      );
  }
}

function LinkedInPetalIcon(props) {
  return <BrandIcon id="linkedin" className="flower-brand-svg" {...props} />;
}

function InstagramPetalIcon(props) {
  return <BrandIcon id="instagram" className="flower-brand-svg" {...props} />;
}

function GitHubPetalIcon(props) {
  return <BrandIcon id="github" className="flower-brand-svg" {...props} />;
}

function GmailPetalIcon(props) {
  return <BrandIcon id="email" className="flower-brand-svg" {...props} />;
}

const FLOWER_MENU_ITEMS = [
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/',
    icon: LinkedInPetalIcon,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/sahaj_pvt.67/',
    icon: InstagramPetalIcon,
  },
  {
    key: 'github',
    label: 'GitHub',
    href: 'https://github.com/SAHAJCSE',
    icon: GitHubPetalIcon,
  },
  {
    key: 'gmail',
    label: 'Gmail',
    href: GMAIL_HREF,
    icon: GmailPetalIcon,
  },
];

const WORDMARK_LETTERS = ['S', 'A', 'H', 'A', 'J'];

let cachedCrownDataUrl = null;

function CrownOnS() {
  const [crownUrl, setCrownUrl] = useState(cachedCrownDataUrl);

  useEffect(() => {
    if (cachedCrownDataUrl) {
      setCrownUrl(cachedCrownDataUrl);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      if (cancelled) return;
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h) {
          setCrownUrl(CROWN_SRC);
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setCrownUrl(CROWN_SRC);
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;
        const removed = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isCheckerBg = (idx) => {
          const p = idx << 2;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
          const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
          return minC >= 204 && maxC - minC <= 22;
        };

        const enqueue = (idx) => {
          if (removed[idx] || !isCheckerBg(idx)) return;
          removed[idx] = 1;
          queue[tail++] = idx;
        };

        // Seed BFS from all 4 outer edges so bright chrome highlights inside the crown stay untouched
        for (let x = 0; x < w; x++) {
          enqueue(x);
          enqueue((h - 1) * w + x);
        }
        for (let y = 1; y < h - 1; y++) {
          enqueue(y * w);
          enqueue(y * w + (w - 1));
        }

        while (head < tail) {
          const idx = queue[head++];
          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) enqueue(idx - 1);
          if (x < w - 1) enqueue(idx + 1);
          if (y > 0) enqueue(idx - w);
          if (y < h - 1) enqueue(idx + w);
        }

        // Clear exterior background pixels & soften light 1px anti-aliased fringes
        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let i = 0; i < total; i++) {
          const p = i << 2;
          if (removed[i]) {
            data[p + 3] = 0;
          } else {
            const x = i % w;
            const y = (i - x) / w;
            const touchesBg =
              (x > 0 && removed[i - 1]) ||
              (x < w - 1 && removed[i + 1]) ||
              (y > 0 && removed[i - w]) ||
              (y < h - 1 && removed[i + w]);

            if (touchesBg) {
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
              const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
              if (minC >= 175 && maxC - minC <= 26) {
                const factor = Math.max(0, Math.min(1, (226 - minC) / 51));
                data[p + 3] = Math.round(data[p + 3] * factor);
              }
            }

            if (data[p + 3] > 24) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        const pad = 2;
        const cropX = Math.max(0, minX - pad);
        const cropY = Math.max(0, minY - pad);
        const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
        const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);

        if (cropW > 10 && cropH > 10) {
          const out = document.createElement('canvas');
          out.width = cropW;
          out.height = cropH;
          const outCtx = out.getContext('2d');
          outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
          cachedCrownDataUrl = out.toDataURL('image/png');
        } else {
          cachedCrownDataUrl = canvas.toDataURL('image/png');
        }

        if (!cancelled) setCrownUrl(cachedCrownDataUrl);
      } catch {
        if (!cancelled) setCrownUrl(CROWN_SRC);
      }
    };

    img.onerror = () => {
      if (!cancelled) setCrownUrl(CROWN_SRC);
    };

    img.src = CROWN_SRC;

    return () => {
      cancelled = true;
    };
  }, []);

  if (!crownUrl) return null;

  return (
    <span className="wm-s-crown" aria-hidden="true">
      <img src={crownUrl} alt="" className="wm-s-crown-img" draggable={false} />
    </span>
  );
}

let cachedBuddhaDataUrl = null;

function BuddhaJiFooter({ reduced, onOpen, onReadyUrl }) {
  const [buddhaUrl, setBuddhaUrl] = useState(cachedBuddhaDataUrl);

  useEffect(() => {
    if (cachedBuddhaDataUrl) {
      setBuddhaUrl(cachedBuddhaDataUrl);
      onReadyUrl?.(cachedBuddhaDataUrl);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';

    img.onload = () => {
      if (cancelled) return;
      try {
        // Scale down slightly for instant processing while staying razor-sharp on retina displays
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setBuddhaUrl(BUDDHA_SRC);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const total = w * h;

        // Dynamically detect checkerboard neutral luminance range from top-left 28x28 corner
        let minNeutralLum = 255;
        let maxNeutralLum = 0;
        const sampleSize = Math.min(28, w, h);
        for (let y = 0; y < sampleSize; y++) {
          for (let x = 0; x < sampleSize; x++) {
            const p = (y * w + x) << 2;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            if (maxC - minC <= 18) {
              if (minC < minNeutralLum) minNeutralLum = minC;
              if (maxC > maxNeutralLum) maxNeutralLum = maxC;
            }
          }
        }
        const lowBound = Math.max(120, minNeutralLum - 18);

        const removed = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isExteriorBackdrop = (idx) => {
          const p = idx << 2;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
          const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Stop cleanly at Buddha & deer's dark ink outline
          if (lum < 106 && b - r < 24) return false;

          // 1. Neutral gray/white baked checkerboard
          if (minC >= lowBound && maxC - minC <= 18) return true;

          // 2. Teal / cyan / turquoise watercolor circular halo
          if (b >= r + 10 && g >= r + 6 && maxC >= 82) return true;

          // 3. Pale cream rim & soft mint/warm halo glow around Buddha & deer
          if (lum >= 178 && r - b <= 62 && g >= 172) return true;

          return false;
        };

        const enqueue = (idx) => {
          if (removed[idx] || !isExteriorBackdrop(idx)) return;
          removed[idx] = 1;
          queue[tail++] = idx;
        };

        // Flood fill from all 4 outer edges so Buddha Ji & the deer remain 100% intact inside their ink outlines
        for (let x = 0; x < w; x++) {
          enqueue(x);
          enqueue((h - 1) * w + x);
        }
        for (let y = 1; y < h - 1; y++) {
          enqueue(y * w);
          enqueue(y * w + (w - 1));
        }

        while (head < tail) {
          const idx = queue[head++];
          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) enqueue(idx - 1);
          if (x < w - 1) enqueue(idx + 1);
          if (y > 0) enqueue(idx - w);
          if (y < h - 1) enqueue(idx + w);
        }

        // Remove exterior backdrop & softly feather 2px halo fringes right next to the outline
        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let i = 0; i < total; i++) {
          const p = i << 2;
          if (removed[i]) {
            data[p + 3] = 0;
          } else {
            const x = i % w;
            const y = (i - x) / w;
            const touchesBg =
              (x > 0 && removed[i - 1]) ||
              (x < w - 1 && removed[i + 1]) ||
              (y > 0 && removed[i - w]) ||
              (y < h - 1 && removed[i + w]);

            if (touchesBg) {
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const lum = 0.299 * r + 0.587 * g + 0.114 * b;
              // Soften pale or cool teal edge pixels clinging to the ink contour
              if (lum >= 125 || (b > r + 6 && g > r)) {
                data[p + 3] = Math.round(data[p + 3] * 0.22);
              }
            }

            if (data[p + 3] > 28) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        const pad = 4;
        const cropX = Math.max(0, minX - pad);
        const cropY = Math.max(0, minY - pad);
        const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
        const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);

        if (cropW > 20 && cropH > 20) {
          const out = document.createElement('canvas');
          out.width = cropW;
          out.height = cropH;
          const outCtx = out.getContext('2d');
          outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
          cachedBuddhaDataUrl = out.toDataURL('image/png');
        } else {
          cachedBuddhaDataUrl = canvas.toDataURL('image/png');
        }

        if (!cancelled) {
          setBuddhaUrl(cachedBuddhaDataUrl);
          onReadyUrl?.(cachedBuddhaDataUrl);
        }
      } catch {
        if (!cancelled) {
          setBuddhaUrl(BUDDHA_SRC);
          onReadyUrl?.(BUDDHA_SRC);
        }
      }
    };

    img.onerror = () => {
      if (!cancelled) {
        setBuddhaUrl(BUDDHA_SRC);
        onReadyUrl?.(BUDDHA_SRC);
      }
    };

    img.src = BUDDHA_SRC;

    return () => {
      cancelled = true;
    };
  }, [onReadyUrl]);

  if (!buddhaUrl) return null;

  return (
    <motion.button
      type="button"
      className="footer-buddha-spot footer-buddha-btn"
      onClick={onOpen}
      aria-label="Learn who Gautama Buddha is to me and what he taught me"
      title="Tap to see what Gautama Buddha means to me"
      initial={reduced ? undefined : { opacity: 0, y: 14, scale: 0.94 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduced ? undefined : { y: -6, scale: 1.05 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <img
        src={buddhaUrl}
        alt="Peaceful Buddha Ji with gentle deer illustration"
        className="footer-buddha-art"
        draggable={false}
      />
    </motion.button>
  );
}

function BuddhaTeachingsModal({ open, onClose, artUrl, reduced }) {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="buddha-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="buddha-modal-title"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.div
            className="buddha-modal-card"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 26, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="buddha-modal-close"
              onClick={onClose}
              aria-label="Close reflections popup"
            >
              <X size={18} strokeWidth={2.2} />
            </button>

            <div className="buddha-modal-head">
              {artUrl && (
                <div className="buddha-modal-thumb-wrap">
                  <img
                    src={artUrl}
                    alt=""
                    className="buddha-modal-thumb"
                    draggable={false}
                  />
                </div>
              )}

              <div className="buddha-modal-head-copy">
                <p className="buddha-modal-kicker">Who He Is to Me</p>
                <h2 id="buddha-modal-title" className="buddha-modal-title">
                  Gautama Buddha &amp; Buddhism
                </h2>
                <p className="buddha-modal-intro">
                  More than a philosophy or history, Buddha is my quiet compass—a steady reminder
                  to stay grounded, kind, and clear-headed while creating and moving through life.
                </p>
              </div>
            </div>

            <div className="buddha-modal-divider" aria-hidden="true" />

            <div className="buddha-modal-body">
              <h3 className="buddha-modal-subhead">What he taught me</h3>

              <ul className="buddha-bullet-list">
                {BUDDHA_TEACHINGS.map((item, idx) => (
                  <motion.li
                    key={item.title}
                    className="buddha-bullet-item"
                    initial={
                      reduced
                        ? { opacity: 1, y: 0, x: 0 }
                        : { opacity: 0, x: -16, y: 12, scale: 0.97 }
                    }
                    animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    transition={
                      reduced
                        ? { duration: 0.01 }
                        : {
                            type: 'spring',
                            stiffness: 320,
                            damping: 24,
                            delay: 0.16 + idx * 0.15,
                          }
                    }
                  >
                    <motion.span
                      className="buddha-bullet-marker"
                      aria-hidden="true"
                      initial={reduced ? { scale: 1 } : { scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={
                        reduced
                          ? { duration: 0.01 }
                          : {
                              type: 'spring',
                              stiffness: 480,
                              damping: 18,
                              delay: 0.18 + idx * 0.15,
                            }
                      }
                    />
                    <div className="buddha-bullet-copy">
                      <strong className="buddha-bullet-title">{item.title}</strong>
                      <span className="buddha-bullet-text">{item.body}</span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function SlideUpWordmarkLetter({ ch, idx, smoothProgress, reduced }) {
  const start = 0.14 + idx * 0.08;
  const end = Math.min(1, start + 0.42);
  const y = useTransform(smoothProgress, [start, end], [56, 0]);
  const opacity = useTransform(smoothProgress, [start, end], [0, 1]);
  const isFirstS = idx === 0 && ch === 'S';
  const [hovered, setHovered] = useState(false);

  return (
    <motion.span
      className="wm-char-slot"
      style={reduced ? undefined : { y, opacity }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.span
        className={isFirstS ? 'wm-char wm-char-s' : 'wm-char'}
        animate={
          reduced
            ? undefined
            : hovered
            ? { y: -12, rotate: idx % 2 === 0 ? -3 : 3 }
            : { y: 0, rotate: 0 }
        }
        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
      >
        {isFirstS && <CrownOnS />}
        {ch}
      </motion.span>
    </motion.span>
  );
}

export default function Footer({ currentPage, onNavigate, onPlayTicTacToe }) {
  const shellRef = useRef(null);
  const reduced = useReducedMotion();
  const [buddhaOpen, setBuddhaOpen] = useState(false);
  const [buddhaArtUrl, setBuddhaArtUrl] = useState(cachedBuddhaDataUrl || BUDDHA_SRC);
  const [connectOpen, setConnectOpen] = useState(false);
  const [connectOpenedByClick, setConnectOpenedByClick] = useState(false);
  const hoverCloseTimerRef = useRef(null);
  const openedByHoverAtRef = useRef(0);

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimerRef.current) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  };

  const scheduleHoverClose = () => {
    clearHoverCloseTimer();
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setConnectOpen(false);
      setConnectOpenedByClick(false);
      hoverCloseTimerRef.current = null;
    }, 4000);
  };

  useEffect(() => () => clearHoverCloseTimer(), []);

  const handleConnectMouseEnter = () => {
    if (!connectOpen) {
      openedByHoverAtRef.current = Date.now();
      setConnectOpenedByClick(false);
    }
    setConnectOpen(true);
    scheduleHoverClose();
  };

  const handleConnectMouseLeave = () => {
    if (connectOpen) {
      scheduleHoverClose();
    }
  };

  const handleConnectManualToggle = () => {
    if (connectOpen && Date.now() - openedByHoverAtRef.current < 450) {
      openedByHoverAtRef.current = 0;
      setConnectOpenedByClick(true);
      scheduleHoverClose();
      return;
    }
    clearHoverCloseTimer();
    setConnectOpen((prev) => {
      const next = !prev;
      setConnectOpenedByClick(next);
      return next;
    });
  };

  const { scrollYProgress } = useScroll({
    target: shellRef,
    offset: ['start 1.02', 'end 0.96'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 96,
    damping: 20,
    mass: 0.76,
  });

  const footerSlideY = useTransform(smoothProgress, [0, 0.72], [116, 0]);
  const footerOpacity = useTransform(smoothProgress, [0, 0.45], [0.08, 1]);
  const footerScale = useTransform(smoothProgress, [0, 0.72], [0.968, 1]);

  const metaY = useTransform(smoothProgress, [0.05, 0.52], [28, 0]);
  const metaOpacity = useTransform(smoothProgress, [0.05, 0.48], [0, 1]);

  const go = (e, page) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onNavigate(page, x, y);
  };

  return (
    <div ref={shellRef} className="footer-reveal-shell" key={currentPage}>
      <motion.footer
        className="gopher-footer footer-slide-up"
        style={
          reduced
            ? undefined
            : {
                y: footerSlideY,
                opacity: footerOpacity,
                scale: footerScale,
              }
        }
      >
        <motion.div
          className="footer-meta"
          style={reduced ? undefined : { y: metaY, opacity: metaOpacity }}
        >
          <span className="footer-copy">Sahaj · © 2026</span>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="/work" onClick={(e) => go(e, 'work')}>
              Work
            </a>
            <a href="/sidequests" onClick={(e) => go(e, 'sidequests')}>
              Sidequests
            </a>
            <a href="/about" onClick={(e) => go(e, 'about')}>
              About
            </a>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Top ↑
            </button>
          </nav>
        </motion.div>

        <div id="contact" className="footer-connect footer-connect-bar">
          <div className="footer-connect-left">
            <div className="footer-game-challenge">
              <span className="footer-challenge-blink">Challenge Sahaj</span>
              <RippleButton
                className="footer-ttt-ripple-btn"
                onClick={onPlayTicTacToe}
                aria-label="Play Sahaj's hand-drawn Tic-Tac-Toe game"
              >
                <span>Play Tic-Tac-Toe</span>
                <span className="sp-rect-play-arrow" aria-hidden="true">→</span>
              </RippleButton>
            </div>

            <div className="footer-flower-connect">
              <div
                className={`footer-flower-pill ${connectOpen ? 'is-open' : ''}`.trim()}
                onMouseEnter={handleConnectMouseEnter}
                onMouseLeave={handleConnectMouseLeave}
              >
                <button
                  type="button"
                  data-flower-toggle="true"
                  className="footer-connect-heading footer-connect-label-btn"
                  onClick={handleConnectManualToggle}
                  aria-expanded={connectOpen}
                  aria-label="Toggle Let's connect social links menu"
                >
                  Let&apos;s connect
                </button>

                <FlowerMenu
                  menuItems={FLOWER_MENU_ITEMS}
                  open={connectOpen}
                  onOpenChange={(next) => {
                    if (!next) {
                      clearHoverCloseTimer();
                      setConnectOpenedByClick(false);
                    }
                    setConnectOpen(next);
                  }}
                  onTogglerClick={handleConnectManualToggle}
                  onPetalAreaEnter={clearHoverCloseTimer}
                  onPetalAreaLeave={handleConnectMouseLeave}
                  autoFocusOnOpen={connectOpenedByClick}
                  compactLayout
                  petalAngles={[70, 138, 222, 290]}
                  togglerSize={44}
                  itemSize={40}
                  petalGap={18}
                  animationDuration={220}
                  fullBleedIcons
                  backgroundColor="var(--ink)"
                  iconColor="var(--bg)"
                  triggerLabel="Let's connect — open social links"
                  menuLabel="Let's connect social links"
                />
              </div>
            </div>
          </div>

          <BuddhaJiFooter
            reduced={reduced}
            onOpen={() => setBuddhaOpen(true)}
            onReadyUrl={setBuddhaArtUrl}
          />
        </div>

        <div className="footer-wordmark" aria-label="SAHAJ">
          {WORDMARK_LETTERS.map((ch, idx) => (
            <SlideUpWordmarkLetter
              key={idx}
              ch={ch}
              idx={idx}
              smoothProgress={smoothProgress}
              reduced={reduced}
            />
          ))}
        </div>
      </motion.footer>

      <BuddhaTeachingsModal
        open={buddhaOpen}
        onClose={() => setBuddhaOpen(false)}
        artUrl={buddhaArtUrl}
        reduced={reduced}
      />
    </div>
  );
}
