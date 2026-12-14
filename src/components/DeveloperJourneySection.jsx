import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_STEPS = [
  {
    num: '01',
    line1: 'FRONTEND',
    line2: 'DEVELOPMENT',
    desc: 'Creating interactive and responsive web experiences.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    pocket: 'right',
    doodleId: 'frontend',
    triggerProgress: 0.08,
  },
  {
    num: '02',
    line1: 'BACKEND',
    line2: 'ENGINEERING',
    desc: 'Building application logic and connecting systems.',
    tags: ['Java', 'APIs', 'Backend Logic'],
    pocket: 'left',
    doodleId: 'backend',
    triggerProgress: 0.24,
    featuredMicro: true,
  },
  {
    num: '03',
    line1: 'DATABASE',
    line2: 'DESIGN',
    desc: 'Organizing data and designing efficient databases.',
    tags: ['MySQL', 'SQL', 'DBMS'],
    pocket: 'right',
    doodleId: 'database',
    triggerProgress: 0.41,
  },
  {
    num: '04',
    line1: 'AI &',
    line2: 'AUTOMATION',
    desc: 'Exploring intelligent tools and automation workflows.',
    tags: ['AI', 'Automation', 'Experiments'],
    pocket: 'left',
    doodleId: 'ai',
    triggerProgress: 0.57,
  },
  {
    num: '05',
    line1: 'PROBLEM',
    line2: 'SOLVING',
    desc: 'Turning complex problems into simple solutions.',
    tags: ['DSA', 'Algorithms', 'Logic'],
    pocket: 'right',
    doodleId: 'problem',
    triggerProgress: 0.73,
  },
  {
    num: '06',
    line1: 'BUILD &',
    line2: 'DEPLOY',
    desc: 'Turning ideas into working digital products.',
    tags: ['GitHub', 'Vercel', 'Projects'],
    pocket: 'left',
    doodleId: 'deploy',
    triggerProgress: 0.88,
  },
];

// Wide sweeping S-curve ribbon (Desktop: 1000 x 2460)
const DESKTOP_RIBBON_PATH = [
  'M 1040 36',
  'C 660 66, 150 110, 150 260',
  'C 150 436, 850 456, 850 650',
  'C 850 842, 150 852, 150 1040',
  'C 150 1232, 850 1242, 850 1430',
  'C 850 1622, 150 1632, 150 1820',
  'C 150 2012, 850 2016, 850 2200',
  'C 850 2368, 420 2412, -40 2448',
].join(' ');

// Wide sweeping S-curve ribbon (Mobile: 420 x 2280)
const MOBILE_RIBBON_PATH = [
  'M 445 26',
  'C 272 54, 58 102, 58 240',
  'C 58 406, 362 426, 362 610',
  'C 362 794, 58 806, 58 980',
  'C 58 1164, 362 1176, 362 1350',
  'C 362 1534, 58 1546, 58 1720',
  'C 58 1900, 362 1906, 362 2080',
  'C 362 2216, 185 2248, -28 2272',
].join(' ');

// Playful rising geometric micro-shapes that pop up when the scribble reaches a point
function MicroShapesBurst({ featured = false }) {
  return (
    <span
      className={`dj-micro-burst ${featured ? 'dj-micro-burst--featured' : ''}`}
      aria-hidden="true"
    >
      {/* 4-point orange sparkle star */}
      <svg viewBox="0 0 24 24" className="dj-micro-shape dj-shape-star">
        <path
          d="M12 1 L14.8 9.2 L23 12 L14.8 14.8 L12 23 L9.2 14.8 L1 12 L9.2 9.2 Z"
          fill="var(--dj-orange)"
        />
      </svg>

      {/* Hollow dark-ink ring */}
      <svg viewBox="0 0 20 20" className="dj-micro-shape dj-shape-ring">
        <circle
          cx="10"
          cy="10"
          r="6.5"
          fill="none"
          stroke="var(--dj-head-ink)"
          strokeWidth="2.6"
        />
      </svg>

      {/* Soft peach / orange tilted diamond */}
      <svg viewBox="0 0 18 18" className="dj-micro-shape dj-shape-diamond">
        <rect
          x="4"
          y="4"
          width="10"
          height="10"
          rx="2"
          transform="rotate(45 9 9)"
          fill="var(--dj-trail)"
          stroke="var(--dj-orange)"
          strokeWidth="2"
        />
      </svg>

      {featured && (
        <>
          {/* Extra rising plus mark & mini triangle for point 2 signature celebration */}
          <svg viewBox="0 0 20 20" className="dj-micro-shape dj-shape-plus">
            <path
              d="M10 3 V17 M3 10 H17"
              stroke="var(--dj-orange)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <svg viewBox="0 0 20 20" className="dj-micro-shape dj-shape-tri">
            <polygon
              points="10,2 18,17 2,17"
              fill="var(--dj-orange)"
              stroke="var(--dj-head-ink)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          <svg viewBox="0 0 16 16" className="dj-micro-shape dj-shape-dot">
            <circle cx="8" cy="8" r="5" fill="var(--dj-head-ink)" />
          </svg>
        </>
      )}
    </span>
  );
}

// Hand-drawn Two26-style stickers: soft peach sticker halo + vivid orange fill + crisp black ink outline
function JourneySticker({ id }) {
  switch (id) {
    case 'frontend':
      return (
        <svg viewBox="0 0 96 84" className="dj-sticker-svg" aria-hidden="true">
          <rect x="8" y="8" width="80" height="62" rx="14" className="dj-sticker-halo" />
          <rect
            x="14"
            y="14"
            width="68"
            height="48"
            rx="6"
            fill="var(--dj-orange)"
            stroke="var(--dj-ink-outline)"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <rect
            x="14"
            y="14"
            width="68"
            height="13"
            rx="5"
            fill="var(--dj-sticker-cream)"
            stroke="var(--dj-ink-outline)"
            strokeWidth="2.6"
          />
          <circle cx="22" cy="20.5" r="2.1" fill="var(--dj-ink-outline)" />
          <circle cx="29" cy="20.5" r="2.1" fill="var(--dj-ink-outline)" />
          <circle cx="36" cy="20.5" r="2.1" fill="var(--dj-ink-outline)" />
          <rect
            x="22"
            y="34"
            width="24"
            height="18"
            rx="2.5"
            fill="var(--dj-sticker-cream)"
            stroke="var(--dj-ink-outline)"
            strokeWidth="2.4"
          />
          <line x1="53" y1="38" x2="73" y2="38" stroke="var(--dj-sticker-cream)" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="53" y1="46" x2="68" y2="46" stroke="var(--dj-sticker-cream)" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M27 45 L15 58 L22 59 L25 69 L30 67 L27 57 L34 55 Z"
            fill="var(--dj-sticker-cream)"
            stroke="var(--dj-ink-outline)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'backend':
      return (
        <svg viewBox="0 0 92 88" className="dj-sticker-svg" aria-hidden="true">
          <g transform="rotate(8 46 44)">
            <path
              d="M22 14 L64 16 L76 32 L68 72 L24 68 L14 52 Z"
              className="dj-sticker-halo"
              strokeWidth="12"
              strokeLinejoin="round"
            />
            <polygon
              points="18,20 56,22 50,62 14,58"
              fill="var(--dj-orange)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <polygon
              points="56,22 72,34 66,70 50,62"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <polygon
              points="14,58 50,62 66,70 28,67"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <text
              x="35"
              y="47"
              textAnchor="middle"
              fill="var(--dj-ink-outline)"
              fontFamily="Barlow Condensed, sans-serif"
              fontWeight="800"
              fontSize="24"
            >
              {'{}'}
            </text>
            <text
              x="61"
              y="52"
              textAnchor="middle"
              fill="var(--dj-ink-outline)"
              fontFamily="Barlow Condensed, sans-serif"
              fontWeight="800"
              fontSize="16"
            >
              API
            </text>
          </g>
        </svg>
      );

    case 'database':
      return (
        <svg viewBox="0 0 94 88" className="dj-sticker-svg" aria-hidden="true">
          <g transform="rotate(-7 47 44)">
            <rect x="16" y="10" width="62" height="68" rx="18" className="dj-sticker-halo" />
            <path
              d="M22 25 V62 C22 70, 72 70, 72 62 V25"
              fill="var(--dj-orange)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <ellipse
              cx="47"
              cy="25"
              rx="25"
              ry="9.5"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.8"
            />
            <path
              d="M22 39 C22 47, 72 47, 72 39"
              fill="none"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.6"
            />
            <path
              d="M22 52 C22 60, 72 60, 72 52"
              fill="none"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.6"
            />
            <circle cx="33" cy="33" r="2.2" fill="var(--dj-sticker-cream)" />
            <circle cx="33" cy="46" r="2.2" fill="var(--dj-sticker-cream)" />
            <circle cx="33" cy="59" r="2.2" fill="var(--dj-sticker-cream)" />
          </g>
        </svg>
      );

    case 'ai':
      return (
        <svg viewBox="0 0 96 86" className="dj-sticker-svg" aria-hidden="true">
          <g transform="rotate(10 48 43)">
            <circle cx="46" cy="42" r="32" className="dj-sticker-halo" />
            <path
              d="M44 56 C24 56, 20 34, 34 26 C46 19, 62 28, 58 42 C55 52, 42 52, 38 44 C35 38, 42 32, 49 35"
              fill="none"
              stroke="var(--dj-orange)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M44 56 C24 56, 20 34, 34 26 C46 19, 62 28, 58 42 C55 52, 42 52, 38 44"
              fill="none"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="36"
              y="58"
              width="20"
              height="12"
              rx="4"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.6"
            />
            <line x1="39" y1="64" x2="53" y2="64" stroke="var(--dj-ink-outline)" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M72 18 L74 24 L80 26 L74 28 L72 34 L70 28 L64 26 L70 24 Z"
              fill="var(--dj-ink-outline)"
            />
            <circle cx="21" cy="20" r="2.6" fill="var(--dj-ink-outline)" />
          </g>
        </svg>
      );

    case 'problem':
      return (
        <svg viewBox="0 0 96 84" className="dj-sticker-svg" aria-hidden="true">
          <g transform="rotate(-10 48 42)">
            <rect x="8" y="8" width="80" height="66" rx="14" className="dj-sticker-halo" />
            <rect
              x="14"
              y="14"
              width="66"
              height="52"
              rx="7"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.8"
            />
            <path
              d="M14 48 C30 34, 52 38, 80 26 V59 C80 63, 77 66, 73 66 H21 C17 66, 14 63, 14 59 Z"
              fill="var(--dj-orange)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="33" cy="28" r="6" fill="var(--dj-orange)" stroke="var(--dj-ink-outline)" strokeWidth="2.2" />
            <path
              d="M33 17 V20 M33 36 V39 M22 28 H25 M41 28 H44 M25 21 L27 23 M39 33 L41 35 M41 21 L39 23 M27 33 L25 35"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M66 36 L86 46 L82 53 L62 43 L59 37 Z"
              fill="var(--dj-ink-outline)"
            />
          </g>
        </svg>
      );

    case 'deploy':
    default:
      return (
        <svg viewBox="0 0 94 90" className="dj-sticker-svg" aria-hidden="true">
          <g transform="rotate(24 47 45)">
            <ellipse cx="47" cy="46" rx="28" ry="34" className="dj-sticker-halo" />
            <path
              d="M47 12 C58 24, 60 44, 58 60 H36 C34 44, 36 24, 47 12 Z"
              fill="var(--dj-orange)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="47" cy="36" r="6.5" fill="var(--dj-sticker-cream)" stroke="var(--dj-ink-outline)" strokeWidth="2.6" />
            <path
              d="M36 47 L23 59 L36 59 Z"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M58 47 L71 59 L58 59 Z"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M41 62 C40 71, 47 79, 47 79 C47 79, 54 71, 53 62 Z"
              fill="var(--dj-sticker-cream)"
              stroke="var(--dj-ink-outline)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );
  }
}

export default function DeveloperJourneySection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const desktopPathRef = useRef(null);
  const mobilePathRef = useRef(null);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !trackEl) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      if (!prefersReduced) {
        gsap.from('.dj-header-item', {
          y: 28,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 84%',
            once: true,
          },
        });
      }

      const setupRibbonAndMicros = (pathEl, triggerStart) => {
        if (!pathEl) return;
        const length = pathEl.getTotalLength();
        if (!length) return;

        const stepEls = gsap.utils.toArray('.dj-step', trackEl);

        if (prefersReduced) {
          gsap.set(pathEl, {
            strokeDasharray: length,
            strokeDashoffset: 0,
          });
          stepEls.forEach((stepEl) => stepEl.classList.add('is-reached'));
          return;
        }

        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        // Build a choreographed micro-animation timeline for each milestone point
        const stepTimelines = stepEls.map((stepEl) => {
          const isRightPocket = stepEl.dataset.pocket === 'right';
          const isFeatured = stepEl.dataset.featured === 'true';
          const numEl = stepEl.querySelector('.dj-step-num');
          const line1Inner = stepEl.querySelector('.dj-line-reveal-1');
          const line2Inner = stepEl.querySelector('.dj-line-reveal-2');
          const highlighterBars = stepEl.querySelectorAll('.dj-highlighter-bar');
          const descEl = stepEl.querySelector('.dj-step-desc');
          const tagEls = stepEl.querySelectorAll('.dj-tag-word');
          const stickerEl = stepEl.querySelector('.dj-sticker');
          const shapeEls = stepEl.querySelectorAll('.dj-micro-shape');

          const tl = gsap.timeline({ paused: true });

          // 1. Number pops in crisp
          if (numEl) {
            tl.fromTo(
              numEl,
              { opacity: 0, y: 12, scale: 0.85 },
              { opacity: 0.72, y: 0, scale: 1, duration: 0.36, ease: 'power3.out' },
              0
            );
          }

          // 2. Kinetic masked text reveal (Line 1 & Line 2 glide upward cleanly)
          if (line1Inner) {
            tl.fromTo(
              line1Inner,
              { yPercent: 108, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.56, ease: 'power4.out' },
              0.04
            );
          }

          if (line2Inner) {
            tl.fromTo(
              line2Inner,
              { yPercent: 108, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.58, ease: 'power4.out' },
              0.12
            );
          }

          // 3. Highlighter brush sweep behind the text as scribble arrives
          if (highlighterBars.length) {
            tl.fromTo(
              highlighterBars,
              { scaleX: 0, opacity: 0.4 },
              {
                scaleX: 1,
                opacity: 1,
                duration: isFeatured ? 0.64 : 0.52,
                stagger: 0.12,
                ease: 'power3.out',
                transformOrigin: 'left center',
              },
              isFeatured ? 0.18 : 0.22
            );
          }

          // 4. Sticker elastic bounce & playful tilt
          if (stickerEl) {
            tl.fromTo(
              stickerEl,
              { opacity: 0, scale: 0.36, rotate: isRightPocket ? -24 : 24, y: 16 },
              {
                opacity: 1,
                scale: 1,
                rotate: isRightPocket ? 6 : -6,
                y: 0,
                duration: 0.84,
                ease: 'elastic.out(1, 0.58)',
              },
              0.14
            );
          }

          // 5. Rising micro-shapes burst upward around the point (extra rich on point 2!)
          if (shapeEls.length) {
            tl.fromTo(
              shapeEls,
              {
                opacity: 0,
                scale: 0,
                y: 26,
                rotate: -35,
              },
              {
                opacity: 1,
                scale: 1,
                y: (i) => (isFeatured ? -14 - (i % 3) * 10 : -8 - (i % 2) * 8),
                rotate: (i) => (i % 2 === 0 ? 18 : -16),
                duration: isFeatured ? 0.78 : 0.64,
                stagger: isFeatured ? 0.065 : 0.08,
                ease: 'back.out(2.3)',
              },
              isFeatured ? 0.16 : 0.2
            );
          }

          // 6. Description glide + staggered stack tags ripple
          if (descEl) {
            tl.fromTo(
              descEl,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out' },
              0.26
            );
          }

          if (tagEls.length) {
            tl.fromTo(
              tagEls,
              { opacity: 0, y: 10 },
              {
                opacity: 1,
                y: 0,
                duration: 0.38,
                stagger: 0.06,
                ease: 'power2.out',
              },
              0.32
            );
          }

          tl.progress(0).pause();

          return {
            stepEl,
            tl,
            reached: false,
            threshold: Number(stepEl.dataset.progress || 0),
          };
        });

        // Smooth continuous orange ribbon drawing synced with milestone micro-animations
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: trackEl,
            start: triggerStart,
            end: 'bottom 76%',
            scrub: 1.05,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              stepTimelines.forEach((item) => {
                if (p >= item.threshold && !item.reached) {
                  item.reached = true;
                  item.stepEl.classList.add('is-reached');
                  item.tl.play();
                } else if (p < item.threshold - 0.03 && item.reached) {
                  item.reached = false;
                  item.stepEl.classList.remove('is-reached');
                  item.tl.reverse();
                }
              });
            },
          },
        });
      };

      mm.add('(min-width: 768px)', () => {
        setupRibbonAndMicros(desktopPathRef.current, 'top 74%');
      });

      mm.add('(max-width: 767px)', () => {
        setupRibbonAndMicros(mobilePathRef.current, 'top 76%');
      });
    }, sectionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="dj-section"
      aria-labelledby="dj-heading"
    >
      <header className="dj-header">
        <h2 id="dj-heading" className="dj-title dj-header-item">
          How I Build
        </h2>
      </header>

      <div ref={trackRef} className="dj-track">
        <svg
          className="dj-svg dj-svg-desktop"
          viewBox="0 0 1000 2460"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={DESKTOP_RIBBON_PATH}
            className="dj-path-trail"
            vectorEffect="non-scaling-stroke"
          />
          <path
            ref={desktopPathRef}
            d={DESKTOP_RIBBON_PATH}
            className="dj-path-active"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <svg
          className="dj-svg dj-svg-mobile"
          viewBox="0 0 420 2280"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={MOBILE_RIBBON_PATH}
            className="dj-path-trail"
            vectorEffect="non-scaling-stroke"
          />
          <path
            ref={mobilePathRef}
            d={MOBILE_RIBBON_PATH}
            className="dj-path-active"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="dj-steps">
          {JOURNEY_STEPS.map((step) => (
            <li
              key={step.num}
              className={`dj-step dj-step--pocket-${step.pocket} ${
                step.featuredMicro ? 'dj-step--featured' : ''
              }`}
              data-pocket={step.pocket}
              data-progress={step.triggerProgress}
              data-featured={step.featuredMicro ? 'true' : 'false'}
            >
              <div className="dj-step-content">
                <span className="dj-step-num">{step.num}.</span>

                <div className="dj-step-headline">
                  <div className="dj-headline-row1">
                    <h3 className="dj-step-title-line1">
                      <span className="dj-reveal-mask">
                        <span className="dj-line-reveal-1 dj-highlight-wrap">
                          {step.featuredMicro && (
                            <span
                              className="dj-highlighter-bar dj-highlighter-bar--primary"
                              aria-hidden="true"
                            />
                          )}
                          <span className="dj-highlight-text">{step.line1}</span>
                        </span>
                      </span>
                    </h3>

                    <span className="dj-sticker-anchor">
                      <span className="dj-sticker" aria-hidden="true">
                        <JourneySticker id={step.doodleId} />
                      </span>
                      <MicroShapesBurst featured={Boolean(step.featuredMicro)} />
                    </span>
                  </div>

                  <div className="dj-step-title-line2" aria-hidden="true">
                    <span className="dj-reveal-mask">
                      <span className="dj-line-reveal-2 dj-highlight-wrap">
                        <span
                          className={`dj-highlighter-bar ${
                            step.featuredMicro ? 'dj-highlighter-bar--secondary' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span className="dj-highlight-text">{step.line2}</span>
                      </span>
                    </span>
                  </div>

                  <span className="dj-sr-only">
                    {step.line1} {step.line2}
                  </span>
                </div>

                <p className="dj-step-desc">{step.desc}</p>

                <p className="dj-step-tags">
                  {step.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      <span className="dj-tag-word">{tag}</span>
                      {idx < step.tags.length - 1 && (
                        <span className="dj-tag-sep" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
