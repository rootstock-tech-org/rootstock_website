
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const industries = [
  {
    id: 'education',
    title: 'Education & training',
    description: 'AI tutors · Interactive labs',
    href: '/solutions/education',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Computer vision · Site cameras',
    href: '/solutions/manufacturing',
  },
  {
    id: 'finance',
    title: 'Financial services',
    description: 'AI assistants · Research assistant',
    href: '/solutions/financial-services',
  },
];

const foundations = [
  {
    id: 'camera',
    title: 'AI edge-cloud continuum',
  },
  {
    id: 'digital-twins',
    title: 'Goal-driven digital twins',
  },
];

export default function IndustryTree() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animationReady, setAnimationReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (
      !section ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    setAnimationReady(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industry-tree"
      className={`home-industry-tree${animationReady ? ' is-ready' : ''}${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="industry-tree-heading"
    >
      <div className="b2b-container">

        <div className="home-tree-heading">
          <p className="home-tree-eyebrow">
            HOW IT FITS TOGETHER
          </p>

          <h2 id="industry-tree-heading">
            One foundation, three industries
          </h2>

          <span className="home-tree-rule" aria-hidden="true" />

          <p className="home-tree-description">
            The same core technology grows into AI for each field we work in.
          </p>
        </div>

        <div className="home-tree-diagram">

          <svg
            className="home-tree-artwork"
            viewBox="0 0 1000 600"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >

            {/* Pale circuit-board tree */}
            <g
              className="home-tree-trunk"
              fill="none"
              stroke="#e4ecdf"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Central trunk */}
              <path d="M500 475 V100" />

              {/* Upper circuit branches */}
              <path d="M500 335 L455 290 V180 L430 145 V110" />
              <path d="M500 335 L545 290 V180 L570 145 V110" />

              <path d="M455 290 L400 240 V155" />
              <path d="M545 290 L600 240 V155" />

              <path d="M400 240 H365 L340 200" />
              <path d="M600 240 H635 L660 200" />

              {/* Middle circuit branches */}
              <path d="M500 390 H425 V325 L350 260" />
              <path d="M500 390 H575 V325 L650 260" />

              <path d="M425 390 H345 L300 345" />
              <path d="M575 390 H655 L700 345" />

              {/* Lower circuit branches */}
              <path d="M500 440 H375 L330 410 L280 430" />
              <path d="M500 440 H625 L670 410 L720 430" />

              <path d="M375 440 L350 480" />
              <path d="M625 440 L650 480" />

              {/* Roots */}
              <path d="M485 440 V485 Q485 530 420 545 L145 590" />
              <path d="M515 440 V485 Q515 530 580 545 L855 590" />

              <path d="M500 475 Q500 540 440 560 L370 580" />
              <path d="M500 475 Q500 540 560 560 L630 580" />

              {/* Circuit endpoints */}
              <g fill="#e4ecdf" stroke="none">
                <circle cx="500" cy="100" r="22" />
                <circle cx="430" cy="110" r="15" />
                <circle cx="570" cy="110" r="15" />
                <circle cx="400" cy="155" r="18" />
                <circle cx="600" cy="155" r="18" />
                <circle cx="340" cy="200" r="16" />
                <circle cx="660" cy="200" r="16" />
                <circle cx="350" cy="260" r="20" />
                <circle cx="650" cy="260" r="20" />
                <circle cx="300" cy="345" r="15" />
                <circle cx="700" cy="345" r="15" />
                <circle cx="280" cy="430" r="18" />
                <circle cx="720" cy="430" r="18" />
                <circle cx="350" cy="480" r="13" />
                <circle cx="650" cy="480" r="13" />
              </g>
            </g>

            {/* Central manufacturing stem */}
            <path
              className="home-tree-path home-tree-stem"
              d="M500 490 L500 55"
              pathLength="1"
            />

            {/* Inner foundation branches */}
            <path
              className="home-tree-path home-tree-inner"
              d="M500 440 C500 365 335 370 335 215"
              pathLength="1"
            />

            <path
              className="home-tree-path home-tree-inner"
              d="M500 440 C500 365 665 370 665 215"
              pathLength="1"
            />

            {/* Outer industry branches */}
            <path
              className="home-tree-path home-tree-outer"
              d="M500 375 C500 240 170 275 170 80"
              pathLength="1"
            />

            <path
              className="home-tree-path home-tree-outer"
              d="M500 375 C500 240 830 275 830 80"
              pathLength="1"
            />

            {/* Industry nodes */}
            <circle
              className="home-tree-node home-tree-node-centre"
              cx="500"
              cy="55"
              r="17"
            />

            <circle
              className="home-tree-node"
              cx="170"
              cy="80"
              r="20"
            />

            <circle
              className="home-tree-node"
              cx="830"
              cy="80"
              r="20"
            />

            {/* Foundation nodes */}
            <circle
              className="home-tree-node"
              cx="335"
              cy="215"
              r="9"
            />

            <circle
              className="home-tree-node"
              cx="665"
              cy="215"
              r="9"
            />

          </svg>

          {/* Industry labels */}
          {industries.map((industry) => (
            <div
              key={industry.id}
              className={`home-tree-label home-tree-label-${industry.id}`}
            >
              <h3>
                <Link href={industry.href}>
                  {industry.title}
                </Link>
              </h3>

              <p>{industry.description}</p>
            </div>
          ))}

          {/* Shared foundation labels */}
          {foundations.map((foundation) => (
            <div
              key={foundation.id}
              className={`home-tree-label home-tree-label-${foundation.id}`}
            >
              <h3>{foundation.title}</h3>
              <p>Shared foundation</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}