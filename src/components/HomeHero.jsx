import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, ArrowRight } from 'lucide-react';
import { ASSETS, WORK_ITEMS, SIDEQUEST_TILES } from '../data/portfolioData';
import DoodleWrapper from './DoodleWrapper';
import ScrollBlurReveal from './ScrollBlurReveal';
import WorkGrid from './WorkGrid';
import HomeFeedbackSlider from './HomeFeedbackSlider';
import DeveloperJourneySection from './DeveloperJourneySection';
import GitHubActivitySection from './GitHubActivitySection';
import CuteEyeGuy from './CuteEyeGuy';
import ToolMarqueeStrip from './ToolMarqueeStrip';

const DOT_COLORS = ['#3b6df0', '#ff4b3a', '#d4f03a'];

function useViewportWidth() {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return width;
}

function IsoBoxDefs({ prefix }) {
  return (
    <defs>
      <filter id={`${prefix}-riso-grain`} x="0%" y="0%" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          seed="7"
          result="noise"
        />
        <feColorMatrix type="saturate" values="0" in="noise" result="mono" />
        <feComponentTransfer in="mono" result="grain">
          <feFuncA type="linear" slope="0.16" />
        </feComponentTransfer>
        <feBlend in="SourceGraphic" in2="grain" mode="overlay" result="blended" />
        <feComposite in="blended" in2="SourceAlpha" operator="in" />
      </filter>

      <linearGradient id={`${prefix}-interior`} x1="0.5" y1="0" x2="0.5" y2="1">
        <stop offset="0%" stopColor="#040d3a" />
        <stop offset="70%" stopColor="#091d78" />
        <stop offset="100%" stopColor="#1238c4" />
      </linearGradient>

      <linearGradient id={`${prefix}-wall-left`} x1="0.8" y1="0.1" x2="0.1" y2="1">
        <stop offset="0%" stopColor="#0f34c9" />
        <stop offset="52%" stopColor="#1d56e8" />
        <stop offset="86%" stopColor="#7ad1eb" />
        <stop offset="100%" stopColor="#d4f1fa" />
      </linearGradient>

      <linearGradient id={`${prefix}-wall-right`} x1="0.15" y1="0.1" x2="0.9" y2="1">
        <stop offset="0%" stopColor="#0a27a8" />
        <stop offset="56%" stopColor="#1744d6" />
        <stop offset="88%" stopColor="#72cae8" />
        <stop offset="100%" stopColor="#cceefa" />
      </linearGradient>

      <linearGradient id={`${prefix}-flap-back-l`} x1="0.5" y1="1" x2="0.1" y2="0">
        <stop offset="0%" stopColor="#0f34c9" />
        <stop offset="65%" stopColor="#2668ea" />
        <stop offset="100%" stopColor="#8edbf2" />
      </linearGradient>

      <linearGradient id={`${prefix}-flap-back-r`} x1="0.5" y1="1" x2="0.9" y2="0">
        <stop offset="0%" stopColor="#0b28ab" />
        <stop offset="70%" stopColor="#1c50dc" />
        <stop offset="100%" stopColor="#5ab6e2" />
      </linearGradient>

      <linearGradient id={`${prefix}-flap-front-l`} x1="0.7" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#1544d8" />
        <stop offset="75%" stopColor="#296ee9" />
        <stop offset="100%" stopColor="#7fd5ef" />
      </linearGradient>

      <linearGradient id={`${prefix}-flap-front-r`} x1="0.2" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#0c2cb0" />
        <stop offset="72%" stopColor="#1a4fd6" />
        <stop offset="100%" stopColor="#5cc0e6" />
      </linearGradient>

      <linearGradient id={`${prefix}-label`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#eef6fc" />
        <stop offset="65%" stopColor="#d8eaf8" />
        <stop offset="100%" stopColor="#9ec8ea" />
      </linearGradient>
    </defs>
  );
}

export default function HomeHero({
  onNavigate,
  paused,
  onTogglePause,
  introDone = true,
  hasUnboxed,
  onUnboxComplete,
}) {
  const [unboxed, setUnboxed] = useState(hasUnboxed);
  const vw = useViewportWidth();
  const isCompact = vw < 640;

  useEffect(() => {
    if (hasUnboxed) {
      setUnboxed(true);
      return;
    }
    if (!introDone) return;
    const startTimer = setTimeout(() => setUnboxed(true), 180);
    const doneTimer = setTimeout(() => onUnboxComplete?.(), 1700);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(doneTimer);
    };
  }, [introDone, hasUnboxed, onUnboxComplete]);

  const dots = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 5.3 + (i % 3) * 2.1) % 95}%`,
        top: `${36 + ((i * 11) % 52)}%`,
        size: 9 + (i % 4) * 2.5,
        color: DOT_COLORS[i % 3],
        delay: `${-((i * 0.7) % 6)}s`,
      })),
    []
  );

  const cardTargets = useMemo(() => {
    const spreadX = vw < 480 ? Math.min(96, vw * 0.255) : isCompact ? Math.min(118, vw * 0.26) : 214;
    const baseY = vw < 480 ? -136 : isCompact ? -148 : -184;
    return [
      { x: -spreadX, y: baseY, rotate: -3.5, delay: 0.44, zIndex: 3 },
      { x: 0, y: vw < 480 ? -104 : isCompact ? -114 : -140, rotate: 0, delay: 0.56, zIndex: 4 },
      { x: spreadX, y: baseY - 6, rotate: 2.8, delay: 0.68, zIndex: 3 },
    ];
  }, [isCompact, vw]);

  const triggerNav = (e, page) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onNavigate(page, x, y);
  };

  const skipIntro = hasUnboxed;

  const wordTransition = (idx) =>
    skipIntro
      ? { duration: 0 }
      : {
          type: 'spring',
          stiffness: 160,
          damping: 18,
          delay: unboxed ? 0.58 + idx * 0.05 : 0,
        };

  return (
    <section className="page show">
      <div className="hero">
        <div className="dots" aria-hidden="true">
          {dots.map((d) => (
            <i
              key={d.id}
              className="dot"
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                background: d.color,
                animationDelay: d.delay,
                opacity: unboxed ? 0.85 : 0,
                transition: skipIntro ? 'none' : 'opacity 0.9s ease 0.8s',
              }}
            />
          ))}
        </div>

        <div className="hero-top">
          <h1>
            {[
              { text: 'Hi', brAfter: false },
              { text: 'i’m', brAfter: false },
              { text: 'Sahaj', brAfter: false },
              { eyeGuy: true, brAfter: true },
              { text: 'a', brAfter: false },
              {
                chip: 'Product Builder',
                cls: 'chip lime chip-no-hover',
                go: 'work',
                brAfter: false,
              },
              { text: 'at', brAfter: false },
              {
                chip: 'India',
                cls: 'chip sky',
                doodle: 'circle',
                go: 'about',
                brAfter: true,
              },
              { text: 'and', brAfter: false },
              { text: 'here’s', brAfter: false },
              { text: 'everything', brAfter: false },
              { text: 'i', brAfter: false },
              { text: 'know', brAfter: false },
              { text: 'about', brAfter: false },
            ].map((item, idx) => (
              <React.Fragment key={idx}>
                <motion.span
                  className={item.eyeGuy ? 'w eyeguy-w' : 'w'}
                  initial={skipIntro ? false : { opacity: 0, y: 22, rotate: 2 }}
                  animate={
                    unboxed
                      ? { opacity: 1, y: 0, rotate: 0 }
                      : { opacity: 0, y: 22, rotate: 2 }
                  }
                  transition={wordTransition(idx)}
                >
                  {item.eyeGuy ? (
                    <CuteEyeGuy />
                  ) : item.chip ? (
                    item.doodle ? (
                      <DoodleWrapper
                        as="span"
                        className={item.cls}
                        doodle={item.doodle}
                        onClick={(e) => triggerNav(e, item.go)}
                      >
                        {item.chip}
                      </DoodleWrapper>
                    ) : (
                      <span className={item.cls} onClick={(e) => triggerNav(e, item.go)}>
                        {item.chip}
                      </span>
                    )
                  ) : (
                    item.text
                  )}
                </motion.span>{' '}
                {item.brAfter && <br />}
              </React.Fragment>
            ))}
          </h1>

          <motion.div
            className="squig-wrap"
            initial={skipIntro ? false : { clipPath: 'inset(0 100% 0 0)' }}
            animate={
              unboxed
                ? { clipPath: 'inset(0 0% 0 0)' }
                : { clipPath: 'inset(0 100% 0 0)' }
            }
            transition={
              skipIntro
                ? { duration: 0 }
                : { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: unboxed ? 1.15 : 0 }
            }
          >
            <img className="squig" src={ASSETS.hero.underline} alt="" />
          </motion.div>
        </div>

        <div className="stage">
          <motion.img
            src={ASSETS.hero.glow}
            alt=""
            className="box-glow"
            aria-hidden="true"
            initial={skipIntro ? false : { opacity: 0, scale: 0.55 }}
            animate={
              unboxed
                ? { opacity: 0.55, scale: 1.05 }
                : { opacity: 0, scale: 0.55 }
            }
            transition={
              skipIntro
                ? { duration: 0 }
                : { duration: 0.9, ease: 'easeOut', delay: unboxed ? 0.25 : 0 }
            }
          />

          {/* Isometric Box Back Layer (interior + back flaps, behind emerging cards) */}
          <div className="iso-box iso-box-back" aria-hidden="true">
            <svg viewBox="0 0 380 280" fill="none">
              <IsoBoxDefs prefix="back" />
              <g filter="url(#back-riso-grain)">
                {/* Inner back-left & back-right dark walls (tucked cleanly inside outer walls) */}
                <polygon
                  points="94,126 190,82 190,210 98,185"
                  fill="url(#back-interior)"
                  stroke="#eef6ff"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <polygon
                  points="190,82 286,126 282,185 190,210"
                  fill="url(#back-interior)"
                  stroke="#eef6ff"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />

                {/* Back-left flap */}
                <motion.polygon
                  points="92,126 190,82 146,16 48,60"
                  fill="url(#back-flap-back-l)"
                  stroke="#eef6ff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  style={{ transformOrigin: '141px 104px' }}
                  initial={
                    skipIntro
                      ? false
                      : { scaleY: 0.12, skewX: 18, opacity: 0.92 }
                  }
                  animate={
                    unboxed
                      ? { scaleY: 1, skewX: 0, opacity: 1 }
                      : { scaleY: 0.12, skewX: 18, opacity: 0.92 }
                  }
                  transition={
                    skipIntro
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 86, damping: 14, delay: 0.08 }
                  }
                />

                {/* Back-right flap */}
                <motion.polygon
                  points="190,82 288,126 326,64 226,24"
                  fill="url(#back-flap-back-r)"
                  stroke="#eef6ff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  style={{ transformOrigin: '239px 104px' }}
                  initial={
                    skipIntro
                      ? false
                      : { scaleY: 0.12, skewX: -18, opacity: 0.92 }
                  }
                  animate={
                    unboxed
                      ? { scaleY: 1, skewX: 0, opacity: 1 }
                      : { scaleY: 0.12, skewX: -18, opacity: 0.92 }
                  }
                  transition={
                    skipIntro
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 86, damping: 14, delay: 0.14 }
                  }
                />
              </g>
            </svg>
          </div>

          {/* Emerging Cards (between back and front layers of the box) */}
          {ASSETS.hero.cards.map((card, i) => {
            const target = cardTargets[i];
            return (
              <motion.div
                key={card.id}
                className={`unbox-card ${i === 1 ? 'card-center' : ''}`}
                style={{ zIndex: target.zIndex }}
                initial={
                  skipIntro
                    ? false
                    : { opacity: 0, x: 0, y: 36, scale: 0.34, rotate: 0 }
                }
                animate={
                  unboxed
                    ? {
                        opacity: 1,
                        x: target.x,
                        y: target.y,
                        scale: 1,
                        rotate: target.rotate,
                      }
                    : {
                        opacity: 0,
                        x: 0,
                        y: 36,
                        scale: 0.34,
                        rotate: 0,
                      }
                }
                transition={
                  skipIntro
                    ? { duration: 0 }
                    : {
                        type: 'spring',
                        stiffness: 92,
                        damping: 14,
                        mass: 0.9,
                        delay: unboxed ? target.delay : 0,
                      }
                }
                whileHover={{
                  y: target.y - 12,
                  scale: 1.05,
                  rotate: 0,
                  transition: { type: 'spring', stiffness: 260, damping: 18 },
                }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => triggerNav(e, card.go)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerNav(e, card.go);
                  }
                }}
                aria-label={`${card.title} — open ${card.go}`}
              >
                <DoodleWrapper as="div" doodle={card.doodle} className="unbox-card-inner">
                  <picture>
                    <source srcSet={card.avif} type="image/avif" />
                    <img src={card.webp} alt={card.title} />
                  </picture>
                </DoodleWrapper>
              </motion.div>
            );
          })}

          {/* Isometric Box Front Layer (front walls + shipping label + front flaps) */}
          <div className="iso-box iso-box-front" aria-hidden="true">
            <svg viewBox="0 0 380 280" fill="none">
              <IsoBoxDefs prefix="front" />
              <g filter="url(#front-riso-grain)">
                {/* Front-left face */}
                <polygon
                  points="92,126 190,170 190,266 96,222"
                  fill="url(#front-wall-left)"
                  stroke="#eef6ff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Front-right face */}
                <polygon
                  points="190,170 288,126 284,222 190,266"
                  fill="url(#front-wall-right)"
                  stroke="#eef6ff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />

                {/* Shipping label sticker on front-left */}
                <polygon
                  points="146,198 182,215 182,253 146,236"
                  fill="url(#front-label)"
                  stroke="#cde4f7"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />

                {/* Front-left flap */}
                <motion.g
                  style={{ transformOrigin: '141px 148px' }}
                  initial={
                    skipIntro
                      ? false
                      : { scaleY: -0.25, skewX: -12, opacity: 0.95 }
                  }
                  animate={
                    unboxed
                      ? { scaleY: 1, skewX: 0, opacity: 1 }
                      : { scaleY: -0.25, skewX: -12, opacity: 0.95 }
                  }
                  transition={
                    skipIntro
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 86, damping: 14, delay: 0.18 }
                  }
                >
                  <polygon
                    points="92,126 190,170 144,126 46,82"
                    fill="url(#front-flap-front-l)"
                    stroke="#eef6ff"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  {/* White tape folded over the flap rim */}
                  <polygon
                    points="116,128 136,137 152,152 134,144"
                    fill="#eef6fc"
                    opacity="0.92"
                  />
                </motion.g>

                {/* Tape tab folded down onto front-left wall */}
                <motion.polygon
                  points="134,145 152,153 152,174 134,166"
                  fill="#e4f1fb"
                  opacity="0.9"
                  initial={skipIntro ? false : { opacity: 0 }}
                  animate={{ opacity: unboxed ? 0.9 : 0 }}
                  transition={skipIntro ? { duration: 0 } : { duration: 0.35, delay: 0.25 }}
                />

                {/* Front-right flap */}
                <motion.polygon
                  points="190,170 288,126 334,82 236,126"
                  fill="url(#front-flap-front-r)"
                  stroke="#eef6ff"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  style={{ transformOrigin: '239px 148px' }}
                  initial={
                    skipIntro
                      ? false
                      : { scaleY: -0.25, skewX: 12, opacity: 0.95 }
                  }
                  animate={
                    unboxed
                      ? { scaleY: 1, skewX: 0, opacity: 1 }
                      : { scaleY: -0.25, skewX: 12, opacity: 0.95 }
                  }
                  transition={
                    skipIntro
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 86, damping: 14, delay: 0.22 }
                  }
                />
              </g>
            </svg>
          </div>

          <div className="box-shadow" />

          <div className="hero-controls">
            <button
              type="button"
              className="ctrl-btn icon-only"
              id="pz"
              onClick={onTogglePause}
              aria-label={paused ? 'Play background motion' : 'Pause background motion'}
              title={paused ? 'Play motion' : 'Pause motion'}
            >
              {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* Developer Journey — Scroll-Animated Continuous Scribble Path */}
      <DeveloperJourneySection />

      {/* Selected Work Section on Home Page */}
      <section className="home-work-section" aria-label="Selected Work">
        <ScrollBlurReveal className="home-work-head" distance={64} endOffset={0.64}>
          <h2 className="ptitle home-work-title">
            <img className="ic" src={ASSETS.icons.tools} alt="" aria-hidden="true" />
            Work
            <img className="ic" src={ASSETS.icons.tree} alt="" aria-hidden="true" />
          </h2>

          <DoodleWrapper
            as="a"
            href="/work"
            doodle="underline"
            className="home-work-more"
            onClick={(e) => {
              e.preventDefault();
              triggerNav(e, 'work');
            }}
          >
            <span>Open Work</span>
            <ArrowRight size={14} aria-hidden="true" />
          </DoodleWrapper>
        </ScrollBlurReveal>

        <WorkGrid items={WORK_ITEMS.slice(0, 3)} scrollRevealAll={true} />
      </section>

      {/* GitHub Activity Strip — Live Contributions */}
      <GitHubActivitySection />

      {/* What Users Say — Single-Card Work-Style Slider + Live Add Your Thoughts */}
      <HomeFeedbackSlider />

      {/* Tools & AI Stack Marquee Strip — Right Above Sidequests */}
      <ToolMarqueeStrip />

      {/* Little Showcase of Sidequests */}
      <section className="home-sq-section" aria-label="Sidequests preview">
        <ScrollBlurReveal className="home-sq-head" distance={56} endOffset={0.66}>
          <div>
            <p className="t-eyebrow">Experiments &amp; Play</p>
            <h2 className="home-sq-heading">Sidequests</h2>
          </div>

          <DoodleWrapper
            as="a"
            href="/sidequests"
            doodle="underline"
            className="home-work-more"
            onClick={(e) => {
              e.preventDefault();
              triggerNav(e, 'sidequests');
            }}
          >
            <span>See all Sidequests</span>
            <ArrowRight size={14} aria-hidden="true" />
          </DoodleWrapper>
        </ScrollBlurReveal>

        <div className="home-sq-grid">
          {SIDEQUEST_TILES.slice(0, 3).map((tile, idx) => (
            <motion.button
              key={tile.title}
              type="button"
              className="home-sq-card"
              style={{
                background: tile.bg,
                color: tile.color || '#ffffff',
              }}
              onClick={(e) => triggerNav(e, 'sidequests')}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1.4 : 1.4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="home-sq-card-title">{tile.title}</span>
              <span className="home-sq-card-sub">{tile.sub}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Quiet Editorial Mantra — Silent Mind & Peaceful Heart */}
      <section className="home-mantra-section" aria-label="Silent Mind — Peaceful Heart">
        <ScrollBlurReveal className="home-mantra-inner" distance={84} scaleFrom={0.95} endOffset={0.62}>
          <div className="mantra-showcase">
            {/* Line 1: Green rotating asterisk + Highlighted "Silent Mind" + Mind image */}
            <div className="mantra-row mantra-row-1">
              <motion.span
                className="mantra-spin-shape mantra-spin-green"
                aria-hidden="true"
                whileHover={{ scale: 1.18 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              >
                <svg viewBox="0 0 100 100" fill="none" className="mantra-asterisk-svg">
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M41.5 11.5 C41.5 8 44.5 6 50 6 C55.5 6 58.5 8 58.5 11.5 L55.2 50 L44.8 50 Z"
                      fill="currentColor"
                      transform={`rotate(${deg} 50 50)`}
                    />
                  ))}
                  <circle cx="50" cy="50" r="9.5" fill="currentColor" />
                </svg>
              </motion.span>

              <span className="mantra-highlight mantra-highlight-mind">
                <span className="mantra-highlight-text">Silent Mind</span>
              </span>

              <motion.span
                className="mantra-img-badge mantra-img-mind"
                whileHover={{ scale: 1.1, rotate: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              >
                <img
                  src="/assets/aistudio/a4d54e8658b4c19e5b080855e74ac525_4a711daf.jpg"
                  alt="Silent mind brain with green switch"
                  loading="lazy"
                />
              </motion.span>
            </div>

            {/* Line 2: Highlighted "Peaceful Heart" + Heart image + Orange rotating asterisk */}
            <div className="mantra-row mantra-row-2">
              <span className="mantra-highlight mantra-highlight-heart">
                <span className="mantra-highlight-text">Peaceful Heart</span>
              </span>

              <motion.span
                className="mantra-img-badge mantra-img-heart"
                whileHover={{ scale: 1.12, rotate: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              >
                <img
                  src="/assets/aistudio/d0eaeb9e37a3f9f54ac32508ea5fc7ed_7389e4a2.jpg"
                  alt="Peaceful glowing blue anatomical heart"
                  loading="lazy"
                />
              </motion.span>

              <motion.span
                className="mantra-spin-shape mantra-spin-orange"
                aria-hidden="true"
                whileHover={{ scale: 1.18 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              >
                <svg viewBox="0 0 100 100" fill="none" className="mantra-asterisk-svg">
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M41.5 11.5 C41.5 8 44.5 6 50 6 C55.5 6 58.5 8 58.5 11.5 L55.2 50 L44.8 50 Z"
                      fill="currentColor"
                      transform={`rotate(${deg} 50 50)`}
                    />
                  ))}
                  <circle cx="50" cy="50" r="9.5" fill="currentColor" />
                </svg>
              </motion.span>
            </div>
          </div>
        </ScrollBlurReveal>
      </section>
    </section>
  );
}
