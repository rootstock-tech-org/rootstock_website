import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { existsSync } from 'node:fs';
import path from 'node:path';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutReveal from '@/components/AboutReveal';
import {
  founders,
  mentors,
  teamMembers,
  vision,
} from '@/data/team';
import './about.css';

export const metadata: Metadata = {
  title: 'About Us | RootStock Technology',
  description:
    'Meet the founders and research direction team behind RootStock Technology.',
};

const HUES = [
  ['#d9eef1', '#bfe1e6'],
  ['#e3f1da', '#cde6bf'],
  ['#e6eee9', '#d3e2d9'],
  ['#dcebf3', '#c4dceb'],
  ['#e9f0dd', '#d6e5c3'],
  ['#d9efe9', '#bde3d8'],
  ['#e4ecf0', '#cfdde4'],
];

const hasPhoto = (image: string) =>
  existsSync(path.join(process.cwd(), 'public', image));

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

const pad = (n: number) => String(n).padStart(2, '0');

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

function Avatar({
  image,
  name,
  index,
  className,
  size,
}: {
  image: string;
  name: string;
  index: number;
  className: string;
  size: number;
}) {
  if (hasPhoto(image)) {
    return (
      <Image
        src={image}
        alt={name}
        width={size}
        height={size}
        className={className}
      />
    );
  }
  const [h1, h2] = HUES[index % HUES.length];
  return (
    <span
      className={`${className} about-initials`}
      style={
        { '--h1': h1, '--h2': h2 } as React.CSSProperties
      }
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

function LinkedInLink({
  href,
  name,
}: {
  href?: string;
  name: string;
}) {
  if (!href) return null;
  return (
    <a
      className="about-li"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
    >
      <LinkedInIcon />
    </a>
  );
}

export default function AboutPage() {
  const founder = founders[0];
  const total = founders.length + mentors.length + teamMembers.length;

  return (
    <div className="home-page about-page">
      <AboutReveal />
      <Header />

      <main>
        {/* 1. Hero */}
        <section
          className="about-hero"
          aria-labelledby="about-heading"
        >
          <div className="b2b-container">
            <p className="about-eyebrow rv">ABOUT ROOTSTOCK</p>

            <h1 id="about-heading" className="rv" style={{ '--d': '.06s' } as React.CSSProperties}>
              The people behind the work
            </h1>

            <p className="about-sub rv" style={{ '--d': '.12s' } as React.CSSProperties}>
              Incubated at the IIIT Delhi Innovation and
              Incubation Centre, New Delhi
            </p>

            <div className="about-stack rv" style={{ '--d': '.18s' } as React.CSSProperties}>
              {founders.map((p, i) => (
                <Avatar
                  key={p.id}
                  image={p.image}
                  name={p.name}
                  index={i}
                  size={112}
                  className="about-stack-item"
                />
              ))}
              {mentors.map((p, i) => (
                <Avatar
                  key={p.id}
                  image={p.image}
                  name={p.name}
                  index={i + 1}
                  size={112}
                  className="about-stack-item"
                />
              ))}
              {teamMembers.map((p, i) => (
                <Avatar
                  key={p.id}
                  image={p.image}
                  name={p.name}
                  index={i}
                  size={112}
                  className="about-stack-item"
                />
              ))}
            </div>

            <p className="about-stack-note rv" style={{ '--d': '.22s' } as React.CSSProperties}>
              {total} PEOPLE · ONE TEAM
            </p>
          </div>
        </section>

        {/* 2. Founder band */}
        {founder && (
          <section
            className="about-band"
            aria-labelledby="about-founder-heading"
          >
            <div className="b2b-container about-band-grid">
              <div className="about-arch rv">
                {hasPhoto(founder.image) ? (
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    width={440}
                    height={550}
                    priority
                  />
                ) : (
                  <span
                    className="about-arch-fallback"
                    aria-hidden="true"
                  >
                    {initials(founder.name)}
                  </span>
                )}
              </div>

              <div>
                <p className="about-eyebrow about-eyebrow-lime rv">
                  FOUNDER
                </p>
                <h2 id="about-founder-heading" className="rv" style={{ '--d': '.06s' } as React.CSSProperties}>
                  {founder.name}
                </h2>
                <p className="about-founder-role rv" style={{ '--d': '.1s' } as React.CSSProperties}>
                  {founder.role}
                </p>
                <p className="about-founder-bio rv" style={{ '--d': '.14s' } as React.CSSProperties}>
                  {founder.bio}
                </p>

                <div className="about-vision rv" style={{ '--d': '.18s' } as React.CSSProperties}>
                  <small>OUR VISION</small>
                  {vision}
                </div>

                {founder.linkedin && (
                  <div className="about-founder-acts rv" style={{ '--d': '.22s' } as React.CSSProperties}>
                    <a
                      className="about-btn-li"
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founder.name} on LinkedIn`}
                    >
                      <LinkedInIcon /> Connect on LinkedIn
                    </a>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        <div className="b2b-container">
          {/* 3. Mentors */}
          <div className="about-sec-h">
            <span className="about-sec-n">02 — MENTORS</span>
            <h2 id="about-mentors-heading" className="rv">
              Research Direction Team
            </h2>
            <p className="rv">
              Academic and industry advisors who guide
              RootStock&rsquo;s research.
            </p>
          </div>

          <section
            className="about-rows"
            aria-labelledby="about-mentors-heading"
          >
            {mentors.map((m, i) => (
              <article key={m.id} className="about-row rv">
                <span className="about-row-i">{pad(i + 1)}</span>
                <Avatar
                  image={m.image}
                  name={m.name}
                  index={i}
                  size={336}
                  className="about-row-photo"
                />
                <div>
                  <h3>{m.name}</h3>
                  <p className="about-row-role">{m.role}</p>
                </div>
                <p className="about-row-bio">{m.bio}</p>
                {m.linkedin ? (
                  <LinkedInLink href={m.linkedin} name={m.name} />
                ) : (
                  <span aria-hidden="true" />
                )}
              </article>
            ))}
          </section>

          {/* 4. Team */}
          <div className="about-sec-h">
            <span className="about-sec-n">03 — TEAM</span>
            <h2 id="about-team-heading" className="rv">
              Meet the Team
            </h2>
            <p className="rv">
              The people behind the research, engineering and
              innovation at RootStock Technology.
            </p>
          </div>

          <section
            className="about-names"
            aria-labelledby="about-team-heading"
          >
            {teamMembers.map((t, i) => (
              <article
                key={t.id}
                className="about-nm rv"
                style={{ '--d': `${(i % 4) * 0.06}s` } as React.CSSProperties}
              >
                <Avatar
                  image={t.image}
                  name={t.name}
                  index={i}
                  size={112}
                  className="about-nm-avatar"
                />
                <h3>{t.name}</h3>
              </article>
            ))}
          </section>

          {/* 5. Closing */}
          <section className="about-closing">
            <p>Want to build with the people behind RootStock?</p>
            <div className="about-ends">
              <Link href="/careers" className="about-textlink">
                Explore careers &rarr;
              </Link>
              <Link href="/#contact" className="about-textlink">
                Get in touch &rarr;
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
