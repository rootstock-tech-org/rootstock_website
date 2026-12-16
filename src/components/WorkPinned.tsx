'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { Inter, JetBrains_Mono } from 'next/font/google';

import type { Product } from '@/data/projects';

// =========================================
// FONTS
// =========================================

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--wp-font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--wp-font-mono',
});

// =========================================
// SECTOR DATA
// =========================================

type SectorMedia = Product['media'] | undefined;

type Sector = {
  id: string;
  sector: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  media?: SectorMedia;
  fit?: 'contain' | 'cover';
  objectPosition?: string;
};

const SECTORS: Sector[] = [
  {
    id: 'industry-5',
    sector: 'Industry 5.0',
    tag: 'INDUSTRY 5.0',
    title: 'SafeSee',
    description:
      'Sight intelligence for workplace safety and operational efficiency, powered by your existing CCTV infrastructure. Detect PPE violations, recognise faces, monitor restricted zones, count boxes, read number plates and track stock.',
    href: '/solutions/manufacturing',
    media: {
      type: 'video',
      src: '/projects/safesee-demo.mp4',
      alt: 'SafeSee sight intelligence demonstration',
    },
    fit: 'contain',
    objectPosition: 'center center',
  },
  {
    id: 'edtech',
    sector: 'EduTech',
    tag: 'EDUTECH',
    title: 'AVSAR',
    description:
      'An interactive learning platform for semiconductor technology and VLSI design, bringing complex engineering concepts to life.',
    href: '/solutions/education',
    media: {
      type: 'video',
      src: '/projects/avsar-demo.mp4',
      alt: 'AVSAR product demonstration',
    },
    fit: 'contain',
    objectPosition: 'center center',
  },
  {
    id: 'fintech',
    sector: 'Finance for business',
    tag: 'FINANCE FOR BUSINESS',
    title: 'Finance Copilot',
    description:
      'An AI-powered finance copilot that helps users understand financial information, ask questions in English, Hindi or Hinglish, and make informed financial decisions.',
    href: '/solutions/financial-services',
    media: {
      type: 'video',
      src: '/projects/defi-pro.mp4',
      alt: 'Finance Copilot product demonstration',
    },
    fit: 'contain',
    objectPosition: 'center center',
  },
];

const TOTAL = SECTORS.length;

const formatNumber = (number: number) =>
  String(number).padStart(2, '0');

// =========================================
// PRODUCT MEDIA
// =========================================

function ProductMedia({
  media,
  title,
  fit,
  objectPosition,
  active,
  visible,
  preload,
  reducedMotion,
}: {
  media?: SectorMedia;
  title: string;
  fit?: 'contain' | 'cover';
  objectPosition?: string;
  active: boolean;
  visible: boolean;
  preload: boolean;
  reducedMotion: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [mediaFailed, setMediaFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (active && visible && !reducedMotion) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }

    return () => {
      video.pause();
    };
  }, [active, visible, reducedMotion]);

  if (mediaFailed || !media?.src) {
    return (
      <div className="wp-media-placeholder">
        <span>{title} product demonstration</span>
      </div>
    );
  }

  const style: CSSProperties = {
    objectFit: fit || 'contain',
    objectPosition: objectPosition || 'center center',
  };

  if (media.type === 'video') {
    return (
      <video
        ref={videoRef}
        src={media.src}
        className="wp-media-video"
        style={style}
        aria-label={media.alt}
        muted
        loop
        playsInline
        controls={reducedMotion && active}
        preload={active || preload ? 'auto' : 'metadata'}
        onError={() => setMediaFailed(true)}
      />
    );
  }

  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes="(max-width: 1023px) 100vw, 1280px"
      loading={active || preload ? 'eager' : 'lazy'}
      className="wp-media-image"
      style={style}
      onError={() => setMediaFailed(true)}
    />
  );
}

// =========================================
// MAIN SECTION
// =========================================

export default function WorkPinned() {
  const wrapperRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeSector = SECTORS[activeIndex];

  // =========================================
  // STICKY SCROLL PROGRESS
  // =========================================

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;

    if (!wrapper || !sticky) return;

    const header =
      document.querySelector<HTMLElement>('.b2b-header');

    const motionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let frame = 0;

    function updateHeaderHeight() {
      const headerHeight =
        header?.getBoundingClientRect().height || 64;

      wrapper!.style.setProperty(
        '--wp-header-height',
        `${headerHeight}px`
      );
    }

    function updateProgress() {
      frame = 0;

      const sectionRect =
        wrapper!.getBoundingClientRect();

      const scrollDistance = Math.max(
        1,
        wrapper!.offsetHeight - sticky!.offsetHeight
      );

      const travelled = -sectionRect.top;

      const progress = Math.min(
        1,
        Math.max(0, travelled / scrollDistance)
      );

      const nextIndex = Math.min(
        TOTAL - 1,
        Math.floor(progress * TOTAL)
      );

      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    }

    function scheduleUpdate() {
      if (frame) return;

      frame = window.requestAnimationFrame(
        updateProgress
      );
    }

    function handleResize() {
      updateHeaderHeight();
      scheduleUpdate();
    }

    function handleMotionPreference() {
      setReducedMotion(motionQuery.matches);
    }

    const resizeObserver = new ResizeObserver(
      handleResize
    );

    resizeObserver.observe(wrapper);
    resizeObserver.observe(sticky);

    if (header) {
      resizeObserver.observe(header);
    }

    const intersectionObserver =
      new IntersectionObserver(
        ([entry]) => {
          setVisible(entry.isIntersecting);
        },
        { threshold: 0.15 }
      );

    intersectionObserver.observe(sticky);

    window.addEventListener(
      'scroll',
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      handleResize
    );

    motionQuery.addEventListener(
      'change',
      handleMotionPreference
    );

    updateHeaderHeight();
    handleMotionPreference();
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(frame);

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      window.removeEventListener(
        'scroll',
        scheduleUpdate
      );

      window.removeEventListener(
        'resize',
        handleResize
      );

      motionQuery.removeEventListener(
        'change',
        handleMotionPreference
      );
    };
  }, []);

  // =========================================
  // CLICKABLE SECTOR NAVIGATION
  // =========================================

  function scrollToSector(index: number) {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;

    if (!wrapper || !sticky) return;

    const sectionTop =
      wrapper.getBoundingClientRect().top +
      window.scrollY;

    const scrollDistance = Math.max(
      1,
      wrapper.offsetHeight - sticky.offsetHeight
    );

    const targetProgress = (index + 0.1) / TOTAL;

    window.scrollTo({
      top:
        sectionTop +
        targetProgress * scrollDistance,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }

  // =========================================
  // SKIP PROJECTS
  // =========================================

  function skipProjects() {
    const target =
      document.getElementById('after-work');

    const headerHeight =
      document
        .querySelector<HTMLElement>('.b2b-header')
        ?.getBoundingClientRect().height || 64;

    const sectionBottom =
      (wrapperRef.current?.getBoundingClientRect()
        .bottom || 0) + window.scrollY;

    window.scrollTo({
      top: target
        ? target.getBoundingClientRect().top +
          window.scrollY -
          headerHeight
        : sectionBottom - headerHeight,

      behavior: reducedMotion ? 'instant' : 'smooth',
    });

    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  // =========================================
  // RENDER
  // =========================================

  return (
    <section
      ref={wrapperRef}
      id="work"
      className={[
        'work-pinned',
        inter.variable,
        jetbrainsMono.variable,
      ].join(' ')}
      aria-labelledby="solutions-heading"
      style={
        {
          '--wp-total': TOTAL,
          '--wp-scroll-length': `${TOTAL * 100}svh`,
        } as CSSProperties
      }
    >
      <div
        ref={stickyRef}
        className="wp-sticky"
      >
        <div className="wp-layout">

          <div className="wp-container">

            {/* HEADING */}

            <header className="wp-heading">

              <div className="wp-heading-copy">

                <p className="wp-eyebrow">
                  OUR SOLUTIONS
                </p>

                <h2 id="solutions-heading">
                  Proven solutions across {activeSector.sector}
                </h2>

              </div>

            </header>

            {/* PRODUCT SHOWCASE */}

            <div
              id="wp-product-stage"
              className="wp-showcase"
            >

              {/* SECTOR NAVIGATION */}

              <nav
                className="wp-progress-nav"
                aria-label="Explore industries"
              >
                {SECTORS.map((sector, index) => (
                  <button
                    key={sector.id}
                    type="button"
                    className={`wp-progress-button${
                      activeIndex === index
                        ? ' is-active'
                        : ''
                    }`}
                    aria-label={`Go to ${sector.sector}`}
                    aria-current={
                      activeIndex === index
                        ? 'step'
                        : undefined
                    }
                    aria-controls="wp-product-stage"
                    onClick={() =>
                      scrollToSector(index)
                    }
                  >
                    <span
                      className="wp-progress-dot-wrap"
                      aria-hidden="true"
                    >
                      <span className="wp-progress-dot" />
                    </span>

                    <span
                      className="wp-progress-label"
                      aria-hidden="true"
                    >
                      {sector.sector}
                    </span>

                  </button>
                ))}
              </nav>

              {/* OVERLAPPING PRODUCT SCREEN */}

              <div className="wp-product-frame">

                {SECTORS.map((sector, index) => (
                  <div
                    key={sector.id}
                    className={`wp-media-layer${
                      activeIndex === index
                        ? ' is-active'
                        : ''
                    }`}
                    aria-hidden={
                      activeIndex !== index
                    }
                    inert={activeIndex !== index}
                  >
                    <ProductMedia
                      media={sector.media}
                      title={sector.title}
                      fit={sector.fit}
                      objectPosition={
                        sector.objectPosition
                      }
                      active={
                        activeIndex === index
                      }
                      visible={visible}
                      preload={
                        index === activeIndex + 1
                      }
                      reducedMotion={reducedMotion}
                    />
                  </div>
                ))}

              </div>

            </div>

            {/* PRODUCT INFORMATION — WHITE SECTION */}

            <div className="wp-info-stage">

              {SECTORS.map((sector, index) => (
                <div
                  key={sector.id}
                  className={`wp-product-info${
                    activeIndex === index
                      ? ' is-active'
                      : ''
                  }`}
                  aria-hidden={
                    activeIndex !== index
                  }
                  inert={activeIndex !== index}
                >

                  <div className="wp-product-copy">

                    <div className="wp-product-title-row">

                      <span className="wp-product-tag">
                        {sector.tag}
                      </span>

                      <h3>{sector.title}</h3>

                    </div>

                    <p>{sector.description}</p>

                  </div>

                  <div className="wp-product-actions">

                    <span
                      className="wp-counter"
                      aria-label={`Project ${index + 1} of ${TOTAL}`}
                    >
                      {formatNumber(index + 1)}
                      {' / '}
                      {formatNumber(TOTAL)}
                    </span>

                    <Link
                      href={sector.href}
                      className="wp-industry-cta"
                    >
                      Explore {sector.sector} products

                      <span aria-hidden="true">
                        ↗
                      </span>
                    </Link>

                  </div>

                </div>
              ))}

            </div>

            {/* ACCESSIBLE PRODUCT ANNOUNCEMENT */}

            <div
              className="wp-sr-only"
              aria-live="polite"
              aria-atomic="true"
            >
              {activeSector.sector}.
              {' '}
              {activeSector.title}.
              {' '}
              {activeSector.description}
            </div>

            {/* BOTTOM CONTROLS */}

            <div className="wp-bottom-controls">

              <span className="wp-scroll-hint">
                Keep scrolling
                <span aria-hidden="true">↓</span>
              </span>

              <a
                href="#after-work"
                className="wp-skip-button"
                onClick={(event) => {
                  event.preventDefault();
                  skipProjects();
                }}
              >
                Skip projects
                <span aria-hidden="true">↗</span>
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}