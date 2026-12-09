import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

const GMAIL_HREF =
  'https://mail.google.com/mail/?view=cm&fs=1&to=sahajsingh81844@gmail.com&su=Hi%20Sahaj';

const CROWN_SRC = '/assets/aistudio/b26e977cc8bf393b45fdcc1444efc3d0_1d9ef3f8.jpg';
const BUDDHA_SRC = '/assets/aistudio/file_0000000078708211872bf0e64e67bc27_db175fc1.png';

function BrandIcon({ id, className = 'footer-logo-svg' }) {
  switch (id) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffffff" />
          <path d="M5.2 17.5V9.8l6.8 5 6.8-5v7.7a1.3 1.3 0 01-1.3 1.3h-1.8v-5.7L12 15.8l-3.7-2.7v5.7H6.5a1.3 1.3 0 01-1.3-1.3z" fill="#ea4335" opacity="0.12" />
          <path d="M5.2 17.6V10.1l2.8 2.1v6.6H6.4a1.2 1.2 0 01-1.2-1.2z" fill="#4285f4" />
          <path d="M16 18.8v-6.6l2.8-2.1v7.5a1.2 1.2 0 01-1.2 1.2H16z" fill="#34a853" />
          <path d="M16 12.2l2.8-2.1V8.4a1.4 1.4 0 00-2.25-1.1L16 7.7v4.5z" fill="#fbbc04" />
          <path d="M8 12.2V7.7l4 3 4-3v4.5l-4 3-4-3z" fill="#ea4335" />
          <path d="M5.2 8.4v1.7L8 12.2V7.7l-.55-.4A1.4 1.4 0 005.2 8.4z" fill="#c5221f" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="ig-g" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#feda75" />
              <stop offset="30%" stopColor="#fa7e1e" />
              <stop offset="65%" stopColor="#d62976" />
              <stop offset="100%" stopColor="#4f5bd5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-g)" />
          <rect x="6" y="6" width="12" height="12" rx="3.5" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="16.2" cy="7.8" r="1" fill="#fff" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0a66c2" />
          <circle cx="7.6" cy="8.1" r="1.4" fill="#fff" />
          <rect x="6.4" y="10.6" width="2.4" height="7" rx="0.4" fill="#fff" />
          <path
            d="M11 10.6h2.3v1c.5-.7 1.4-1.2 2.5-1.2 2.1 0 3.2 1.3 3.2 3.5v3.7h-2.4v-3.3c0-1.1-.4-1.8-1.4-1.8-.9 0-1.8.6-1.8 1.9v3.2H11v-7z"
            fill="#fff"
          />
        </svg>
      );
    case 'github':
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#ffffff" />
          <path
            d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"
            fill="#1f2328"
          />
        </svg>
      );
  }
}

const SOCIAL_LINKS = [
  {
    id: 'email',
    label: 'Gmail',
    href: GMAIL_HREF,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/SAHAJCSE',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/sahaj_pvt.67/',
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

function BuddhaJiFooter({ reduced }) {
  const [buddhaUrl, setBuddhaUrl] = useState(cachedBuddhaDataUrl);

  useEffect(() => {
    if (cachedBuddhaDataUrl) {
      setBuddhaUrl(cachedBuddhaDataUrl);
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

        if (!cancelled) setBuddhaUrl(cachedBuddhaDataUrl);
      } catch {
        if (!cancelled) setBuddhaUrl(BUDDHA_SRC);
      }
    };

    img.onerror = () => {
      if (!cancelled) setBuddhaUrl(BUDDHA_SRC);
    };

    img.src = BUDDHA_SRC;

    return () => {
      cancelled = true;
    };
  }, []);

  if (!buddhaUrl) return null;

  return (
    <motion.div
      className="footer-buddha-spot"
      initial={reduced ? undefined : { opacity: 0, y: 14, scale: 0.94 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduced ? undefined : { y: -5, scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <img
        src={buddhaUrl}
        alt="Peaceful Buddha Ji with gentle deer illustration"
        className="footer-buddha-art"
        draggable={false}
      />
    </motion.div>
  );
}

function SlideUpWordmarkLetter({ ch, idx, smoothProgress, reduced }) {
  const start = 0.14 + idx * 0.08;
  const end = Math.min(1, start + 0.42);
  const y = useTransform(smoothProgress, [start, end], [56, 0]);
  const opacity = useTransform(smoothProgress, [start, end], [0, 1]);
  const isFirstS = idx === 0 && ch === 'S';

  return (
    <motion.span
      className={isFirstS ? 'wm-char wm-char-s' : 'wm-char'}
      style={reduced ? undefined : { y, opacity }}
      whileHover={{
        y: -12,
        rotate: idx % 2 === 0 ? -3 : 3,
        transition: { type: 'spring', stiffness: 320, damping: 14 },
      }}
    >
      {isFirstS && <CrownOnS />}
      {ch}
    </motion.span>
  );
}

export default function Footer({ currentPage, onNavigate }) {
  const shellRef = useRef(null);
  const reduced = useReducedMotion();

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
            <h3 className="footer-connect-heading">Let&apos;s connect</h3>

            <ul className="footer-logo-series" aria-label="Social links">
              {SOCIAL_LINKS.map((item) => (
                <motion.li
                  key={item.id}
                  whileHover={{ y: -4, scale: 1.12 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                >
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-logo-btn"
                    aria-label={item.label}
                    title={item.label}
                  >
                    <BrandIcon id={item.id} />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <BuddhaJiFooter reduced={reduced} />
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
    </div>
  );
}
