import type { CSSProperties } from 'react';
import RevealHeading from './RevealHeading';
import { WHATSAPP_URL } from './FloatingWhatsApp';
import PilotButton from './PilotButton';
import '../app/contact-footer.css';

const svgProps = {
  className: 'cf-ico',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
} as const;

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function MailIcon() {
  return (
    <svg {...svgProps} {...stroke} strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg {...svgProps} {...stroke} strokeWidth="1.8">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg {...svgProps} fill="currentColor">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9s-.5-.1-.7.1-.8.9-.9 1.1-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.3 3.3 0 0 0-1 2.5 5.8 5.8 0 0 0 1.2 3.1 13.3 13.3 0 0 0 5.1 4.5c1.9.8 2.6.9 3.6.7a3 3 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.5-8.5z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      className="cf-arr-ico"
      viewBox="0 0 24 24"
      {...stroke}
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      {...stroke}
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="cf-stage"
      aria-labelledby="contact-heading"
    >
      <div className="b2b-container">
        <div className="cf-card">
          <div className="cf-left">
            <p className="cf-eyebrow" data-reveal="up">
              Start a conversation
            </p>

            <RevealHeading
              id="contact-heading"
              className="cf-heading"
              lines={['Prefer to talk', <em key="e">directly?</em>]}
            />

            <p
              className="cf-lead"
              data-reveal="up"
              style={{ '--reveal-i': 2 } as CSSProperties}
            >
              Tell us where your team spends time searching, checking or interpreting information. We’ll tell you honestly whether AI is the right fit.
            </p>

            <PilotButton className="cf-cta">
              Discuss a pilot <span aria-hidden="true">↗</span>
            </PilotButton>
          </div>

          <div
            className="cf-right"
            data-reveal="up"
            style={{ '--reveal-i': 3 } as CSSProperties}
          >
            <a className="cf-method" href="mailto:info@rootstocktech.co.in">
              <span className="cf-ic"><MailIcon /></span>
              <span>
                <small>Email us</small>
                <b>info@rootstocktech.co.in</b>
              </span>
              <span className="cf-arr"><ArrowIcon /></span>
            </a>

            <a className="cf-method" href="tel:+918085522102">
              <span className="cf-ic"><PhoneIcon /></span>
              <span>
                <small>Call us</small>
                <b>+91 80855 22102</b>
              </span>
              <span className="cf-arr"><ArrowIcon /></span>
            </a>

            <a
              className="cf-method"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="cf-ic"><WhatsAppIcon /></span>
              <span>
                <small>Prefer chat?</small>
                <b>WhatsApp us</b>
              </span>
              <span className="cf-arr"><ArrowIcon /></span>
            </a>

            <p className="cf-inc">
              <PinIcon />
              Incubated at the IIIT Delhi Innovation and Incubation Centre, New Delhi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
