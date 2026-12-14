'use client';

import { useId, useState } from 'react';
import type { finance } from '@/data/sectors';
import { ActionButton } from './Actions';
import AutoVideo from './AutoVideo';
import Frame from './Frame';

type Copilot = (typeof finance)['copilots'][number];

/** Demo video in a browser frame with every deployment listed as an accessible tab. */
export default function CopilotPlayer({ items }: { items: Copilot[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const current = items[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % items.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + items.length) % items.length;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <div className="sp-cp" id="fi-copilot" data-reveal="up">
      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${active}`}
      >
        <Frame label={current.title}>
          <AutoVideo
            key={current.video.src}
            src={current.video.src}
            alt={current.video.alt}
          />
        </Frame>
      </div>

      <div className="sp-cp-list" role="tablist" aria-label="Finance Copilot deployments">
        {items.map((item, i) => {
          const on = i === active;
          return (
            <div
              key={item.id}
              role="presentation"
              className={`sp-cp-item${on ? ' on' : ''}`}
            >
              <span className="sp-cp-prog" aria-hidden="true" />
              <button
                type="button"
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${uid}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <small>{item.kicker}</small>
                <b>{item.title}</b>
                <p>{item.summary}</p>
              </button>
              {on && (
                <span className="sp-cp-act">
                  <ActionButton action={item.action} style="link" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
