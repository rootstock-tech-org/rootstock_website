'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { SiteEvent } from '@/data/events';

export interface GridEvent extends SiteEvent {
  upcoming: boolean;
  dateLong?: string;
  day?: string;
  monthYear?: string;
}

type Filter = 'all' | 'up' | 'past';

const PAGE_SIZE = 6;

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'up', label: 'Upcoming' },
  { key: 'past', label: 'Past' },
];

export default function EventsGrid({ events }: { events: GridEvent[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState(false);

  const counts: Record<Filter, number> = {
    all: events.length,
    up: events.filter((e) => e.upcoming).length,
    past: events.filter((e) => !e.upcoming).length,
  };

  const shown = events.filter((e) =>
    filter === 'all' ? true : filter === 'up' ? e.upcoming : !e.upcoming
  );
  const visible = expanded ? shown : shown.slice(0, PAGE_SIZE);
  const hidden = shown.length - visible.length;

  return (
    <section className="ev-all" aria-labelledby="more-events-heading">
      <div className="b2b-container">
        <div className="ev-all-head">
          <h2 id="more-events-heading" className="ev-h2">
            More events
          </h2>

          <div className="ev-chips" role="group" aria-label="Filter events">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className="ev-chip"
                aria-pressed={filter === f.key}
                onClick={() => {
                  setFilter(f.key);
                  setExpanded(false);
                }}
              >
                {f.label}
                <span className="ev-chip-n">{counts[f.key]}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="ev-sr" aria-live="polite">
          Showing {visible.length} of {shown.length} events
        </p>

        {visible.length > 0 ? (
          <ul className="ev-grid">
            {visible.map((event) => (
              <li key={event.id} className="ev-card">
                <div className="ev-card-media">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 760px) 120px, (max-width: 1080px) 50vw, 420px"
                  />
                  {event.date && (
                    <time className="ev-date" dateTime={event.date} aria-label={event.dateLong}>
                      <b>{event.day}</b>
                      <span>{event.monthYear}</span>
                    </time>
                  )}
                </div>

                <div className="ev-card-body">
                  <div>
                    <span className={`ev-badge ${event.upcoming ? 'ev-badge-up' : 'ev-badge-past'}`}>
                      {event.upcoming ? 'Upcoming' : 'Past event'}
                    </span>
                  </div>
                  <h3>{event.title}</h3>
                  {event.venue && (
                    <p className="ev-venue">
                      <span className="ev-sr">Venue: </span>
                      {event.venue}
                    </p>
                  )}
                  <p className="ev-desc">{event.description}</p>

                  {event.link && (
                    <a
                      className="ev-link"
                      href={event.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {event.link.label}
                      <span className="ev-sr"> about {event.title} (opens in a new tab)</span>
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="ev-empty">
            <div>
              <h3>No {filter === 'up' ? 'upcoming' : 'past'} events</h3>
              <p>Try another filter.</p>
            </div>
          </div>
        )}

        {hidden > 0 && (
          <div className="ev-more">
            <button type="button" className="ev-btn ev-btn-line" onClick={() => setExpanded(true)}>
              Show {hidden} more {hidden === 1 ? 'event' : 'events'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
