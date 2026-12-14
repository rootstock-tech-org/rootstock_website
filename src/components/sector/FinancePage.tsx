import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { finance as sector } from '@/data/sectors';
import { ActionButton, InternalLink, PilotAction } from './Actions';
import BentoCard from './BentoCard';
import CopilotPlayer from './CopilotPlayer';
import ProductIndex from './ProductIndex';
import SectorCta from './SectorCta';
import SectorHero from './SectorHero';
import '@/app/sector-pages.css';

export default function FinancePage() {
  const { research, trading, guardrails } = sector;
  const fin = research.finsight;

  return (
    <div className="home-page sp sp-fi">
      <Header activeSection="solutions" />

      <main>
        <SectorHero
          sector={sector}
          variant="center"
          actions={
            <>
              <ActionButton
                action={{
                  label: 'Explore Finance Copilot',
                  href: sector.heroAction.href,
                }}
              />
              <PilotAction style="line">
                Discuss a pilot <span aria-hidden="true">↗</span>
              </PilotAction>
            </>
          }
          below={<CopilotPlayer items={sector.copilots} />}
        />

        <section className="sp-guard" aria-labelledby="sp-guard-heading">
          <div className="sp-wrap sp-guard-grid">
            <div data-reveal="up">
              <p className="sp-eyebrow">{guardrails.eyebrow}</p>
              <h2 id="sp-guard-heading">{guardrails.title}</h2>
            </div>

            <ul className="sp-g-list" data-reveal="up" style={{ '--reveal-i': 1 } as React.CSSProperties}>
              {guardrails.tiles.map((tile) => (
                <li key={tile.title}>
                  <b>{tile.title}</b>
                  <span>{tile.source}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ProductIndex label="Finance" items={sector.index} />

        <section className="sp-sec">
          <div className="sp-wrap">
            <div className="sp-sec-h" data-reveal="up">
              <div>
                <p className="sp-eyebrow">{research.eyebrow}</p>
                <h2>{research.title}</h2>
              </div>
              <p>{research.lead}</p>
            </div>

            <div className="sp-bento">
              <div className="sp-s8">
                <BentoCard card={research.assistant} />
              </div>

              <article className="sp-card sp-card-text sp-finsight sp-s4" id={fin.id} data-reveal="up">
                <div className="sp-card-body">
                  <div className="sp-card-kick">
                    <small>{fin.kicker}</small>
                  </div>
                  <h3>{fin.title}</h3>
                  <p className="sp-card-tl">{fin.tagline}</p>
                  <p className="sp-card-sum">{fin.description}</p>
                  <ul>
                    {fin.bullets.map((b) => (
                      <li key={b.text}>
                        <span>
                          {b.label && <b>{b.label}</b>}
                          {b.label ? ' — ' : ''}
                          {b.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="sp-acts">
                    <InternalLink href={fin.href} style="dark">
                      Explore {fin.title}
                    </InternalLink>
                  </div>
                </div>
              </article>

              <div className="sp-s12">
                <BentoCard card={research.chart} wide />
              </div>
            </div>
          </div>
        </section>

        <section className="sp-sec sp-sec-last">
          <div className="sp-wrap">
            <div className="sp-sec-h" data-reveal="up">
              <div>
                <p className="sp-eyebrow">{trading.eyebrow}</p>
                <h2>{trading.title}</h2>
              </div>
              <p>{trading.lead}</p>
            </div>

            <div className="sp-bento">
              <div className="sp-s6">
                <BentoCard card={trading.strategy} />
              </div>
              <div className="sp-s6">
                <BentoCard card={trading.investing} />
              </div>
              <div className="sp-s12">
                <BentoCard card={trading.logs} wide />
              </div>
            </div>
          </div>
        </section>

        <SectorCta title={sector.cta.title} lead={sector.cta.lead} />
      </main>

      <Footer />
    </div>
  );
}
