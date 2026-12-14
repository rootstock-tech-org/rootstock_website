'use client';

import { useEffect, useRef, useState } from 'react';
import '../app/moments-trail.css';

const PHOTO_COUNT = 6;
const CAPTIONS: string[] = [
  'caption for 1.jpeg',
  'caption for 2.jpeg',
  'caption for 3.jpeg',
  'caption for 4.jpeg',
  'caption for 5.jpeg',
  'caption for 6.jpeg',
];

const PHOTOS = Array.from({ length: PHOTO_COUNT }, (_, i) => ({
  src: `/hero/${i + 1}.jpeg`,
  caption: CAPTIONS[i] ?? '',
}));

const MAX_CARDS = 9;
const IDLE_MS = 1600;
const SMALL_WIDTH = 860;

// [xFraction, yFraction, rotationDeg]
const STATIC_DESKTOP: [number, number, number][] = [
  [0.1, 0.2, -5],
  [0.9, 0.18, 4],
  [0.08, 0.78, 3],
  [0.92, 0.8, -4],
  [0.27, 0.9, -2],
  [0.73, 0.92, 2],
];
const STATIC_SMALL: [number, number, number][] = [
  [0.2, 0.12, -5],
  [0.8, 0.1, 4],
  [0.22, 0.9, 3],
  [0.8, 0.9, -4],
];

type Card = {
  id: number;
  src: string;
  caption: string;
  x: number;
  y: number;
  rot: number;
};

function CardView({
  card,
  onEnd,
}: {
  card: Card;
  onEnd?: (id: number) => void;
}) {
  return (
    <figure
      className={`moments-card${onEnd ? '' : ' moments-card-static'}`}
      style={
        {
          '--x': `${card.x}px`,
          '--y': `${card.y}px`,
          '--r': `${card.rot}deg`,
        } as React.CSSProperties
      }
      onAnimationEnd={onEnd ? () => onEnd(card.id) : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={card.src} alt="" draggable={false} />
      <figcaption>{card.caption}</figcaption>
    </figure>
  );
}

export default function MomentsTrail() {
  const layerRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [reduced, setReduced] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Preload photos once
  useEffect(() => {
    PHOTOS.forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, []);

  // Reduced-motion preference (live)
  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // Hero size (used for static positions)
  useEffect(() => {
    const hero = layerRef.current?.closest('.home-hero');
    if (!hero) return;
    const measure = () =>
      setSize({ w: hero.clientWidth, h: hero.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    return () => ro.disconnect();
  }, []);

  // Trail + ghost cursor
  useEffect(() => {
    if (reduced) {
      setCards([]);
      return;
    }
    const layer = layerRef.current;
    const ghost = ghostRef.current;
    const hero = layer?.closest<HTMLElement>('.home-hero');
    if (!layer || !ghost || !hero) return;

    let nextId = 0;
    let photoIndex = 0;
    let last: { x: number; y: number } | null = null;
    let lastMove = performance.now();
    let ghostStart = 0;
    let ghostOn = false;
    let visible = true;
    let raf = 0;

    const spawn = (x: number, y: number) => {
      const threshold =
        hero.clientWidth <= SMALL_WIDTH ? 95 : 120;
      if (
        last &&
        Math.hypot(x - last.x, y - last.y) < threshold
      ) {
        return;
      }
      last = { x, y };
      const photo = PHOTOS[photoIndex % PHOTOS.length];
      photoIndex += 1;
      const card: Card = {
        id: nextId++,
        src: photo.src,
        caption: photo.caption,
        x,
        y,
        rot: Math.random() * 12 - 6,
      };
      setCards((prev) => [...prev, card].slice(-MAX_CARDS));
    };

    const setGhost = (on: boolean) => {
      ghostOn = on;
      ghost.classList.toggle('is-active', on);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      lastMove = performance.now();
      if (ghostOn) setGhost(false);
      const rect = hero.getBoundingClientRect();
      spawn(e.clientX - rect.left, e.clientY - rect.top);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - lastMove < IDLE_MS) return;
      if (!ghostOn) {
        ghostStart = now;
        setGhost(true);
      }
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const a = (now - ghostStart) / 2300;
      const x = W / 2 + W * 0.4 * Math.cos(a);
      const y =
        H / 2 +
        H * 0.36 * 0.9 * Math.sin(2 * a) +
        H * 0.04 * Math.sin(a);
      ghost.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      spawn(x, y);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        lastMove = performance.now();
        start();
      } else {
        stop();
      }
    });

    hero.addEventListener('pointermove', onMove);
    document.addEventListener('visibilitychange', onVisibility);
    io.observe(hero);
    start();

    return () => {
      stop();
      io.disconnect();
      hero.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduced]);

  const removeCard = (id: number) =>
    setCards((prev) => prev.filter((c) => c.id !== id));

  const staticCards: Card[] = reduced
    ? (size.w <= SMALL_WIDTH ? STATIC_SMALL : STATIC_DESKTOP).map(
        ([fx, fy, rot], i) => ({
          id: i,
          src: PHOTOS[i % PHOTOS.length].src,
          caption: PHOTOS[i % PHOTOS.length].caption,
          x: fx * size.w,
          y: fy * size.h,
          rot,
        })
      )
    : [];

  return (
    <div ref={layerRef} className="moments-layer" aria-hidden="true">
      {reduced
        ? staticCards.map((c) => <CardView key={c.id} card={c} />)
        : cards.map((c) => (
            <CardView key={c.id} card={c} onEnd={removeCard} />
          ))}
      <div ref={ghostRef} className="moments-ghost" />
    </div>
  );
}
