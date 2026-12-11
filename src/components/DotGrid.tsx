
'use client';

import { useEffect, useRef } from 'react';

interface DotGridProps {
  spacing?: number;
  dotRadius?: number;
  color?: string;
  influenceRadius?: number;
  maxOffset?: number;
  paused?: boolean;
}

interface Dot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
}

const LERP = 0.10;
const SETTLE_THRESHOLD = 0.025;

export default function DotGrid({
  spacing = 20,
  dotRadius = 1,
  color = '#548064',
  influenceRadius = 120,
  maxOffset = 8,
  paused = false,
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sweepRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sweep = sweepRef.current;

    if (!canvas || !sweep) return;

    const ctx = canvas.getContext('2d');
    const sweepCtx = sweep.getContext('2d');

    if (!ctx || !sweepCtx) return;

    const hero = canvas.closest<HTMLElement>('.home-hero');

    if (!hero) return;

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const pointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );

    const gridSpacing = Math.max(1, spacing);
    const radius = Math.max(0.1, dotRadius);
    const influence = Math.max(1, influenceRadius);
    const displacement = Math.max(0, maxOffset);

    let dots: Dot[] = [];
    let frameId = 0;
    let width = 0;
    let height = 0;
    let enabled = false;

    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;

    // Pre-render one dot with the original CSS soft edge.
    const sprite = document.createElement('canvas');
    const spriteCtx = sprite.getContext('2d');

    if (!spriteCtx) return;

    const spriteSize = (radius + 0.2) * 2;

    function prepareSprite(dpr: number) {
      sprite.width = Math.ceil(spriteSize * dpr);
      sprite.height = Math.ceil(spriteSize * dpr);

      spriteCtx!.setTransform(
        sprite.width / spriteSize,
        0,
        0,
        sprite.height / spriteSize,
        0,
        0
      );

      const center = spriteSize / 2;

      const gradient = spriteCtx!.createRadialGradient(
        center,
        center,
        radius,
        center,
        center,
        radius + 0.2
      );

      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'transparent');

      spriteCtx!.fillStyle = gradient;
      spriteCtx!.fillRect(
        0,
        0,
        spriteSize,
        spriteSize
      );
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);

      for (const dot of dots) {
        ctx!.drawImage(
          sprite,
          dot.x - spriteSize / 2,
          dot.y - spriteSize / 2,
          spriteSize,
          spriteSize
        );
      }

      // Both layers use identical dot positions.
      // The original CSS controls their opacity and sweep mask.
      sweepCtx!.clearRect(
        0,
        0,
        sweep!.width,
        sweep!.height
      );

      sweepCtx!.drawImage(canvas!, 0, 0);
    }

    function stopAnimation() {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }

    function resetDots() {
      for (const dot of dots) {
        dot.x = dot.homeX;
        dot.y = dot.homeY;
      }

      draw();
    }

    // Each dot has a fixed home position.
    // Nearby dots are gently repelled from the cursor.
    // Lerp moves them 10% toward their target each frame.
    function animate() {
      frameId = 0;

      if (!enabled) return;

      let needsAnotherFrame = false;

      for (const dot of dots) {
        let targetX = dot.homeX;
        let targetY = dot.homeY;

        if (pointerActive) {
          const dx = dot.homeX - pointerX;
          const dy = dot.homeY - pointerY;
          const distance = Math.hypot(dx, dy);

          if (distance < influence) {
            const falloff = 1 - distance / influence;

            // Smooth falloff avoids a visible hard boundary.
            const strength =
              falloff *
              falloff *
              (3 - 2 * falloff) *
              displacement;

            if (distance > 0.001) {
              targetX += (dx / distance) * strength;
              targetY += (dy / distance) * strength;
            } else {
              targetX += strength;
            }
          }
        }

        const deltaX = targetX - dot.x;
        const deltaY = targetY - dot.y;

        if (
          Math.abs(deltaX) > SETTLE_THRESHOLD ||
          Math.abs(deltaY) > SETTLE_THRESHOLD
        ) {
          dot.x += deltaX * LERP;
          dot.y += deltaY * LERP;

          needsAnotherFrame = true;
        } else {
          dot.x = targetX;
          dot.y = targetY;
        }
      }

      draw();

      // Stop rendering when all dots have settled.
      if (needsAnotherFrame) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function startAnimation() {
      if (!frameId && enabled) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function resize() {
      stopAnimation();

      const rect = canvas!.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      if (width <= 0 || height <= 0) return;

      const dpr = window.devicePixelRatio || 1;

      // High-resolution canvas for crisp Retina rendering.
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);

      sweep!.width = canvas!.width;
      sweep!.height = canvas!.height;

      ctx!.setTransform(
        canvas!.width / width,
        0,
        0,
        canvas!.height / height,
        0,
        0
      );

      prepareSprite(dpr);

      dots = [];

      // The original CSS grid starts at the center
      // of each 20px by 20px background tile.
      for (
        let y = gridSpacing / 2;
        y < height + gridSpacing;
        y += gridSpacing
      ) {
        for (
          let x = gridSpacing / 2;
          x < width + gridSpacing;
          x += gridSpacing
        ) {
          dots.push({
            homeX: x,
            homeY: y,
            x,
            y,
          });
        }
      }

      pointerActive = false;

      draw();

      // Remove the CSS dots only after canvas rendering.
      // This prevents duplicate dots or a blank initial frame.
      canvas!.style.backgroundImage = 'none';
      sweep!.style.backgroundImage = 'none';
    }

    function handlePointerMove(event: PointerEvent) {
      if (!enabled || event.pointerType === 'touch') {
        return;
      }

      const rect = canvas!.getBoundingClientRect();

      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;

      pointerActive = true;

      startAnimation();
    }

    function handlePointerLeave() {
      pointerActive = false;

      startAnimation();
    }

    function syncPreferences() {
      enabled =
        !paused &&
        !motionQuery.matches &&
        pointerQuery.matches;

      pointerActive = false;

      stopAnimation();
      resetDots();
    }

    hero.addEventListener(
      'pointermove',
      handlePointerMove,
      { passive: true }
    );

    hero.addEventListener(
      'pointerleave',
      handlePointerLeave
    );

    hero.addEventListener(
      'pointercancel',
      handlePointerLeave
    );

    motionQuery.addEventListener(
      'change',
      syncPreferences
    );

    pointerQuery.addEventListener(
      'change',
      syncPreferences
    );

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(canvas);

    resize();
    syncPreferences();

    // Clean up animation frames, listeners and observer.
    return () => {
      stopAnimation();

      resizeObserver.disconnect();

      hero.removeEventListener(
        'pointermove',
        handlePointerMove
      );

      hero.removeEventListener(
        'pointerleave',
        handlePointerLeave
      );

      hero.removeEventListener(
        'pointercancel',
        handlePointerLeave
      );

      motionQuery.removeEventListener(
        'change',
        syncPreferences
      );

      pointerQuery.removeEventListener(
        'change',
        syncPreferences
      );
    };
  }, [
    spacing,
    dotRadius,
    color,
    influenceRadius,
    maxOffset,
    paused,
  ]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="home-hero-dots home-dot-canvas"
        aria-hidden="true"
      />

      <canvas
        ref={sweepRef}
        className="home-hero-sweep home-dot-canvas"
        aria-hidden="true"
      />
    </>
  );
}