'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export type RailItem = {
  name: string;
  short: string;
  logo: string;
  sector: string;
  width: number;
  height: number;
};

const SPEED = 42;
const EAGER = 5;

export default function ClientsRail({ items }: { items: RailItem[] }) {
  const mqRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const mq = mqRef.current;
    const track = trackRef.current;
    const dotsEl = dotsRef.current;
    if (!mq || !track || !dotsEl) return;

    if (reduced) {
      track.style.transform = '';
      return;
    }

    const lis = Array.from(
      track.querySelectorAll<HTMLElement>('li')
    );
    const dots = Array.from(dotsEl.children) as HTMLElement[];

    let x = 0;
    let last = 0;
    let raf = 0;
    let hovered = false;
    let visible = true;

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;

      if (!hovered) {
        x += SPEED * (window.innerWidth <= 860 ? 0.8 : 1) * dt;
        const half = track.scrollWidth / 2;
        if (half > 0 && x >= half) x -= half;
      }

      // Read everything first, then write.
      const r = mq.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const rects = lis.map((li) => li.getBoundingClientRect());

      track.style.transform = `translate3d(${-x}px,0,0)`;

      let best = -1;
      let bestD = Infinity;
      lis.forEach((li, i) => {
        const b = rects[i];
        const d = Math.abs(b.left + b.width / 2 - cx);
        const k = Math.max(0, 1 - d / (b.width * 1.1));
        li.style.setProperty('--s', (0.9 + 0.2 * k).toFixed(3));
        li.style.setProperty(
          '--o',
          (0.78 + 0.22 * Math.min(1, k * 1.4)).toFixed(3)
        );
        li.style.setProperty(
          '--c',
          Math.max(0, (k - 0.45) / 0.55).toFixed(3)
        );
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      const idx = best % items.length;
      dots.forEach((d, i) => d.classList.toggle('on', i === idx));
    };

    const start = () => {
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const enter = () => (hovered = true);
    const leave = () => (hovered = false);
    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });

    mq.addEventListener('mouseenter', enter);
    mq.addEventListener('mouseleave', leave);
    mq.addEventListener('focusin', enter);
    mq.addEventListener('focusout', leave);
    document.addEventListener('visibilitychange', onVisibility);
    io.observe(mq);
    start();

    return () => {
      stop();
      io.disconnect();
      mq.removeEventListener('mouseenter', enter);
      mq.removeEventListener('mouseleave', leave);
      mq.removeEventListener('focusin', enter);
      mq.removeEventListener('focusout', leave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced, items.length]);

  return (
    <>
      <div className="clients-rail">
        <div className="clients-rail-in">
          <div
            ref={mqRef}
            className={`clients-mq${reduced ? ' is-static' : ''}`}
            tabIndex={reduced ? 0 : undefined}
          >
            <div ref={trackRef} className="clients-track">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  className={`clients-list${copy === 1 ? ' is-dup' : ''}`}
                  aria-hidden={copy === 1 ? true : undefined}
                  aria-label={
                    copy === 0
                      ? 'Clients and collaborators'
                      : undefined
                  }
                >
                  {items.map((c, i) => (
                    <li
                      key={c.name}
                      title={`${c.name} — ${c.sector}`}
                    >
                      <Image
                        className="clients-logo"
                        src={c.logo}
                        alt={copy === 0 ? c.name : ''}
                        width={c.width}
                        height={c.height}
                        style={{ width: c.width, height: c.height }}
                        loading={
                          copy === 0 && i < EAGER ? 'eager' : 'lazy'
                        }
                      />
                      <span className="clients-cap" aria-hidden="true">
                        {c.short}
                        <span>{c.sector}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={dotsRef} className="clients-count" aria-hidden="true">
        {items.map((c) => (
          <i key={c.name} />
        ))}
      </div>
    </>
  );
}
