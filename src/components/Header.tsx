'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Inter, JetBrains_Mono } from 'next/font/google';

import PilotButton from './PilotButton';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--rs-nav-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--rs-nav-mono',
});

interface HeaderProps {
  activeSection?: string;
}

const HEADER_HEIGHT = 64;

const links = [
  { label: 'Our work', href: '/#work' },
  { label: 'Careers', href: '/careers' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Events', href: '/events' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header({ activeSection }: HeaderProps) {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // =========================================
  // CONTEXT-AWARE NAVBAR THEME
  // =========================================

  useEffect(() => {
    setTheme('light');
    setOpen(false);

    if (pathname !== '/') return;

    let frame = 0;

    // Dark while the Our Work section (including its pinned scroll
    // track) runs under the navbar. Re-queried each time so it keeps
    // working if the section is re-rendered.
    function updateTheme() {
      frame = 0;

      const rect = document
        .getElementById('work')
        ?.getBoundingClientRect();

      const isInsideWork =
        !!rect &&
        rect.top <= HEADER_HEIGHT &&
        rect.bottom > HEADER_HEIGHT;

      setTheme(isInsideWork ? 'dark' : 'light');
    }

    function scheduleUpdate() {
      if (!frame) {
        frame = window.requestAnimationFrame(updateTheme);
      }
    }

    updateTheme();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);

      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [pathname]);

  // =========================================
  // MOBILE MENU
  // =========================================

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );

      window.removeEventListener(
        'resize',
        handleResize
      );
    };
  }, []);

  return (
    <header
      className={[
        'b2b-header',
        'rs-context-header',
        inter.variable,
        jetbrainsMono.variable,
      ].join(' ')}
      data-theme={theme}
      data-active-section={activeSection}
    >
      <div className="b2b-container b2b-header-inner">

        {/* BRAND */}

        <Link
          href="/"
          className="b2b-brand"
          aria-label="RootStock Technology Pvt. Ltd. home"
          onClick={() => setOpen(false)}
        >
          <div className="rs-brand-chip">
            <Image
              src="/RootStock.jpeg"
              alt=""
              width={56}
              height={56}
              priority
            />
          </div>

          <span className="rs-brand-wordmark">
            <strong>RootStock</strong>
            <small>TECHNOLOGY PVT. LTD.</small>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav
          className="b2b-desktop-nav"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* EXISTING PILOT MODAL */}

        <PilotButton className="b2b-button b2b-button-header">
          Discuss a pilot
        </PilotButton>

        {/* MOBILE MENU TOGGLE */}

        <button
          className={`b2b-menu-toggle${open ? ' is-open' : ''}`}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="b2b-mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

      </div>

      {/* MOBILE NAVIGATION */}

      <nav
        id="b2b-mobile-nav"
        className="b2b-mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ))}

        <PilotButton className="b2b-button b2b-button-primary">
          Discuss a pilot
        </PilotButton>
      </nav>

    </header>
  );
}