import PilotButton from '@/components/PilotButton';
import { WHATSAPP_URL } from '@/components/FloatingWhatsApp';
import '@/app/contact-footer.css';

/** Closing CTA card that straddles the white to green split and flows into the footer. */
export default function SectorCta({
  title,
  lead,
}: {
  title: string;
  lead: string;
}) {
  return (
    <section className="cf-stage sp-cta-stage" aria-labelledby="sp-cta-heading">
      <div className="b2b-container">
        <div className="cf-card" data-reveal="up">
          <div className="cf-left">
            <p className="cf-eyebrow">Start a conversation</p>
            <h2 id="sp-cta-heading" className="sp-cta-h2">
              {title}
            </h2>
            <p className="cf-lead">{lead}</p>
            <PilotButton className="cf-cta">
              Discuss a pilot <span aria-hidden="true">↗</span>
            </PilotButton>
          </div>

          <div className="cf-right">
            <a className="cf-method" href="mailto:admin@rootstocktech.co.in">
              <span>
                <small>Email us</small>
                <b>admin@rootstocktech.co.in</b>
              </span>
            </a>
            <a className="cf-method" href="tel:+918085522102">
              <span>
                <small>Call us</small>
                <b>+91 80855 22102</b>
              </span>
            </a>
            <a
              className="cf-method"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <small>Prefer chat?</small>
                <b>WhatsApp us</b>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
