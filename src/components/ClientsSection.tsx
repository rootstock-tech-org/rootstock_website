import { clients, clientGroups } from '@/data/clients';
import ClientsRail, { type RailItem } from './ClientsRail';

const AREA = 5200;
const MAX_H = 62;
const MAX_W = 180;

// Give every logo roughly the same visual area rather than the same box.
function opticalSize(aspect: number) {
  let h = Math.sqrt(AREA / aspect);
  let w = h * aspect;
  const k = Math.min(1, MAX_H / h, MAX_W / w);
  h *= k;
  w *= k;
  return { width: Math.round(w), height: Math.round(h) };
}

export default function ClientsSection() {
  const items: RailItem[] = clients.map((client) => {
    const sector =
      clientGroups.find((g) => g.sector === client.sector)?.label ??
      client.sector;
    return {
      name: client.name,
      short: client.short,
      logo: client.logo,
      sector,
      ...opticalSize(client.aspect),
    };
  });

  return (
    <section
      id="clients"
      className="calm-clients"
      aria-labelledby="clients-heading"
    >
      <div className="b2b-container">
        <div className="clients-head">
          <small>Trusted by</small>
          <h2 id="clients-heading">
            Selected clients &amp; collaborators
          </h2>
        </div>

        <ClientsRail items={items} />
      </div>
    </section>
  );
}
