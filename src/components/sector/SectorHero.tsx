import type { ReactNode } from 'react';
import type { SectorBase } from '@/data/sectors';
import Breadcrumbs from './Breadcrumbs';

function Title({ sector }: { sector: SectorBase }) {
  const i = sector.title.indexOf(sector.emphasis);
  if (i === -1) return <>{sector.title}</>;
  return (
    <>
      {sector.title.slice(0, i)}
      <em>{sector.emphasis}</em>
      {sector.title.slice(i + sector.emphasis.length)}
    </>
  );
}

type Props = {
  sector: SectorBase;
  variant: 'split' | 'stack' | 'center';
  actions: ReactNode;
  /** Left column, after the actions (split only). */
  extra?: ReactNode;
  /** Right column (split only). */
  aside?: ReactNode;
  /** Full width, below the hero text. */
  below?: ReactNode;
};

export default function SectorHero({
  sector,
  variant,
  actions,
  extra,
  aside,
  below,
}: Props) {
  const heading = (
    <>
      <p className="sp-eyebrow">{sector.label}</p>
      <h1>
        <Title sector={sector} />
      </h1>
    </>
  );

  const lede = <p className="sp-lede">{sector.description}</p>;

  return (
    <section className={`sp-hero sp-hero-${variant}`}>
      <div className="sp-wrap">
        <Breadcrumbs current={sector.label} />

        {variant === 'split' && (
          <div className="sp-hero-grid">
            <div data-reveal="up">
              {heading}
              {lede}
              <div className="sp-hero-acts">{actions}</div>
              {extra}
            </div>
            <div data-reveal="up" style={{ '--reveal-i': 1 } as React.CSSProperties}>
              {aside}
            </div>
          </div>
        )}

        {variant === 'stack' && (
          <div className="sp-hero-top">
            <div data-reveal="up">{heading}</div>
            <div data-reveal="up" style={{ '--reveal-i': 1 } as React.CSSProperties}>
              {lede}
              <div className="sp-hero-acts">{actions}</div>
            </div>
          </div>
        )}

        {variant === 'center' && (
          <div className="sp-hero-center" data-reveal="up">
            {heading}
            {lede}
            <div className="sp-hero-acts">{actions}</div>
          </div>
        )}

        {below}
      </div>
    </section>
  );
}
