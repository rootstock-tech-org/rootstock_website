import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { events, eventsFollowLink, type SiteEvent } from '@/data/events';
import EventsGrid, { type GridEvent } from './EventsGrid';
import './events.css';

export const metadata: Metadata = {
  title: 'Events | RootStock Technology',
  description:
    'Symposiums, R&D days and partnerships from RootStock Technology, the applied AI and embodied intelligence company.',
  alternates: { canonical: '/events' },
};

// Re-check "Upcoming" / "Past" once a day without a redeploy.
export const revalidate = 86400;

const TZ = 'Asia/Kolkata';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function todayISO() {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
}

function toGridEvent(event: SiteEvent, today: string): GridEvent {
  if (!event.date) return { ...event, upcoming: false };

  const [y, m, d] = event.date.split('-').map(Number);
  return {
    ...event,
    upcoming: event.date >= today,
    dateLong: new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(y, m - 1, d))),
    day: String(d),
    monthYear: `${MONTHS[m - 1]} ${y}`,
  };
}

export default function EventsPage() {
  const today = todayISO();
  const all = events.map((e) => toGridEvent(e, today));

  // Upcoming soonest first, then past newest first, then undated events.
  const upcoming = all.filter((e) => e.upcoming).sort((a, b) => a.date!.localeCompare(b.date!));
  const past = all
    .filter((e) => !e.upcoming)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  const ordered = [...upcoming, ...past];

  const lead = ordered[0];
  const rest = ordered.slice(1);

  return (
    <div className="home-page ev">
      <Header activeSection="events" />

      <main>
        <section className="ev-hero" aria-labelledby="events-heading">
          <div className="b2b-container">
            <nav className="ev-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Events</span>
            </nav>

            <h1 id="events-heading" className="ev-title">
              Events
            </h1>
            <p className="ev-lede">
              Symposiums, R&amp;D days and partnerships from RootStock Technology.
            </p>
          </div>
        </section>

        <section className="ev-spot-sec" aria-label={lead ? (lead.upcoming ? 'Next event' : 'Latest event') : 'Events'}>
          <div className="b2b-container">
            {lead && (
              <article className="ev-spot" aria-labelledby={`spot-${lead.id}`}>
                <div className="ev-spot-media">
                  <Image
                    src={lead.image}
                    alt={lead.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 760px) 100vw, 60vw"
                  />
                </div>

                <div className="ev-spot-body">
                  <p className="ev-eyebrow">{lead.upcoming ? 'Next event' : 'Latest event'}</p>
                  <div>
                    <span className={`ev-badge ${lead.upcoming ? 'ev-badge-up' : 'ev-badge-past'}`}>
                      {lead.upcoming ? 'Upcoming' : 'Past event'}
                    </span>
                  </div>

                  <h2 id={`spot-${lead.id}`}>{lead.title}</h2>

                  <dl className="ev-spot-meta">
                    {lead.date && (
                      <div>
                        <dt>Date</dt>
                        <dd>
                          <time dateTime={lead.date}>{lead.dateLong}</time>
                        </dd>
                      </div>
                    )}
                    {lead.venue && (
                      <div>
                        <dt>Venue</dt>
                        <dd>{lead.venue}</dd>
                      </div>
                    )}
                  </dl>

                  <p className="ev-spot-desc">{lead.description}</p>

                  {lead.link && (
                    <div className="ev-spot-acts">
                      <a
                        className="ev-btn ev-btn-lime"
                        href={lead.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {lead.link.label}
                        <span className="ev-sr"> about {lead.title} (opens in a new tab)</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  )}
                </div>
              </article>
            )}

            {upcoming.length === 0 && (
              <div className="ev-empty">
                <div>
                  <h2>No upcoming events right now</h2>
                  <p>Follow RootStock Technology on LinkedIn to hear about the next one first.</p>
                </div>
                <a
                  className="ev-btn ev-btn-dark"
                  href={eventsFollowLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {eventsFollowLink.label}
                  <span className="ev-sr"> (opens in a new tab)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>
        </section>

        {rest.length > 0 && <EventsGrid events={rest} />}
      </main>

      <Footer />
    </div>
  );
}
