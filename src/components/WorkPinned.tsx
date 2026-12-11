'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';

import Image from 'next/image';
import { projects, type Project } from '@/data/projects';

const SCROLL_PER_PROJECT = 100;

const PIN_QUERY =
  '(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

const formatNumber = (number: number) =>
  String(number).padStart(2, '0');

function ProjectCard({
  project,
  active,
  pinned,
}: {
  project: Project;
  active: boolean;
  pinned: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const product = project.products[selectedIndex];

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    if (active && pinned) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active, pinned, product.id, product.media.src]);

  const hasResult = Boolean(
    product.metric ||
    product.metricLabel ||
    product.client
  );

  return (
    <article className="wp-card">
      {/* Product media */}
      <div className="wp-card-media">
        {!product.media.src ? (
          <div className="wp-media-placeholder">
            <span
              className="wp-placeholder-icon"
              aria-hidden="true"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="3"
                />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </span>

            <span>{product.title} — Product demo</span>
          </div>
        ) : product.media.type === 'image' ? (
          <Image
            key={product.id}
            src={product.media.src}
            alt={product.media.alt}
            fill
            sizes="(max-width: 767px) 100vw, 70vw"
            className="wp-media-image"
          />
        ) : (
          <video
            key={product.id}
            ref={videoRef}
            src={product.media.src}
            aria-label={product.media.alt}
            muted
            loop
            playsInline
            controls={!pinned}
            preload="metadata"
            className="wp-media-video"
          />
        )}
      </div>

      {/* Product selection */}
      {project.products.length > 1 && (
        <div
          className="wp-product-tabs"
          role="group"
          aria-label={`${project.category} products`}
        >
          {project.products.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`wp-product-tab${
                selectedIndex === index
                  ? ' is-selected'
                  : ''
              }`}
              aria-pressed={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}

      {/* Product information */}
      <div
        className={`wp-card-info${
          !hasResult ? ' wp-card-info-full' : ''
        }`}
        aria-live="polite"
      >
        <div className="wp-card-copy">
          <span className="wp-card-tag">
            {project.category}
          </span>

          <h3>{product.title}</h3>

          <p>{product.summary}</p>
        </div>

        {hasResult && (
          <div className="wp-card-result">
            {product.metric && (
              <strong>{product.metric}</strong>
            )}

            {product.metricLabel && (
              <span className="wp-metric-label">
                {product.metricLabel}
              </span>
            )}

            {product.client && (
              <span className="wp-client-name">
                {product.client}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function WorkPinned() {
  const wrapperRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [pinned, setPinned] = useState(false);

  const total = projects.length;

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;

    if (!wrapper || !sticky) return;

    const header =
      document.querySelector<HTMLElement>('.b2b-header');

    const mediaQuery = window.matchMedia(PIN_QUERY);

    let frame = 0;

    function updateHeaderHeight() {
      const headerHeight =
        header?.getBoundingClientRect().height || 80;

      wrapper!.style.setProperty(
        '--header-h',
        `${headerHeight}px`
      );
    }

    function updateProgress() {
      frame = 0;

      if (!mediaQuery.matches) return;

      const rect = wrapper!.getBoundingClientRect();

      const headerHeight =
        header?.getBoundingClientRect().height || 80;

      const scrollDistance = Math.max(
        1,
        wrapper!.offsetHeight - sticky!.offsetHeight
      );

      const travelled = headerHeight - rect.top;

      const progress = Math.min(
        1,
        Math.max(0, travelled / scrollDistance)
      );

      wrapper!.style.setProperty(
        '--wp-progress',
        String(progress)
      );

      const nextIndex = Math.min(
        total - 1,
        Math.max(0, Math.floor(progress * total))
      );

      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    }

    function scheduleUpdate() {
      if (!frame && mediaQuery.matches) {
        frame = window.requestAnimationFrame(
          updateProgress
        );
      }
    }

    function syncMode() {
      setPinned(mediaQuery.matches);

      updateHeaderHeight();

      if (!mediaQuery.matches) {
        window.cancelAnimationFrame(frame);
        frame = 0;

        activeIndexRef.current = 0;
        setActiveIndex(0);

        wrapper!.style.setProperty(
          '--wp-progress',
          '0'
        );

        return;
      }

      scheduleUpdate();
    }

    function handleResize() {
      updateHeaderHeight();
      scheduleUpdate();
    }

    const resizeObserver = new ResizeObserver(
      handleResize
    );

    resizeObserver.observe(wrapper);
    resizeObserver.observe(sticky);

    if (header) {
      resizeObserver.observe(header);
    }

    window.addEventListener(
      'scroll',
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener('resize', handleResize);

    mediaQuery.addEventListener('change', syncMode);

    syncMode();

    return () => {
      window.cancelAnimationFrame(frame);

      resizeObserver.disconnect();

      window.removeEventListener(
        'scroll',
        scheduleUpdate
      );

      window.removeEventListener(
        'resize',
        handleResize
      );

      mediaQuery.removeEventListener(
        'change',
        syncMode
      );
    };
  }, [total]);

  function scrollToProject(index: number) {
    const wrapper = wrapperRef.current;
    const sticky = stickyRef.current;

    if (!wrapper || !sticky) return;

    const header =
      document.querySelector<HTMLElement>('.b2b-header');

    const headerHeight =
      header?.getBoundingClientRect().height || 80;

    if (!pinned) {
      const card = document.getElementById(
        `wp-project-${projects[index].id}`
      );

      card?.scrollIntoView({
        behavior: window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
          ? 'instant'
          : 'smooth',
        block: 'start',
      });

      return;
    }

    const sectionTop =
      wrapper.getBoundingClientRect().top +
      window.scrollY;

    const scrollDistance = Math.max(
      1,
      wrapper.offsetHeight - sticky.offsetHeight
    );

    const targetProgress =
      (index + 0.08) / total;

    window.scrollTo({
      top:
        sectionTop -
        headerHeight +
        targetProgress * scrollDistance,
      behavior: 'smooth',
    });
  }

  return (
    <section
      ref={wrapperRef}
      id="work"
      className={`work-pinned${
        pinned ? ' is-pinned' : ''
      }`}
      aria-labelledby="work-heading"
      style={
        {
          '--wp-total': total,
          '--wp-scroll-length':
            `${total * SCROLL_PER_PROJECT}vh`,
        } as CSSProperties
      }
    >
      <div ref={stickyRef} className="wp-sticky">
        <div className="b2b-container wp-layout">

          {/* Left column */}
          <div className="wp-sidebar">
            <p className="wp-eyebrow">OUR SOLUTIONS</p>

            <h2 id="work-heading">
              Proven solutions across industries
            </h2>

            <nav
              className="wp-progress-nav"
              aria-label="Project categories"
            >
              <div
                className="wp-progress-track"
                aria-hidden="true"
              >
                <div className="wp-progress-fill" />
              </div>

              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  className={`wp-project-button${
                    pinned && activeIndex === index
                      ? ' is-active'
                      : ''
                  }`}
                  aria-current={
                    pinned && activeIndex === index
                      ? 'step'
                      : undefined
                  }
                  aria-controls={
                    `wp-project-${project.id}`
                  }
                  onClick={() => scrollToProject(index)}
                >
                  <span className="wp-project-number">
                    {formatNumber(index + 1)}
                  </span>

                  <span>{project.category}</span>
                </button>
              ))}
            </nav>

            <div className="wp-sidebar-footer">
              <div className="wp-scroll-status">
                <span>Keep scrolling ↓</span>

                <span className="wp-counter">
                  {formatNumber(activeIndex + 1)}
                  {' / '}
                  {formatNumber(total)}
                </span>
              </div>

              <a
                href="#after-work"
                className="wp-skip-link"
              >
                Skip projects
                <span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>

          {/* Right column */}
          <div className="wp-stage">
            {projects.map((project, index) => {
              const relativeIndex =
                index - activeIndex;

              const active = relativeIndex === 0;

              return (
                <div
                  key={project.id}
                  id={`wp-project-${project.id}`}
                  className="wp-project-panel"
                  data-position={
                    relativeIndex < 0
                      ? 'previous'
                      : active
                        ? 'active'
                        : relativeIndex === 1
                          ? 'next'
                          : 'upcoming'
                  }
                  aria-hidden={
                    pinned && !active
                      ? true
                      : undefined
                  }
                  inert={pinned && !active}
                >
                  <ProjectCard
                    project={project}
                    active={active}
                    pinned={pinned}
                  />
                </div>
              );
            })}
          </div>

          {/* Screen reader announcements */}
          <p
            className="wp-sr-only"
            aria-live="polite"
            aria-atomic="true"
          >
            {pinned
              ? `Category ${activeIndex + 1} of ${total}: ${
                  projects[activeIndex].category
                }`
              : ''}
          </p>

        </div>
      </div>
    </section>
  );
}