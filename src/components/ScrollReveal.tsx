'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Reveals [data-reveal] elements once as they scroll into view; styles live in app/motion.css.
// Also picks up elements added after the first pass (hot reload, client-side re-renders),
// so nothing is left hidden by the .reveal-ready rules.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const SELECTOR = '[data-reveal]:not(.is-revealed)';
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(el => el.classList.add('is-revealed'));
      return;
    }
    document.documentElement.classList.add('reveal-ready');
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0 });
    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(el => {
        if (observed.has(el)) return;
        observed.add(el);
        observer.observe(el);
      });
    };
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, [pathname]);

  return null;
}
