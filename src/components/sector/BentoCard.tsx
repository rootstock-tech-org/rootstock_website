'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { FinanceCard } from '@/data/sectors';
import { InternalLink, PilotAction } from './Actions';
import Frame from './Frame';

/** Product card with a screenshot pager, kicker, summary, tags and actions. */
export default function BentoCard({
  card,
  wide,
}: {
  card: FinanceCard;
  wide?: boolean;
}) {
  const [active, setActive] = useState(0);
  const shot = card.shots[active];

  return (
    <article
      id={card.id}
      className={`sp-card${wide ? ' sp-card-wide' : ''}`}
      data-reveal="up"
    >
      <div className="sp-card-vis">
        <Frame label={card.title}>
          <Image
            src={shot.src}
            alt={shot.caption}
            width={shot.width}
            height={shot.height}
            sizes="(max-width: 980px) 100vw, 50vw"
          />
        </Frame>

        {card.shots.length > 1 && (
          <div className="sp-pager" role="group" aria-label={`${card.title} screenshots`}>
            {card.shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className={i === active ? 'on' : undefined}
                aria-label={`Show: ${s.caption}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="sp-card-body">
        <div className="sp-card-kick">
          <small>{card.kicker}</small>
          {card.live && (
            <span className="sp-live">
              <i aria-hidden="true" />
              {card.live}
            </span>
          )}
        </div>

        <h3>{card.title}</h3>
        <p className="sp-card-tl">{card.tagline}</p>
        <p className="sp-card-sum">{card.summary}</p>

        <div className="sp-tags">
          {card.tags.map((tag) => (
            <span className="sp-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <p className="sp-cap" aria-live="polite">
          {shot.caption}
        </p>

        <div className="sp-acts">
          <InternalLink href={card.caseStudyHref}>
            Read the case study
          </InternalLink>
          <PilotAction>Request a demo →</PilotAction>
        </div>
      </div>
    </article>
  );
}
