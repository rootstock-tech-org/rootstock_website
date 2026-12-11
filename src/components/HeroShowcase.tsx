
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { heroShowcaseData } from '@/data/heroShowcase';

const SCENE_MS = 6000;

type Scene = {
  id: string;
  caption: string;
  beats: number[];
  content: ReactNode;
};

const { tutor, labs } = heroShowcaseData;

const scenes: Scene[] = [
  {
    id: 'learning',
    caption: 'AI tutors',
    beats: [],
    content: (
      <div className="scene-product-image">
        <Image
          src={tutor.lessonImage}
          alt={tutor.lessonAlt}
          width={tutor.width}
          height={tutor.height}
          sizes="(max-width: 750px) 90vw, 600px"
          preload
        />
      </div>
    ),
  },
  {
    id: 'labs',
    caption: 'Interactive labs',
    beats: [1000, 3000, 3800, 5000],
    content: (
      <div className="scene-labs">
        <figure>
          <Image
            src={labs.schematicImage}
            alt={labs.schematicAlt}
            width={labs.schematicWidth}
            height={labs.schematicHeight}
            sizes="(max-width: 750px) 45vw, 300px"
            loading="lazy"
          />
          <figcaption>Schematic</figcaption>
        </figure>

        <span className="scene-action" data-step="1">
          Build it <span aria-hidden="true">→</span>
        </span>

        <figure className="scene-lab-result" data-step="3">
          <Image
            src={labs.breadboardImage}
            alt={labs.breadboardAlt}
            width={labs.breadboardWidth}
            height={labs.breadboardHeight}
            sizes="(max-width: 750px) 45vw, 300px"
            loading="lazy"
          />
          <figcaption data-step="4">
            Same circuit, built on a breadboard
          </figcaption>
        </figure>
      </div>
    ),
  },
  {
    id: 'assistant',
    caption: 'AI assistants',
    beats: [],
    content: (
      <div className="scene-product-image">
        <Image
          src="/work/showcase/assistant-chat.png"
          alt="Ask Rootie product interface showing a conversation and its reference sources"
          width={897}
          height={438}
          sizes="(max-width: 750px) 90vw, 600px"
          loading="lazy"
        />
      </div>
    ),
  },

  {
    id: 'vision',
    caption: 'Computer vision',
    beats: [],
    content: (
      <div className="scene-product-image">
        <Image
          src="/work/showcase/computer-vision.png"
          alt="RootStock Vision dashboard showing industrial safety monitoring and PPE detection alerts"
          width={1920}
          height={1200}
          sizes="(max-width: 750px) 90vw, 600px"
          loading="lazy"
        />
      </div>
    ),
  },

];

const beatsReached = (scene: Scene, ms: number) =>
  scene.beats.filter(at => ms >= at).length;

const beatClass = (count: number) =>
  Array.from(
    { length: count },
    (_, i) => ` b${i + 1}`
  ).join('');

export default function HeroShowcase() {
  const host = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);

  const [mode, setMode] = useState<'motion' | 'static'>('motion');
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [position, setPosition] = useState({
    scene: 0,
    beat: 0,
  });

  useEffect(() => {
    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    if (!('IntersectionObserver' in window)) {
      setMode('static');
      return;
    }

    let visible = false;

    const update = () => {
      setMode(motion.matches ? 'static' : 'motion');
      setActive(
        visible && !document.hidden && !motion.matches
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: .2 }
    );

    if (host.current) observer.observe(host.current);

    setReady(true);
    update();

    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);

    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!active) return;

    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      elapsed.current =
        (elapsed.current + now - last) %
        (SCENE_MS * scenes.length);

      last = now;

      const scene = Math.floor(
        elapsed.current / SCENE_MS
      );

      const beat = beatsReached(
        scenes[scene],
        elapsed.current - scene * SCENE_MS
      );

      setPosition(current =>
        current.scene === scene && current.beat === beat
          ? current
          : { scene, beat }
      );

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [active]);

  const previous =
    (position.scene + scenes.length - 1) % scenes.length;

  return (
    <div
      className={`showcase${mode === 'static' ? ' is-static' : ''}${ready ? ' is-ready' : ''}`}
      ref={host}
      role="region"
      aria-label="Examples of our work"
    >
      {mode === 'static' ? (
        <div className="showcase-grid">
          {scenes.map(scene => (
            <figure key={scene.id}>
              <div
                className={`showcase-scene scene-${scene.id}-wrap${beatClass(scene.beats.length)}`}
              >
                {scene.content}
              </div>
              <figcaption>{scene.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <>
          <div className="showcase-stage">
            {scenes.map((scene, index) => {
              const beat =
                !ready
                  ? scene.beats.length
                  : index === position.scene
                    ? position.beat
                    : index === previous
                      ? scene.beats.length
                      : 0;

              return (
                <div
                  key={scene.id}
                  className={`showcase-scene scene-${scene.id}-wrap${index === position.scene ? ' is-active' : ''}${beatClass(beat)}`}
                  aria-hidden={index !== position.scene}
                >
                  {scene.content}
                </div>
              );
            })}
          </div>

          <div className="showcase-caption">
            <span>{scenes[position.scene].caption}</span>
          </div>
        </>
      )}
    </div>
  );
}
