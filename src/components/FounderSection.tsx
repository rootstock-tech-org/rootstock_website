import Image from 'next/image';
import Link from 'next/link';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { founders, vision } from '@/data/team';
import '../app/founder-advisors.css';

const HIGHLIGHT = 'learn, see and decide';

function Vision() {
  const i = vision.indexOf(HIGHLIGHT);
  if (i === -1) return <>{vision}</>;
  return (
    <>
      {vision.slice(0, i)}
      <em>{HIGHLIGHT}</em>
      {vision.slice(i + HIGHLIGHT.length)}
    </>
  );
}

export default function FounderSection() {
  const founder = founders[0];
  if (!founder) return null;

  const hasImage = existsSync(
    path.join(process.cwd(), 'public', founder.image)
  );

  return (
    <section
      id="founder"
      className="fa-stage-wrap"
      aria-labelledby="founder-heading"
    >
      <div className="b2b-container">
        <div className="fa-stage">
          <div className="fa-text">
            <p className="fa-eyebrow">From our founder</p>

            <h2 id="founder-heading" className="fa-quote">
              <Vision />
            </h2>

            <div className="fa-sign">
              {hasImage && (
                <Image
                  className="fa-avatar"
                  src={founder.image}
                  alt={founder.name}
                  width={112}
                  height={112}
                />
              )}
              <div>
                <h3>{founder.name}</h3>
                <p>{founder.role}</p>
              </div>
            </div>
          </div>

          <div className="fa-cta">
            <Link href="/about" className="fa-team-btn">
              Meet the team <span aria-hidden="true">→</span>
            </Link>
            <small>The people behind the work</small>
          </div>
        </div>
      </div>
    </section>
  );
}
