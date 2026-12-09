import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const NAME_CHARS = ['S', 'a', 'h', 'a', 'j'];

function findVisibleNavBrand() {
  const candidates = document.querySelectorAll('[data-sahaj-nav-brand]');
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return el;
    }
  }
  return null;
}

export default function IntroPreloader({ onComplete }) {
  const [done, setDone] = useState(false);
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const nameRef = useRef(null);
  const charsRef = useRef([]);
  const trackRef = useRef(null);
  const fillRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    document.body.classList.add('intro-locking');
    return () => {
      document.body.classList.remove('intro-locking');
    };
  }, []);

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDone(true);
      onCompleteRef.current?.();
      return undefined;
    }

    const rootEl = rootRef.current;
    const backdropEl = backdropRef.current;
    const nameEl = nameRef.current;
    const trackEl = trackRef.current;
    const fillEl = fillRef.current;
    const charEls = charsRef.current.filter(Boolean);

    if (!rootEl || !backdropEl || !nameEl || !trackEl || !fillEl) return undefined;

    let cancelled = false;
    let flightTween = null;

    const ctx = gsap.context(() => {
      gsap.set(charEls, { y: 26, opacity: 0 });
      gsap.set(fillEl, { scaleX: 0 });

      const tl = gsap.timeline();

      // 1. Staggered reveal of "Sahaj" in the center
      tl.to(charEls, {
        y: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.055,
        ease: 'power3.out',
      });

      // 2. Smooth left-to-right loader progress fill
      tl.to(
        fillEl,
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power2.inOut',
        },
        0.18
      );

      // 3. Fade out the progress track right before takeoff
      tl.to(
        trackEl,
        {
          opacity: 0,
          y: 8,
          duration: 0.24,
          ease: 'power2.in',
        },
        '+=0.08'
      );

      // 4. Measure live target in the top-center navbar and glide smoothly from center to top
      tl.add(() => {
        if (cancelled) return;

        const targetEl = findVisibleNavBrand();
        const fromRect = nameEl.getBoundingClientRect();

        let dx = 0;
        let dy = -(window.innerHeight / 2 - 27);
        let targetScale = 0.26;

        if (targetEl && fromRect.width > 0 && fromRect.height > 0) {
          const toRect = targetEl.getBoundingClientRect();
          dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
          dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
          targetScale = toRect.width / fromRect.width;
        }

        const flightTl = gsap.timeline({
          onComplete: () => {
            if (cancelled) return;
            document.body.classList.remove('intro-locking');
            onCompleteRef.current?.();
            setDone(true);
          },
        });

        flightTl.to(
          nameEl,
          {
            x: dx,
            y: dy,
            scale: targetScale,
            duration: 0.95,
            ease: 'expo.inOut',
            force3D: true,
          },
          0
        );

        flightTl.to(
          backdropEl,
          {
            opacity: 0,
            duration: 0.68,
            ease: 'power2.out',
          },
          0.18
        );

        flightTween = flightTl;
      });
    }, rootEl);

    return () => {
      cancelled = true;
      flightTween?.kill();
      ctx.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="intro-preloader"
      aria-label="Loading Sahaj portfolio"
    >
      <div ref={backdropRef} className="intro-backdrop" aria-hidden="true" />

      <div className="intro-center">
        <div ref={nameRef} className="intro-name" aria-hidden="true">
          {NAME_CHARS.map((ch, idx) => (
            <span
              key={idx}
              ref={(el) => {
                charsRef.current[idx] = el;
              }}
              className="intro-char"
            >
              {ch}
            </span>
          ))}
        </div>

        <div ref={trackRef} className="intro-progress-track">
          <div ref={fillRef} className="intro-progress-fill" />
        </div>
      </div>
    </div>
  );
}
