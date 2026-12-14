'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Shot } from '@/data/work';
import Frame from './Frame';

/** One large screenshot with clickable thumbnails and a caption. */
export default function ScreenshotGallery({
  shots,
  label,
}: {
  shots: Shot[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const current = shots[active];

  return (
    <div className="sp-gal">
      <Frame label={label} cover>
        <Image
          src={current.src}
          alt={current.caption}
          width={current.width}
          height={current.height}
          sizes="(max-width: 980px) 100vw, 58vw"
        />
      </Frame>

      <div className="sp-thumbs">
        {shots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            className={i === active ? 'on' : undefined}
            aria-label={`Show: ${shot.caption}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            <Image
              src={shot.src}
              alt=""
              width={shot.width}
              height={shot.height}
              sizes="14vw"
            />
          </button>
        ))}
      </div>

      <p className="sp-cap" aria-live="polite">
        {current.caption}
      </p>
    </div>
  );
}
