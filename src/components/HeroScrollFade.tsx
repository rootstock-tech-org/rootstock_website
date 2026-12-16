'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Must match the sticky navbar's height (.rs-context-header). */
const HEADER_HEIGHT = 64;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Wraps the hero. As it scrolls away, its copy drifts up more slowly than
 * the page and fades out, and the background lags behind with a slight
 * zoom. Progress is written to --hf-p (0 at rest → 1 once scrolled past).
 */
export default function HeroScrollFade({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function update() {
      frame = 0;

      if (motionQuery.matches) {
        wrap!.style.setProperty('--hf-p', '0');
        return;
      }

      const rect = wrap!.getBoundingClientRect();
      const progress = clamp((HEADER_HEIGHT - rect.top) / Math.max(1, rect.height));
      wrap!.style.setProperty('--hf-p', progress.toFixed(4));
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motionQuery.addEventListener('change', schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motionQuery.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <div ref={wrapRef} className="hero-fade">
      {children}
    </div>
  );
}
