import React, { useEffect, useRef } from 'react';

export default function WipeOverlay({ wipeState, onMidpoint, onComplete }) {
  const ovRef = useRef(null);
  const textRef = useRef(null);
  const onMidpointRef = useRef(onMidpoint);
  const onCompleteRef = useRef(onComplete);
  onMidpointRef.current = onMidpoint;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!wipeState) return;
    if (
      wipeState.mode === 'pixel' ||
      wipeState.mode === 'pixel-circle' ||
      wipeState.mode === 'pixel-gate' ||
      wipeState.mode === 'zigzag'
    ) {
      return;
    }

    const ov = ovRef.current;
    const ovt = textRef.current;
    if (!ov || !ovt) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      onMidpointRef.current?.();
      onCompleteRef.current?.();
      return;
    }

    const { x, y, label, mode = 'circle' } = wipeState;
    ovt.textContent = label;

    let cancelled = false;

    if (mode === 'slide-rtl') {
      ov.style.clipPath = 'none';
      ov.style.opacity = '1';

      const slideIn = ov.animate(
        [
          { transform: 'translate3d(100%, 0, 0)' },
          { transform: 'translate3d(0%, 0, 0)' },
        ],
        {
          duration: 420,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );

      const textIn = ovt.animate(
        [
          { opacity: 0, transform: 'translate3d(56px, 0, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        {
          duration: 360,
          delay: 90,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );

      slideIn.finished
        .then(() => {
          if (cancelled) return;
          onMidpointRef.current?.();
          return new Promise((res) => setTimeout(res, 150));
        })
        .then(() => {
          if (cancelled) return;
          ovt.animate(
            [
              { opacity: 1, transform: 'translate3d(0, 0, 0)' },
              { opacity: 0, transform: 'translate3d(-56px, 0, 0)' },
            ],
            {
              duration: 280,
              easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
              fill: 'forwards',
            }
          );
          return ov.animate(
            [
              { transform: 'translate3d(0%, 0, 0)' },
              { transform: 'translate3d(-100%, 0, 0)' },
            ],
            {
              duration: 440,
              easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
              fill: 'forwards',
            }
          ).finished;
        })
        .then(() => {
          if (cancelled) return;
          ov.getAnimations().forEach((a) => a.cancel());
          textIn.cancel();
          ovt.getAnimations().forEach((a) => a.cancel());
          ov.style.clipPath = '';
          ov.style.transform = '';
          ov.style.opacity = '';
          onCompleteRef.current?.();
        })
        .catch(() => {
          if (!cancelled) onCompleteRef.current?.();
        });

      return () => {
        cancelled = true;
        ov.getAnimations().forEach((a) => a.cancel());
        ovt.getAnimations().forEach((a) => a.cancel());
        ov.style.clipPath = '';
        ov.style.transform = '';
        ov.style.opacity = '';
      };
    }

    if (mode === 'zoom') {
      ov.style.clipPath = 'none';
      const fadeIn = ov.animate(
        [
          { opacity: 0, transform: 'scale(0.96)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        {
          duration: 320,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );

      const textZoomIn = ovt.animate(
        [
          { opacity: 0, transform: 'scale(0.76)' },
          { opacity: 1, transform: 'scale(1.02)' },
        ],
        {
          duration: 360,
          delay: 60,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        }
      );

      fadeIn.finished
        .then(() => {
          if (cancelled) return;
          onMidpointRef.current?.();
          return new Promise((res) => setTimeout(res, 180));
        })
        .then(() => {
          if (cancelled) return;
          ovt.animate(
            [
              { opacity: 1, transform: 'scale(1.02)' },
              { opacity: 0, transform: 'scale(1.32)' },
            ],
            {
              duration: 340,
              easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
              fill: 'forwards',
            }
          );
          return ov.animate(
            [
              { opacity: 1, transform: 'scale(1)' },
              { opacity: 0, transform: 'scale(1.06)' },
            ],
            {
              duration: 380,
              easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
              fill: 'forwards',
            }
          ).finished;
        })
        .then(() => {
          if (cancelled) return;
          ov.getAnimations().forEach((a) => a.cancel());
          textZoomIn.cancel();
          ovt.getAnimations().forEach((a) => a.cancel());
          ov.style.clipPath = '';
          onCompleteRef.current?.();
        })
        .catch(() => {
          if (!cancelled) onCompleteRef.current?.();
        });

      return () => {
        cancelled = true;
        ov.getAnimations().forEach((a) => a.cancel());
        ovt.getAnimations().forEach((a) => a.cancel());
        ov.style.clipPath = '';
        ov.style.opacity = '';
      };
    }

    // Circular wipe (fallback)
    const r = (v) => `circle(${v}% at ${x}px ${y}px)`;
    ov.style.opacity = '1';
    ov.style.transform = 'none';

    const openAnim = ov.animate([{ clipPath: r(0) }, { clipPath: r(150) }], {
      duration: 560,
      easing: 'cubic-bezier(.7,0,.2,1)',
      fill: 'forwards',
    });

    const textIn = ovt.animate(
      [
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 360, delay: 240, fill: 'forwards' }
    );

    openAnim.finished
      .then(() => {
        if (cancelled) return;
        onMidpointRef.current?.();
        return new Promise((res) => setTimeout(res, 200));
      })
      .then(() => {
        if (cancelled) return;
        ovt.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 180,
          fill: 'forwards',
        });
        return ov.animate([{ clipPath: r(150) }, { clipPath: r(0) }], {
          duration: 600,
          easing: 'cubic-bezier(.7,0,.2,1)',
          fill: 'forwards',
        }).finished;
      })
      .then(() => {
        if (cancelled) return;
        ov.getAnimations().forEach((a) => a.cancel());
        textIn.cancel();
        ovt.getAnimations().forEach((a) => a.cancel());
        ov.style.clipPath = '';
        onCompleteRef.current?.();
      })
      .catch(() => {
        if (!cancelled) onCompleteRef.current?.();
      });

    return () => {
      cancelled = true;
      ov.getAnimations().forEach((a) => a.cancel());
      ovt.getAnimations().forEach((a) => a.cancel());
      ov.style.clipPath = '';
      ov.style.opacity = '';
    };
  }, [wipeState]);

  if (
    !wipeState ||
    wipeState.mode === 'pixel' ||
    wipeState.mode === 'pixel-circle' ||
    wipeState.mode === 'pixel-gate' ||
    wipeState.mode === 'zigzag'
  ) {
    return null;
  }

  const variantClass =
    wipeState?.variant === 'light'
      ? 'light-wipe'
      : wipeState?.variant === 'dark'
        ? 'dark-wipe'
        : '';

  const modeClass =
    wipeState?.mode === 'zoom'
      ? 'zoom-mode'
      : wipeState?.mode === 'slide-rtl'
        ? 'slide-rtl-mode'
        : '';

  return (
    <div id="ov" ref={ovRef} className={`${variantClass} ${modeClass}`} aria-hidden="true">
      <b ref={textRef} />
    </div>
  );
}
