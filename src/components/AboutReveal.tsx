'use client';

import { useEffect } from 'react';

/**
 * Progressive-enhancement scroll reveal. Content is fully visible without
 * JS; once mounted this adds `rv-ready` to the page and fades in every
 * `.rv` element as it enters the viewport. Skipped for reduced motion.
 */
export default function AboutReveal() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>('.about-page');
    if (!page) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const items = Array.from(
      page.querySelectorAll<HTMLElement>('.rv')
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    page.classList.add('rv-ready');
    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      page.classList.remove('rv-ready');
    };
  }, []);

  return null;
}
