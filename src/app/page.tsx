
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HeroScrollFade from '@/components/HeroScrollFade';
import ClientsSection from '@/components/ClientsSection';
import WorkTriptych from '@/components/WorkTriptych';
import HomePilotCta from '@/components/HomePilotCta';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FounderSection from '@/components/FounderSection';
import IndustryTree from '@/components/IndustryTree';
import TestimonialsSection from '@/components/TestimonialsSection';

import './work-triptych.css';
import './hero-fade.css';

export default function Home() {
  return (
    <div className="home-page">
      <Header activeSection="home" />

      <main>
        <HeroScrollFade>
          <HeroSection />
        </HeroScrollFade>

        <IndustryTree />

        <ClientsSection />

        <WorkTriptych />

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
