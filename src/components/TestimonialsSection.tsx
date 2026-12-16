import Image from 'next/image';
import type { CSSProperties } from 'react';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { placeholderTestimonials as testimonials } from '@/data/testimonials';
import TestimonialsReveal from './TestimonialsReveal';
import '../app/founder-advisors.css';

const initials = (name: string) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export default function TestimonialsSection() {
  if (testimonials.length === 0) return null;

  return (
    <TestimonialsReveal>
      <div className="b2b-container">
        <div className="fa-lift-inner">
          <div className="fa-lift-head">
            <h2 id="testimonials-heading">What our advisors say</h2>
            <i aria-hidden="true" />
          </div>

          <div className="fa-cards">
            {testimonials.map((t, index) => {
              const hasPhoto =
                !!t.image &&
                existsSync(path.join(process.cwd(), 'public', t.image));

              return (
                <article
                  key={`${t.name}-${index}`}
                  className="fa-card"
                  style={{ '--i': index } as CSSProperties}
                >
                  <span className="fa-card-q" aria-hidden="true">
                    &ldquo;
                  </span>

                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>

                  <div className="fa-who">
                    {hasPhoto ? (
                      <Image
                        src={t.image!}
                        alt={t.name}
                        width={88}
                        height={88}
                      />
                    ) : (
                      <span
                        className="fa-who-initials"
                        aria-hidden="true"
                      >
                        {initials(t.name)}
                      </span>
                    )}
                    <div>
                      <h3>{t.name}</h3>
                      {t.tag && <p className="fa-who-tag">{t.tag}</p>}
                      <p>
                        {[t.role, t.company].filter(Boolean).join(', ')}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </TestimonialsReveal>
  );
}
