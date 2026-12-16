import PilotButton from '@/components/PilotButton';
import BackToTop from '@/components/BackToTop';
import Image from 'next/image';
import Link from 'next/link';
import '../app/contact-footer.css';

const links = [
  { label: 'Manufacturing', href: '/solutions/manufacturing' },
  { label: 'Financial services', href: '/solutions/financial-services' },
  { label: 'Education & training', href: '/solutions/education' },
];

export default function Footer() {
  return (
    <footer className="cf-footer">
      <div className="b2b-container">
        <div className="cf-footer-main">
          <div>
            <Link href="/" className="cf-brand">
              <span className="cf-brand-logo">
                <Image src="/RootStock.jpeg" alt="" width={42} height={42} />
              </span>
              <span>
                <strong>RootStock</strong>
                <small>TECHNOLOGY</small>
              </span>
            </Link>
            <p className="cf-tag">Applied intelligence for the work that matters.</p>
          </div>

          <div className="cf-col">
            <h2>Solutions</h2>
            {links.map((link) => (
              <Link href={link.href} key={link.label}>{link.label}</Link>
            ))}
          </div>

          <div className="cf-col">
            <h2>Company</h2>
            <Link href="/work">Our work</Link>
            <Link href="/#clients">Clients</Link>
            <Link href="/#contact">About us</Link>
            <Link href="/careers">Careers</Link>
          </div>

          <div className="cf-col">
            <h2>Contact</h2>
            <a href="mailto:admin@rootstocktech.co.in">admin@rootstocktech.co.in</a>
            <a href="tel:+918085522102">+91 80855 22102</a>
            <PilotButton className="cf-link-btn">Discuss a pilot ↗</PilotButton>
          </div>
        </div>

        <div className="cf-footer-bottom">
          <span>© {new Date().getFullYear()} RootStock Technology Pvt. Ltd.</span>
          <span>Built for real-world decisions.</span>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
