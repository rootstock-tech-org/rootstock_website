
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ClientsSection from '@/components/ClientsSection';
import WorkPinned from '@/components/WorkPinned';
import HomePilotCta from '@/components/HomePilotCta';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FounderSection from '@/components/FounderSection';
import IndustryTree from '@/components/IndustryTree';
import TestimonialsSection from '@/components/TestimonialsSection';

import './work-pinned.css';

export default function Home() {
  return (
    <div className="home-page">
      <Header activeSection="home" />

      <main>
        <HeroSection />

        <IndustryTree />

        <ClientsSection />

        <WorkPinned />

        <div id="after-work">
          <FounderSection />
        </div>

        <TestimonialsSection />

        <HomePilotCta />

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
