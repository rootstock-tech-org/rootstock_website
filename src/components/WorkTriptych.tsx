'use client';

import { useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { Inter, JetBrains_Mono } from 'next/font/google';

// =========================================
// FONTS
// =========================================

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--wt-font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--wt-font-mono',
});

// =========================================
// SECTOR DATA
// =========================================

type Thumb = { src: string; name: string };

type Sector = {
  id: string;
  tag: string;
  line: string;
  what: string;
  product: string;
  description: string;
  href: string;
  cta: string;
  video: string;
  /** Still shown until the video plays. Omit to show the video's own first frame. */
  poster?: string;
  also: Thumb[];
};

const SECTORS: Sector[] = [
  {
    id: 'edtech',
    tag: 'EDUTECH',
    line: 'Learning beyond the classroom.',
    what: 'Interactive learning environments, virtual labs and competency-based platforms that connect theory with practice.',
    product: 'AVSAR',
    description:
      'An interactive learning platform for semiconductor technology and VLSI design, bringing complex engineering concepts to life.',
    href: '/solutions/education',
    cta: 'Explore EduTech',
    video: '/projects/avsar-demo.mp4',
    poster: '/work/showcase/lab-circuit-3d.webp',
    also: [
      { src: '/projects/aeris.png', name: 'AERIS' },
      { src: '/projects/iris.png', name: 'IRIS' },
      { src: '/projects/circuit-board.png', name: 'Circuit Studio' },
      { src: '/projects/knowledge-map.png', name: 'Knowledge Map' },
    ],
  },
  {
    id: 'industry-5',
    tag: 'INDUSTRY 5.0',
    line: 'Intelligence for the industrial world.',
    what: 'Computer vision, workplace safety and operational visibility on the industrial infrastructure you already run.',
    product: 'SafeSee',
    description:
      'Sight intelligence on your existing CCTV. Detect PPE violations, recognise faces, monitor restricted zones, count boxes, read number plates and track stock.',
    href: '/solutions/manufacturing',
    cta: 'Explore Industry 5.0',
    video: '/projects/safesee-demo.mp4',
    also: [
      { src: '/work/vision-ai/02-missing-helmet-flagged-on-a-live-feed.webp', name: 'Vision AI' },
      { src: '/work/vision-ai/01-restricted-area-breach-with-the-frame-that-prove.webp', name: 'Restricted zones' },
      { src: '/work/weld-defect-detection/04-porosity.webp', name: 'Weld Defect Detection' },
      { src: '/work/waste-segregation/02-multi-class-detection.webp', name: 'Waste Segregation' },
    ],
  },
  {
    id: 'finance',
    tag: 'FINANCE FOR BUSINESS',
    line: 'Intelligence for financial decisions.',
    what: 'Conversational financial intelligence across trading, investing and business finance, grounded in sources you can check.',
    product: 'Finance Copilot',
    description:
      'An AI-powered finance copilot that helps users understand financial information, ask questions in English, Hindi or Hinglish, and make informed decisions.',
    href: '/solutions/financial-services',
    cta: 'Explore Finance for Business',
    video: '/projects/defi-pro.mp4',
    poster: '/work/research-assistant/01-market-terminal-multi-view-dashboard.webp',
    also: [
      { src: '/FinSight.png', name: 'FinSight' },
      { src: '/work/research-assistant/02-grounded-answer-with-its-sources.webp', name: 'Research Assistant' },
      { src: '/work/investing-copilot/02-reading-live-positions-on-the-dashboard.webp', name: 'Investing Copilot' },
      { src: '/work/chart-analysis/01-equity-chart-with-indicators.webp', name: 'Chart Analysis' },
    ],
  },
];

// =========================================
// SCROLL PIN
// =========================================

/** Must match the sticky navbar's height (.rs-context-header). */
const HEADER_HEIGHT = 64;
/** Share of the pinned scroll spent with all three panels equal, before the first opens. */
const LEAD_IN = 0.08;
/** At or below this width the panels become a swipeable row and nothing is pinned. */
const PIN_MEDIA = '(min-width: 861px)';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// =========================================
// MAIN SECTION
// =========================================

export default function WorkTriptych() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Panel opened by scrolling through the pinned section, and panel
  // under the pointer / keyboard focus. The pointer wins while present.
  const [scrollIndex, setScrollIndex] = useState(-1);
  const [pointerIndex, setPointerIndex] = useState<number | null>(null);
  const openIndex = pointerIndex ?? scrollIndex;

  // While pinned, scrolling opens the panels one after another and fills
  // each panel's progress line. Written straight to the DOM per frame.
  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const pinQuery = window.matchMedia(PIN_MEDIA);
    let frame = 0;
    let lastIndex = -1;

    function update() {
      frame = 0;
      const panels = panelRefs.current;

      if (!pinQuery.matches) {
        panels.forEach((panel) => panel?.style.setProperty('--wt-fill', '0'));
        if (lastIndex !== -1) setScrollIndex((lastIndex = -1));
        return;
      }

      const distance = Math.max(1, section!.offsetHeight - sticky!.offsetHeight);
      const progress = clamp((HEADER_HEIGHT - section!.getBoundingClientRect().top) / distance);
      const steps = (clamp((progress - LEAD_IN) / (1 - LEAD_IN)) * SECTORS.length);

      panels.forEach((panel, index) =>
        panel?.style.setProperty('--wt-fill', String(clamp(steps - index)))
      );

      const index = progress <= LEAD_IN ? -1 : Math.min(SECTORS.length - 1, Math.floor(steps));
      if (index !== lastIndex) setScrollIndex((lastIndex = index));
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    pinQuery.addEventListener('change', schedule);
    update();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      pinQuery.removeEventListener('change', schedule);
    };
  }, []);

  // Play the panel videos only while the section is on screen,
  // and never when the visitor prefers reduced motion.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const videos = Array.from(section.querySelectorAll('video'));
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function sync() {
      videos.forEach((video) => {
        if (visible && !motionQuery.matches) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 }
    );

    // Watch the pinned stage, not the tall scroll track around it.
    observer.observe(stickyRef.current ?? section);
    motionQuery.addEventListener('change', sync);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', sync);
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className={['work-triptych', inter.variable, jetbrainsMono.variable].join(' ')}
      aria-labelledby="work-heading"
    >
      <div ref={stickyRef} className="wt-sticky">
        <header className="wt-head">
          <div>
            <p className="wt-eyebrow">OUR WORK</p>
            <h2 id="work-heading">Applied AI, already at work in three sectors.</h2>
          </div>
          <p className="wt-sub">
            Open a sector to see everything we build there.
          </p>
        </header>

        <div
          className={`wt-row${openIndex >= 0 ? ' has-open' : ''}`}
          onMouseLeave={() => setPointerIndex(null)}
        >
          {SECTORS.map((sector, index) => (
            <Link
              key={sector.id}
              href={sector.href}
              ref={(element) => {
                panelRefs.current[index] = element;
              }}
              className={`wt-panel${openIndex === index ? ' is-open' : ''}`}
              onMouseEnter={() => setPointerIndex(index)}
              onFocus={() => setPointerIndex(index)}
              onBlur={() => setPointerIndex(null)}
            >
              <span className="wt-fill" aria-hidden="true" />
              <video
                className="wt-media"
                src={sector.video}
                poster={sector.poster}
                muted
                loop
                playsInline
                preload={sector.poster ? 'metadata' : 'auto'}
                aria-hidden="true"
              />
              <span className="wt-shade" aria-hidden="true" />

              <div className="wt-top">
                <span>
                  {sector.tag}
                </span>
              </div>

              <div className="wt-body">
                <h3 className="wt-line">{sector.line}</h3>
                <p className="wt-what">{sector.what}</p>

                <div className="wt-flag">
                  <strong>{sector.product}</strong>
                </div>

                <div className="wt-more">
                  <div>
                    <p className="wt-desc">{sector.description}</p>
                    <p className="wt-also">ALSO IN {sector.tag}</p>
                    <div className="wt-thumbs">
                      {sector.also.map((thumb) => (
                        <figure key={thumb.name}>
                          <span className="wt-thumb">
                            <Image src={thumb.src} alt="" fill sizes="140px" />
                          </span>
                          <figcaption>{thumb.name}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </div>

                <span className="wt-cta">
                  {sector.cta} <i aria-hidden="true">→</i>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
