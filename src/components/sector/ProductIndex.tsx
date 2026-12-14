'use client';

import { useEffect, useRef, useState } from 'react';

type Item = { id: string; label: string };

const OFFSET = 64 + 54 + 24; // header + index bar + breathing room

/** Sticky product index: pill links that smooth-scroll and track the visible product. */
export default function ProductIndex({
  label,
  items,
}: {
  label: string;
  items: Item[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = items
      .map((i) => document.getElementById(i.id))
      .filter((t): t is HTMLElement => t !== null);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items]);

  // Keep the highlighted pill visible inside the horizontally scrolling row.
  useEffect(() => {
    const row = rowRef.current;
    const pill = row?.querySelector<HTMLElement>('a.on');
    if (!row || !pill) return;
    const target =
      pill.offsetLeft - row.clientWidth / 2 + pill.offsetWidth / 2;
    row.scrollTo({ left: target, behavior: 'auto' });
  }, [active]);

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - OFFSET,
      behavior: reduced ? 'auto' : 'smooth',
    });
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav className="sp-pindex" aria-label={`${label} products`}>
      <div className="sp-wrap sp-pindex-row" ref={rowRef}>
        <b>{label}</b>
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? 'on' : undefined}
            aria-current={active === item.id ? 'true' : undefined}
            onClick={(e) => jump(e, item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
