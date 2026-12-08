import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const NAME_CHARS = ['S', 'a', 'h', 'a', 'j'];

export default function IntroPreloader({ onComplete }) {
  const [stage, setStage] = useState('loading'); // loading | zooming | done
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setStage('done');
      onCompleteRef.current?.();
      return;
    }

    const zoomTimer = setTimeout(() => setStage('zooming'), 1550);
    const doneTimer = setTimeout(() => {
      setStage('done');
      onCompleteRef.current?.();
    }, 2350);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (stage === 'done') return null;

  const isZooming = stage === 'zooming';

  return (
    <motion.div
      className="intro-preloader"
      aria-label="Loading Sahaj portfolio"
      initial={{ opacity: 1 }}
      animate={{ opacity: isZooming ? 0 : 1 }}
      transition={{ duration: 0.65, delay: isZooming ? 0.15 : 0, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="intro-center"
        initial={{ scale: 1, opacity: 1 }}
        animate={
          isZooming
            ? { scale: 16, opacity: 0 }
            : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="intro-name" aria-hidden="true">
          {NAME_CHARS.map((ch, idx) => (
            <motion.span
              key={idx}
              className="intro-char"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 170,
                damping: 18,
                delay: 0.08 + idx * 0.06,
              }}
            >
              {ch}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="intro-progress-track"
          initial={{ opacity: 1 }}
          animate={{ opacity: isZooming ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="intro-progress-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
