'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Muted looping demo video that only plays while it is in view and never
 * autoplays under prefers-reduced-motion (native controls are shown instead).
 */
export default function AutoVideo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (reduced) {
      video.pause();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(video);
    return () => {
      io.disconnect();
      video.pause();
    };
  }, [reduced, src]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      aria-label={alt}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
    />
  );
}
