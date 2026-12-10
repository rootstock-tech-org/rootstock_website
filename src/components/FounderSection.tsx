
import Image from 'next/image';
import Link from 'next/link';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { founders, vision } from '@/data/team';

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="home-founder"
      aria-labelledby="founder-heading"
    >
      <div className="b2b-container">

        <span className="home-founder-rule" aria-hidden="true" />

        <h2 id="founder-heading" className="home-founder-heading">
          {vision}
        </h2>

        <div className="home-founder-people">
          {founders.map((founder) => {
            const hasImage = existsSync(
              path.join(process.cwd(), 'public', founder.image)
            );

            return (
              <div className="home-founder-person" key={founder.id}>

                <div className="home-founder-portrait">
                  {hasImage ? (
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      width={64}
                      height={80}
                    />
                  ) : (
                    <span>Photo</span>
                  )}
                </div>

                <div className="home-founder-details">
                  <h3>{founder.name}</h3>
                  <p>{founder.role}</p>
                </div>

              </div>
            );
          })}
        </div>

        <Link href="/about" className="home-founder-team-link">
          Meet the team <span aria-hidden="true">→</span>
        </Link>

      </div>
    </section>
  );
}