import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { edtech as sector } from '@/data/sectors';
import { ActionButton, PilotAction } from './Actions';
import AutoVideo from './AutoVideo';
import Frame from './Frame';
import ProductChapter from './ProductChapter';
import ProductIndex from './ProductIndex';
import SectorCta from './SectorCta';
import SectorHero from './SectorHero';
import '@/app/sector-pages.css';

export default function EdTechPage() {
  const km = sector.knowledgeMap;

  return (
    <div className="home-page sp sp-ed">
      <Header activeSection="solutions" />

      <main>
        <SectorHero
          sector={sector}
          variant="split"
          actions={
            <>
              <a className="sp-btn sp-btn-dark" href={`#${sector.tracks[0].id}`}>
                Explore the products <span aria-hidden="true">↓</span>
              </a>
              <PilotAction style="line">
                Discuss a pilot <span aria-hidden="true">↗</span>
              </PilotAction>
            </>
          }
          extra={
            <dl className="sp-count">
              {sector.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.figure}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          }
          aside={
            <div className="sp-mosaic">
              <figure className="sp-shot">
                <AutoVideo
                  src={sector.mosaic.video.src}
                  alt={sector.mosaic.video.alt}
                />
                <figcaption>{sector.mosaic.videoLabel}</figcaption>
              </figure>
              {sector.mosaic.images.map(({ image, label }) => (
                <figure className="sp-shot" key={label}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 980px) 50vw, 24vw"
                    priority
                  />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          }
        />

        <ProductIndex label={sector.label} items={sector.index} />

        {sector.tracks.map((track) => (
          <section
            key={track.id}
            id={track.id}
            className={`sp-track${track.tinted ? ' sp-labs' : ''}`}
          >
            <div className="sp-wrap">
              <div className="sp-track-h" data-reveal="up">
                <span className="sp-num">{track.number}</span>
                <h2>{track.title}</h2>
                <p>{track.intro}</p>
              </div>

              {track.chapters.map((chapter, i) => (
                <ProductChapter
                  key={chapter.id}
                  chapter={chapter}
                  flip={i % 2 === 1}
                />
              ))}
            </div>
          </section>
        ))}

        <section className="sp-km" id={km.id}>
          <div className="sp-wrap sp-km-grid">
            <div data-reveal="up">
              <p className="sp-eyebrow">{km.eyebrow}</p>
              <h2>{km.title}</h2>
              <p>{km.summary}</p>
              <div className="sp-who">
                {km.audiences.map((a) => (
                  <span key={a}>{a}</span>
                ))}
              </div>
              <ActionButton action={km.action} style="lime" />
            </div>

            <div data-reveal="up" style={{ '--reveal-i': 1 } as React.CSSProperties}>
              <Frame label={km.title}>
                <Image
                  src={km.image.src}
                  alt={km.image.alt}
                  width={km.image.width}
                  height={km.image.height}
                  sizes="(max-width: 980px) 100vw, 62vw"
                />
              </Frame>
            </div>
          </div>
        </section>

        <SectorCta title={sector.cta.title} lead={sector.cta.lead} />
      </main>

      <Footer />
    </div>
  );
}
