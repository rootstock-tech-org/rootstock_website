import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { existsSync } from 'node:fs';
import path from 'node:path';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { founders, mentors, vision } from '@/data/team';
import './about.css';

export const metadata: Metadata = {
  title: 'About Us | RootStock Technology',
  description:
    'Meet the founders and research direction team behind RootStock Technology.',
};

function TeamPhoto({
  image,
  name,
  width,
  height,
}: {
  image: string;
  name: string;
  width: number;
  height: number;
}) {
  const hasImage = existsSync(
    path.join(process.cwd(), 'public', image)
  );

  return hasImage ? (
    <Image
      src={image}
      alt={name}
      width={width}
      height={height}
    />
  ) : (
    <span className="about-photo-placeholder">
      Photograph
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="home-page about-page">
      <Header />

      <main className="about-main">
        <div className="b2b-container">

          <section
            className="about-intro"
            aria-labelledby="about-heading"
          >
            <p className="about-eyebrow">
              ABOUT ROOTSTOCK
            </p>

            <h1 id="about-heading">
              The people behind the work
            </h1>

            <p className="about-intro-description">
              Incubated at the IIIT Delhi Innovation and
              Incubation Centre, New Delhi
            </p>

            <span className="about-rule" aria-hidden="true" />
          </section>

          <section
            className="about-founders"
            aria-label="Our founders"
          >
            {founders.map((founder) => (
              <article
                key={founder.id}
                className="about-founder"
              >
                <div className="about-founder-photo">
                  <TeamPhoto
                    image={founder.image}
                    name={founder.name}
                    width={200}
                    height={250}
                  />
                </div>

                <p className="about-founder-label">
                  Director – R&D, RootStock Technology
                </p>

                <h2>{founder.name}</h2>

                <p className="about-founder-bio">
                  {founder.bio}
                </p>

                {founder.linkedin && (
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="about-link"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </article>
            ))}
          </section>

          <section
            className="about-vision"
            aria-labelledby="about-vision-heading"
          >
            <h2 id="about-vision-heading">
              Why we started RootStock
            </h2>

            <p>{vision}</p>
          </section>

          <section
            className="about-mentors"
            aria-labelledby="about-mentors-heading"
          >
            <h2 id="about-mentors-heading">
              Research Direction Team
            </h2>

            <span className="about-rule" aria-hidden="true" />

            <div className="about-mentors-grid">
              {mentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className="about-mentor"
                >
                  <div className="about-mentor-photo">
                    <TeamPhoto
                      image={mentor.image}
                      name={mentor.name}
                      width={240}
                      height={240}
                    />
                  </div>

                  <h3>{mentor.name}</h3>

                  <p className="about-mentor-role">
                    {mentor.role}
                  </p>

                  <p className="about-mentor-bio">
                    {mentor.bio}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <div className="about-bottom-links">
            <Link href="/careers" className="about-link">
              Explore careers &rarr;
            </Link>

            <Link href="/#contact" className="about-link">
              Get in touch &rarr;
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

