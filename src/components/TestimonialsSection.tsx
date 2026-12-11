'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { placeholderTestimonials as testimonials } from '@/data/testimonials';

export default function TestimonialsSection() {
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
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`home-testimonials${animationReady ? ' is-ready' : ''}${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="b2b-container">
        <h2 id="testimonials-heading">
          What our advisors say
        </h2>

        <span
          className="home-testimonials-rule"
          aria-hidden="true"
        />

        <div
          className="home-testimonials-grid"
          style={{
            '--testimonial-columns': Math.min(testimonials.length, 3),
          } as CSSProperties}
        >
          {testimonials.map((testimonial, index) => (
            <article
              key={`${testimonial.name}-${index}`}
              className="home-testimonial"
              style={{
                '--testimonial-index': index,
              } as CSSProperties}
            >
              <blockquote className="home-testimonial-quote">
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
              </blockquote>

              <div className="home-testimonial-person">
                <p className="home-testimonial-name">
                  {testimonial.name}
                </p>

                <p className="home-testimonial-role">
                  {[testimonial.role, testimonial.company]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}