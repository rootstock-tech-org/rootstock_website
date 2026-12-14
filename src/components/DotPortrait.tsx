'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import '../app/dot-portrait.css';

const PHOTOS = [
  { src: '/hero/nachi-robo.jpg' },
  { src: '/hero/human-robo.jpg' },
  { src: '/hero/rashmi-maam.jpg' },
  { src: '/hero/smart-library.jpg' },
  { src: '/hero/avsar.jpeg' },
];

const PALETTE = [
  '#d3e6d7',
  '#a9cdb2',
  '#6fa57f',
  '#3b7752',
  '#1f4a31',
  '#193c29',
];
const BASE_R = 0.85;
const ADVANCE_MS = 6500;
const MOBILE_MAX = 860;
const LENS_R = 78;

type Loaded = { src: string; img: HTMLImageElement };

type Engine = { setPhoto: (i: number) => void };

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function DotPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const indexRef = useRef(0);
  const [photos, setPhotos] = useState<Loaded[]>([]);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  indexRef.current = index;

  // Load + decode every photo; skip failures
  useEffect(() => {
    let cancelled = false;
    Promise.all(
      PHOTOS.map(
        (p) =>
          new Promise<Loaded | null>((resolve) => {
            const img = new Image();
            img.src = p.src;
            img
              .decode()
              .then(() => resolve({ ...p, img }))
              .catch(() => resolve(null));
          })
      )
    ).then((list) => {
      if (!cancelled) {
        setPhotos(list.filter((p): p is Loaded => p !== null));
      }
    });
    return () => {
      cancelled = true;
    };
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

  // Auto-advance (restarts whenever the index changes)
  useEffect(() => {
    if (reduced || photos.length < 2) return;
    const t = window.setTimeout(
      () => setIndex((i) => (i + 1) % photos.length),
      ADVANCE_MS
    );
    return () => window.clearTimeout(t);
  }, [reduced, photos.length, index]);

  // Tell the engine when the photo changes
  useEffect(() => {
    engineRef.current?.setPhoto(index);
  }, [index]);

  // Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest<HTMLElement>('.home-hero');
    if (!canvas || !hero || photos.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let s = 7;
    let cols = 0;
    let rows = 0;
    let mobile = false;
    let region = { x: 0, y: 0, w: 0, h: 0 };
    let cover = { x: 0, y: 0, w: 0, h: 0 };
    let r = new Float32Array(0);
    let tr = new Float32Array(0);
    let dx = new Float32Array(0);
    let dy = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let c = new Uint8Array(0);
    let tc = new Uint8Array(0);

    const pointer = { x: 0, y: 0, active: false };
    let raf = 0;
    let visible = true;
    let resizeTimer = 0;

    const photo = () => photos[indexRef.current % photos.length];

    const computeTargets = (snap: boolean) => {
      const img = photo().img;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d', {
        willReadFrequently: true,
      });
      if (!octx) return;
      octx.fillStyle = '#fff';
      octx.fillRect(0, 0, cols, rows);

      const sc = Math.max(
        region.w / img.naturalWidth,
        region.h / img.naturalHeight
      );
      cover = {
        w: img.naturalWidth * sc,
        h: img.naturalHeight * sc,
        x: region.x + (region.w - img.naturalWidth * sc) / 2,
        y: region.y + (region.h - img.naturalHeight * sc) / 2,
      };

      // Dot (i, j) sits at px (i*s, j*s) = pixel centre (i + .5, j + .5)
      octx.setTransform(1 / s, 0, 0, 1 / s, 0.5, 0.5);
      octx.save();
      octx.beginPath();
      octx.rect(region.x, region.y, region.w, region.h);
      octx.clip();
      octx.drawImage(img, cover.x, cover.y, cover.w, cover.h);
      octx.restore();
      octx.setTransform(1, 0, 0, 1, 0, 0);
      const data = octx.getImageData(0, 0, cols, rows).data;

      const lum = new Float32Array(cols * rows);
      let lo = 1;
      let hi = 0;
      const inRegion = (x: number, y: number) =>
        x >= region.x &&
        x <= region.x + region.w &&
        y >= region.y &&
        y <= region.y + region.h;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const L =
            (0.3 * data[k * 4] +
              0.59 * data[k * 4 + 1] +
              0.11 * data[k * 4 + 2]) /
            255;
          lum[k] = L;
          if (inRegion(i * s, j * s)) {
            if (L < lo) lo = L;
            if (L > hi) hi = L;
          }
        }
      }
      const span = Math.max(0.2, hi - lo);

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const x = i * s;
          const y = j * s;
          if (!inRegion(x, y)) {
            tr[k] = BASE_R;
            tc[k] = 0;
          } else {
            const Ln = clamp01((lum[k] - lo) / span);
            const dk = Math.pow(1 - Ln, 1.35);
            const fade = mobile
              ? clamp01((region.y + region.h - y) / (region.h * 0.22))
              : clamp01((x - region.x) / (region.w * 0.4));
            tr[k] = BASE_R + (dk * s * 0.5 + 0.5 - BASE_R) * fade;
            tc[k] = Math.max(
              0,
              Math.min(
                5,
                Math.round(dk * 5 * fade + (fade > 0 ? 0.4 : 0))
              )
            );
          }
          c[k] = tc[k];
          if (snap) r[k] = tr[k];
        }
      }
    };

    const build = () => {
      W = hero.clientWidth;
      H = hero.clientHeight;
      mobile = W <= MOBILE_MAX;
      s = mobile ? 6 : 7;
      cols = Math.ceil(W / s) + 1;
      rows = Math.ceil(H / s) + 1;
      const n = cols * rows;
      r = new Float32Array(n);
      tr = new Float32Array(n);
      dx = new Float32Array(n);
      dy = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      c = new Uint8Array(n);
      tc = new Uint8Array(n);

      region = mobile
        ? {
            x: 0,
            y: 0,
            w: W,
            h: Math.min(window.innerHeight * 0.44, 380),
          }
        : { x: W * 0.44, y: 0, w: W * 0.56, h: H };

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      computeTargets(true);
    };

    const step = () => {
      const PR = mobile ? 70 : 97;
      for (let k = 0; k < r.length; k++) {
        const d = tr[k] - r[k];
        r[k] = Math.abs(d) < 0.005 ? tr[k] : r[k] + d * 0.07;
      }

      if (pointer.active) {
        const j0 = Math.max(0, Math.floor((pointer.y - PR) / s));
        const j1 = Math.min(rows - 1, Math.ceil((pointer.y + PR) / s));
        const i0 = Math.max(0, Math.floor((pointer.x - PR) / s));
        const i1 = Math.min(cols - 1, Math.ceil((pointer.x + PR) / s));
        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            const k = j * cols + i;
            const ex = i * s + dx[k] - pointer.x;
            const ey = j * s + dy[k] - pointer.y;
            const dist = Math.hypot(ex, ey);
            if (dist < PR && dist > 0.001) {
              const f = (1 - dist / PR) * 4;
              vx[k] += (ex / dist) * f;
              vy[k] += (ey / dist) * f;
            }
          }
        }
      }

      for (let k = 0; k < r.length; k++) {
        if (dx[k] === 0 && dy[k] === 0 && vx[k] === 0 && vy[k] === 0) {
          continue;
        }
        vx[k] += -dx[k] * 0.06;
        vy[k] += -dy[k] * 0.06;
        vx[k] *= 0.82;
        vy[k] *= 0.82;
        dx[k] += vx[k];
        dy[k] += vy[k];
        if (Math.abs(vx[k]) < 0.05 && Math.abs(dx[k]) < 0.05) {
          vx[k] = 0;
          dx[k] = 0;
        }
        if (Math.abs(vy[k]) < 0.05 && Math.abs(dy[k]) < 0.05) {
          vy[k] = 0;
          dy[k] = 0;
        }
      }
    };

    const draw = (lens: boolean) => {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, W, H);

      const paths = PALETTE.map(() => new Path2D());
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const rad = r[k];
          if (rad < 0.3) continue;
          const x = i * s + dx[k];
          const y = j * s + dy[k];
          const p = paths[c[k]];
          p.moveTo(x + rad, y);
          p.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      for (let n = 0; n < paths.length; n++) {
        ctx.fillStyle = PALETTE[n];
        ctx.fill(paths[n]);
      }

      if (
        lens &&
        !mobile &&
        pointer.active &&
        pointer.x >= region.x + region.w * 0.25 &&
        pointer.x <= region.x + region.w &&
        pointer.y >= region.y &&
        pointer.y <= region.y + region.h
      ) {
        const img = photo().img;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, LENS_R, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(img, cover.x, cover.y, cover.w, cover.h);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, LENS_R, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#193c29';
        ctx.stroke();

        ctx.font = '600 11px ui-monospace, monospace';
        const label = 'real frame';
        const tw = ctx.measureText(label).width;
        const lx = pointer.x - (tw + 14) / 2;
        const ly = pointer.y + LENS_R + 8;
        ctx.fillStyle = '#193c29';
        ctx.fillRect(lx, ly, tw + 14, 20);
        ctx.fillStyle = '#fff';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, lx + 7, ly + 10);
      }
    };

    const snapAll = () => {
      for (let k = 0; k < r.length; k++) r[k] = tr[k];
    };

    engineRef.current = {
      setPhoto: () => {
        computeTargets(reduced);
        if (reduced) draw(false);
      },
    };

    build();

    if (reduced) {
      snapAll();
      draw(false);
    }

    const tick = () => {
      raf = requestAnimationFrame(tick);
      step();
      draw(true);
    };
    const start = () => {
      if (!reduced && !raf && visible && !document.hidden) {
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const setPointer = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch') pointer.active = false;
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });

    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        if (reduced) {
          snapAll();
          draw(false);
        }
      }, 100);
    });

    if (!reduced) {
      hero.addEventListener('pointermove', setPointer);
      hero.addEventListener('pointerdown', setPointer);
      hero.addEventListener('pointerup', onUp);
      hero.addEventListener('pointercancel', onUp);
      hero.addEventListener('pointerleave', onLeave);
    }
    document.addEventListener('visibilitychange', onVisibility);
    io.observe(hero);
    ro.observe(hero);
    start();

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      hero.removeEventListener('pointermove', setPointer);
      hero.removeEventListener('pointerdown', setPointer);
      hero.removeEventListener('pointerup', onUp);
      hero.removeEventListener('pointercancel', onUp);
      hero.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      engineRef.current = null;
    };
  }, [photos, reduced]);

  const go = useCallback(
    (dir: number) => {
      if (photos.length === 0) return;
      setIndex((i) => (i + dir + photos.length) % photos.length);
    },
    [photos.length]
  );

  const counter = photos.length
    ? `${(index % photos.length) + 1} / ${photos.length}`
    : '';

  return (
    <>
      <canvas
        ref={canvasRef}
        className="dot-portrait-canvas"
        aria-hidden="true"
      />

      <p className="dot-portrait-hint" aria-hidden="true">
        move through the dots →
      </p>

      {photos.length > 0 && (
        <div className="dot-portrait-pill">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(-1)}
          >
            ‹
          </button>
          <span aria-live="polite">{counter}</span>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(1)}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
