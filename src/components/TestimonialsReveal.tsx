'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

/** Wraps the advisors section and reveals it on scroll. Content is visible without JS. */
export default function TestimonialsReveal({
  children,
}: {
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setReady(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="testimonials"
      className={`fa-lift${ready ? ' is-ready' : ''}${visible ? ' is-visible' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      {children}
    </section>
  );
}
