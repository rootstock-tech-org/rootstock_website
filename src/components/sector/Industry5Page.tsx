import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { industry5 as sector } from '@/data/sectors';
import { ActionButton, InternalLink, PilotAction } from './Actions';
import AutoVideo from './AutoVideo';
import ProductIndex from './ProductIndex';
import SectorCta from './SectorCta';
import SectorHero from './SectorHero';
import SpecCard from './SpecCard';
import '@/app/sector-pages.css';

export default function Industry5Page() {
  const ss = sector.safesee;
  const weld = sector.weld;

  return (
    <div className="home-page sp sp-in">
      <Header activeSection="solutions" />

      <main>
        <SectorHero
          sector={sector}
          variant="stack"
          actions={
            <>
              <PilotAction style="dark">
                Discuss a pilot <span aria-hidden="true">↗</span>
              </PilotAction>
              <a className="sp-btn sp-btn-line" href={`#${ss.id}`}>
                See {ss.title} in action
              </a>
            </>
          }
          below={
            <nav className="sp-flow" aria-label="Products by stage" data-reveal="up">
              {sector.flow.map((step) => (
                <a href={`#${step.id}`} key={step.id}>
                  <small>
                    {step.number} · {step.stage}
                  </small>
                  <b>{step.name}</b>
                  <span>{step.blurb}</span>
                </a>
              ))}
            </nav>
          }
        />

        <ProductIndex label={sector.label} items={sector.index} />

        <section className="sp-safesee" id={ss.id}>
          <div className="sp-wrap">
            <div className="sp-ss-grid">
              <div data-reveal="up">
                <p className="sp-eyebrow">Flagship · Computer vision</p>
                <h2>{ss.title}</h2>
                <p className="sp-ss-sum">{ss.summary}</p>

                <div className="sp-caps">
                  {ss.capabilities.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>

                <div className="sp-acts">
                  <ActionButton action={ss.action} style="lime" />
                  <InternalLink href={ss.caseStudyHref} style="ghost">
                    Read the case study
                  </InternalLink>
                </div>
              </div>

              <div
                className="sp-player"
                data-reveal="up"
                style={{ '--reveal-i': 1 } as React.CSSProperties}
              >
                <span className="sp-demo-badge">
                  <i aria-hidden="true" />
                  DEMO
                </span>
                <AutoVideo src={ss.video.src} alt={ss.video.alt} />
              </div>
            </div>

            <div className="sp-evidence" data-reveal="up">
              <div className="sp-evidence-h">
                <div>
                  <h3>In deployment: {ss.proof.title}</h3>
                  <p>{ss.proof.summary}</p>
                </div>
                <InternalLink href={ss.caseStudyHref}>
                  Open the case study
                </InternalLink>
              </div>

              <div className="sp-strip">
                {ss.proof.shots.map((shot) => (
                  <figure key={shot.src}>
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      width={shot.width}
                      height={shot.height}
                      sizes="(max-width: 760px) 50vw, (max-width: 1080px) 33vw, 16vw"
                    />
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sp-erp">
          <div className="sp-wrap">
            <div className="sp-sec-h" data-reveal="up">
              <div>
                <p className="sp-eyebrow">{sector.specsIntro.eyebrow}</p>
                <h2>{sector.specsIntro.title}</h2>
              </div>
              <p>{sector.specsIntro.lead}</p>
            </div>

            {sector.specs.map((spec) => (
              <SpecCard key={spec.id} spec={spec} />
            ))}
          </div>
        </section>

        <section className="sp-weld" id={weld.id}>
          <div className="sp-wrap">
            <div className="sp-weld-card" data-reveal="up">
              <div>
                <p className="sp-eyebrow">Quality inspection</p>
                <h3>{weld.title}</h3>
                <p className="sp-weld-sum">{weld.summary}</p>
                <div className="sp-tags">
                  {weld.tags.map((t) => (
                    <span className="sp-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="sp-acts">
                  <InternalLink href={weld.caseStudyHref}>
                    Read the case study
                  </InternalLink>
                </div>
              </div>

              <div className="sp-films">
                {weld.shots.map((shot) => (
                  <figure key={shot.src}>
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      width={shot.width}
                      height={shot.height}
                      sizes="(max-width: 980px) 50vw, 30vw"
                    />
                    <figcaption>{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sp-golive">
          <div className="sp-wrap sp-gl-grid">
            <div data-reveal="up">
              <p className="sp-eyebrow">How we deploy</p>
              <h2>{sector.golive.title}</h2>
            </div>

            <div data-reveal="up" style={{ '--reveal-i': 1 } as React.CSSProperties}>
              <ol className="sp-tl3">
                {sector.golive.steps.map((step, i) => (
                  <li key={step.label}>
                    <small>STEP {i + 1}</small>
                    <b>{step.label}</b>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
              <p className="sp-gl-note">{sector.golive.note}</p>
            </div>
          </div>
        </section>

        <SectorCta title={sector.cta.title} lead={sector.cta.lead} />
      </main>

      <Footer />
    </div>
  );
}
