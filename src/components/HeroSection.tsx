'use client';

import { useEffect, useState } from 'react';
import PilotButton from './PilotButton';
import DotGrid from './DotGrid';

const ROTATE_MS = 3000;

const PHRASES = [
  'sees the real world.',
  'understands complexity.',
  'acts with purpose.',
] as const;

export default function HeroSection() {
  const [activePhrase, setActivePhrase] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const updatePreference = () => {
      setReducedMotion(media.matches);
    };

    updatePreference();

    media.addEventListener('change', updatePreference);

    return () => {
      media.removeEventListener('change', updatePreference);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActivePhrase(
        (current) => (current + 1) % PHRASES.length
      );
    }, ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const visiblePhrase = reducedMotion ? 0 : activePhrase;

  return (
    <section
      id="home"
      className="home-hero"
      aria-labelledby="home-hero-title"
    >
      {/* Decorative animated background */}
      <div className="home-hero-background" aria-hidden="true">
        <div className="home-hero-blob home-hero-blob-one" />
        <div className="home-hero-blob home-hero-blob-two" />
        <div className="home-hero-blob home-hero-blob-three" />

        {/* Interactive dotted background */}
        <DotGrid />
      </div>

      <div className="b2b-container home-hero-grid">
        <div className="home-hero-copy">

          {/* Main headline */}
          <h1 id="home-hero-title">
            <span className="sr-only">
              We build intelligence that sees the real world,
              understands complexity, and acts with purpose.
            </span>

            <span
              className="home-hero-headline"
              aria-hidden="true"
            >
              We build intelligence that
            </span>

            <span
              className="home-hero-rotation"
              aria-hidden="true"
            >
              <span className="home-hero-rotation-layout">
                {PHRASES[1]}
              </span>

              <span
                key={visiblePhrase}
                className={`home-hero-phrase home-hero-phrase-${visiblePhrase}`}
              >
                {PHRASES[visiblePhrase]}
              </span>
            </span>
          </h1>

          {/* Supporting description */}
          <p className="home-hero-lead">
            Camera intelligence, cost intelligence and digital
            twins — bringing the power of AI to machines,
            workplaces and everyday decisions.
          </p>

          {/* Primary actions */}
          <div className="home-hero-actions">
            <a href="#work" className="home-button">
              Explore our products
              <span aria-hidden="true">↓</span>
            </a>

            <PilotButton className="home-button home-button-outline">
              Discuss a pilot
              <span aria-hidden="true">↗</span>
            </PilotButton>
          </div>

        </div>
      </div>
    </section>
  );
}
