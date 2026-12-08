import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollBlurReveal({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.96', 'start 0.66'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const filter = useTransform(scrollYProgress, [0, 1], ['blur(9px)', 'blur(0px)']);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ opacity, y, filter, willChange: 'transform, opacity, filter' }}
    >
      {children}
    </motion.div>
  );
}

