import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

export default function ScrollBlurReveal({
  children,
  className = '',
  distance = 72,
  scaleFrom = 0.965,
  blurFrom = 7,
  startOffset = 0.98,
  endOffset = 0.58,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${startOffset}`, `start ${endOffset}`],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 20,
    mass: 0.72,
  });

  const opacity = useTransform(smoothProgress, [0, 0.75, 1], [0, 0.92, 1]);
  const y = useTransform(smoothProgress, [0, 1], [distance, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [scaleFrom, 1]);
  const filter = useTransform(
    smoothProgress,
    [0, 0.85, 1],
    [`blur(${blurFrom}px)`, 'blur(1px)', 'blur(0px)']
  );

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        opacity,
        y,
        scale,
        filter,
        willChange: 'transform, opacity, filter',
      }}
    >
      {children}
    </motion.div>
  );
}
