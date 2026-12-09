import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

function BrandIcon({ id }) {
  switch (id) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" className="pill-icon" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#fff" stroke="#e2e8f0" />
          <path
            d="M2 7l10 7 10-7"
            fill="none"
            stroke="#ea4335"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 7v10a2 2 0 002 2h16a2 2 0 002-2V7"
            fill="none"
            stroke="#d93025"
            strokeWidth="1.4"
            opacity="0.5"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="pill-icon" aria-hidden="true">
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
        <svg viewBox="0 0 24 24" className="pill-icon" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2" />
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
        <svg viewBox="0 0 24 24" className="pill-icon" aria-hidden="true">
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
    label: 'Email',
    note: 'sahajsingh81844@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=sahajsingh81844@gmail.com&su=Hi%20Sahaj',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    note: 'SAHAJCSE',
    href: 'https://github.com/SAHAJCSE',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    note: 'sahaj-☆',
    href: 'https://www.linkedin.com/in/sahaj-%E2%98%86-91a1b8419/',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    note: '@sahaj_pvt.67',
    href: 'https://www.instagram.com/sahaj_pvt.67/',
    external: true,
  },
];

const WORDMARK_LETTERS = ['S', 'A', 'H', 'A', 'J'];

function ScrollSocialRow({ item, idx, total, scrollYProgress, reduced }) {
  const start = (idx / total) * 0.42;
  const end = Math.min(1, start + 0.48);

  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [26, 0]);
  const filter = useTransform(scrollYProgress, [start, end], ['blur(8px)', 'blur(0px)']);

  return (
    <motion.li
      style={reduced ? undefined : { opacity, y, filter }}
      whileHover={{
        x: 6,
        transition: { type: 'spring', stiffness: 360, damping: 20 },
      }}
    >
      <a
        href={item.href}
        className="footer-social-row"
        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <span className="footer-social-left">
          <BrandIcon id={item.id} />
          <span className="footer-social-label">{item.label}</span>
          <span className="footer-social-note">{item.note}</span>
        </span>
        <ArrowUpRight size={14} className="pill-arrow" aria-hidden="true" />
      </a>
    </motion.li>
  );
}

function SlideUpWordmarkLetter({ ch, idx, smoothProgress, reduced }) {
  const start = 0.14 + idx * 0.08;
  const end = Math.min(1, start + 0.42);
  const y = useTransform(smoothProgress, [start, end], [56, 0]);
  const opacity = useTransform(smoothProgress, [start, end], [0, 1]);

  return (
    <motion.span
      className="wm-char"
      style={reduced ? undefined : { y, opacity }}
      whileHover={{
        y: -12,
        rotate: idx % 2 === 0 ? -3 : 3,
        transition: { type: 'spring', stiffness: 320, damping: 14 },
      }}
    >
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

  const headOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const headBlur = useTransform(scrollYProgress, [0, 0.35], ['blur(8px)', 'blur(0px)']);
  const headY = useTransform(scrollYProgress, [0, 0.35], [18, 0]);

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

        <div id="contact" className="footer-connect">
          <motion.div
            className="footer-connect-head"
            style={reduced ? undefined : { opacity: headOpacity, filter: headBlur, y: headY }}
          >
            Contact me
          </motion.div>
          <ul className="footer-social-list">
            {SOCIAL_LINKS.map((item, idx) => (
              <ScrollSocialRow
                key={item.id}
                item={item}
                idx={idx}
                total={SOCIAL_LINKS.length}
                scrollYProgress={scrollYProgress}
                reduced={reduced}
              />
            ))}
          </ul>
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
