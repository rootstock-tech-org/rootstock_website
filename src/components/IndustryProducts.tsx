import Image from 'next/image';
import Link from 'next/link';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PilotButton from '@/components/PilotButton';

import type { Project } from '@/data/projects';
import { industryDetails, productActions } from '@/data/industry';

import '@/app/industry-products.css';


export { industryDetails };

// =========================================
// INDUSTRY PAGE
// =========================================

export default function IndustryProducts({
  project,
}: {
  project: Project;
}) {

  const details = industryDetails[project.id];

  return (
    <>
      <Header activeSection="solutions" />

      <main className="ip-page">

        {/* =================================
            INDUSTRY HERO
            ================================= */}

        <section className="ip-hero">

          <div className="ip-container">

            <Link
              href="/#work"
              className="ip-back-link"
            >
              <span aria-hidden="true">←</span>
              All solutions
            </Link>

            <div className="ip-hero-content">

              <p className="ip-eyebrow">
                {details.eyebrow}
              </p>

              <h1>
                {details.title}
              </h1>

              <p className="ip-hero-description">
                {details.description}
              </p>

              <div className="ip-hero-actions">

                <a
                  href="#industry-products"
                  className="ip-button ip-button-primary"
                >
                  Explore products
                  <span aria-hidden="true">↓</span>
                </a>

                <PilotButton className="ip-button ip-button-secondary">
                  Discuss a pilot
                  <span aria-hidden="true">↗</span>
                </PilotButton>

              </div>

            </div>

            <div className="ip-hero-bottom">

              <span>
                ROOTSTOCK TECHNOLOGY
              </span>

              <span>
                {String(project.products.length).padStart(2, '0')}
                {' '}
                {project.products.length === 1
                  ? 'PRODUCT'
                  : 'PRODUCTS'}
              </span>

            </div>

          </div>

        </section>


        {/* =================================
            PRODUCT SHOWCASE
            ================================= */}

        <section
          id="industry-products"
          className="ip-products"
        >

          <div className="ip-container">

            <div className="ip-section-heading">

              <p className="ip-eyebrow">
                OUR PRODUCTS
              </p>

              <h2>
                Explore what we build.
              </h2>

              <p>
                Discover our platforms and see
                how they work in practice.
              </p>

            </div>


            <div className="ip-product-list">

              {project.products.map((product, index) => {

                const action =
                  productActions[product.id] || {
                    label: 'Request a demo',
                  };

                return (

                  <article
                    key={product.id}
                    id={product.id}
                    className={`ip-product${
                      index % 2 === 1
                        ? ' ip-product-reverse'
                        : ''
                    }`}
                  >

                    {/* Product demonstration */}

                    <div className="ip-product-media">

                      {product.media.type === 'video' ? (

                        <video
                          src={product.media.src}
                          aria-label={product.media.alt}
                          muted
                          loop
                          playsInline
                          controls
                          preload="metadata"
                          className="ip-media-video"
                        />

                      ) : (

                        <Image
                          src={product.media.src}
                          alt={product.media.alt}
                          fill
                          sizes="(max-width: 900px) 100vw, 60vw"
                          className="ip-media-image"
                        />

                      )}

                    </div>


                    {/* Product information */}

                    <div className="ip-product-content">

                      <div className="ip-product-meta">

                        <span className="ip-product-number">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span className="ip-product-category">
                          {project.category}
                        </span>

                      </div>

                      <h3>
                        {product.title}
                      </h3>

                      <p className="ip-product-description">
                        {product.summary}
                      </p>

                      {product.metric && (

                        <div className="ip-product-metric">

                          <strong>
                            {product.metric}
                          </strong>

                          {product.metricLabel && (
                            <span>
                              {product.metricLabel}
                            </span>
                          )}

                        </div>

                      )}

                      {product.client && (

                        <p className="ip-product-client">
                          {product.client}
                        </p>

                      )}

                      <div className="ip-product-actions">

                        {action.href ? (

                          <a
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ip-button ip-button-primary"
                          >
                            {action.label}
                            <span aria-hidden="true">↗</span>
                          </a>

                        ) : (

                          <PilotButton className="ip-button ip-button-primary">
                            {action.label}
                            <span aria-hidden="true">↗</span>
                          </PilotButton>

                        )}

                      </div>

                    </div>

                  </article>

                );

              })}

            </div>

          </div>

        </section>


        {/* =================================
            DISCUSS A PILOT
            ================================= */}

        <section className="ip-pilot">

          <div className="ip-container">

            <div className="ip-pilot-content">

              <p className="ip-eyebrow">
                LET&apos;S WORK TOGETHER
              </p>

              <h2>
                Let&apos;s build something meaningful.
              </h2>

              <p>
                Tell us about your requirements.
                We&apos;ll explore how our technology
                can support your organisation.
              </p>

              <PilotButton className="ip-button ip-button-primary">
                Discuss a pilot
                <span aria-hidden="true">↗</span>
              </PilotButton>

            </div>

          </div>

        </section>

      </main>

      <Footer />

    </>
  );

}