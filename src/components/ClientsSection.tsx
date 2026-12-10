
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { clients, clientGroups } from '@/data/clients';

export default function ClientsSection() {
  const duration = clients.length * 3.6;

  return (
    <section
      id="clients"
      className="calm-clients"
      aria-labelledby="clients-heading"
    >
      <div className="b2b-container">

        <div className="clients-heading-row">
          <div className="clients-heading-copy">
            <h2 id="clients-heading">
              Selected clients &amp; collaborators
            </h2>

            <span
              className="clients-heading-rule"
              aria-hidden="true"
            />

            <p className="clients-subheading">
              Across manufacturing, financial services and education
            </p>
          </div>
        </div>

        <div
          className="clients-marquee"
          style={{
            '--clients-duration': `${duration}s`,
          } as CSSProperties}
        >
          <div className="clients-marquee-track">
            {[0, 1].map(copy => (
              <ul
                key={copy}
                className={`clients-marquee-list${copy === 1 ? ' is-duplicate' : ''}`}
                aria-hidden={copy === 1 ? true : undefined}
                aria-label={copy === 0 ? 'Clients and collaborators' : undefined}
              >
                {clients.map(client => {
                  const sector = clientGroups.find(
                    group => group.sector === client.sector
                  )?.label;

                  return (
                    <li
                      key={client.name}
                      className="clients-logo-tile"
                      title={`${client.name} — ${sector ?? client.sector}`}
                    >
                      <Image
                        src={client.logo}
                        alt={copy === 0 ? client.name : ''}
                        width={140}
                        height={56}
                        loading="lazy"
                      />
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}