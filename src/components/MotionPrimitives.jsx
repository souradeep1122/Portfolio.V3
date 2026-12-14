import { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence, useReducedMotion } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MaskedWordmark({ text = 'SOURADEEP', className = '' }) {
  const prefersReduced = useReducedMotion();
  const letters = text.split('');

  return (
    <span className={`inline-flex overflow-hidden leading-[0.88] ${className}`} aria-label={text}>
      {letters.map((char, idx) => (
        <span key={idx} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={prefersReduced ? { y: '0%' } : { y: '108%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.72,
              delay: idx * 0.04,
              ease: EASE_EDITORIAL,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function CountUp({ target, suffix = '', duration = 1200 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      setCount(target);
      return;
    }
    let start = null;
    let rafId;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration, prefersReduced]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function WordSwap({ words = ['unforgettable', 'memorable'], interval = 2800, className = '' }) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval, prefersReduced]);

  return (
    <span className={`inline-flex relative overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: '65%' }}
          animate={{ opacity: 1, y: '0%' }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-65%' }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="inline-block italic font-serif-editorial text-[var(--color-accent)]"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
