import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AgentRelaySection from './components/AgentRelaySection';
import AboutSection from './components/AboutSection';
import ScrollJourneyExperience from './components/ScrollJourneyExperience';
import InteriorComfortSection from './components/InteriorComfortSection';
import FleetSection from './components/FleetSection';
import DestinationsSection from './components/DestinationsSection';
import WhyChooseSection from './components/WhyChooseSection';
import CustomerSupportSection from './components/CustomerSupportSection';
import TiruppurSeoCoverageSection from './components/TiruppurSeoCoverageSection';
import SeoLandingPage from './components/SeoLandingPage';
import BookingSection from './components/BookingSection';
import ContactSection from './components/ContactSection';
import SunsetEndingSection from './components/SunsetEndingSection';
import Footer from './components/Footer';
import ScrollJourneyTracker from './components/ScrollJourneyTracker';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { SEO_PAGES } from './data/seoPages';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_TITLE = 'YnD Travels Tiruppur | Local, Airport & Outstation Taxi Service';
const DEFAULT_DESC =
  'Book reliable local, Coimbatore Airport, and outstation taxis with YnD Travels in Tiruppur, Tamil Nadu. Clean Sedans, SUVs, MUVs & Tempo Travellers. Call +91 98439 96354.';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);

  const activeSeoPage = SEO_PAGES.find((p) => p.slug === currentPath) || null;

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const title = activeSeoPage ? activeSeoPage.title : DEFAULT_TITLE;
    const desc = activeSeoPage ? activeSeoPage.description : DEFAULT_DESC;
    const canonicalUrl = activeSeoPage
      ? `https://www.yndtours.in${activeSeoPage.slug}`
      : 'https://www.yndtours.in/';

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);
  }, [activeSeoPage]);

  const navigateTo = (slug) => {
    window.history.pushState({}, '', slug);
    setCurrentPath(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#17191C]">
      <Navbar />
      <main>
        {activeSeoPage ? (
          <>
            <SeoLandingPage
              page={activeSeoPage}
              onBackHome={() => navigateTo('/')}
              onBookRoute={(destination) => {
                setBookingPrefill({ destination });
                document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
            <TiruppurSeoCoverageSection
              onSelectRoute={setBookingPrefill}
              onNavigatePage={navigateTo}
            />
          </>
        ) : (
          <>
            <HeroSection />
            <AgentRelaySection />
            <DestinationsSection onSelectDestination={setBookingPrefill} />
            <TiruppurSeoCoverageSection
              onSelectRoute={setBookingPrefill}
              onNavigatePage={navigateTo}
            />
            <ScrollJourneyExperience />
            <InteriorComfortSection />
            <FleetSection onSelectVehicle={setBookingPrefill} />
            <WhyChooseSection />
          </>
        )}
        <BookingSection prefill={bookingPrefill} />
        <CustomerSupportSection />
        <ContactSection />
        <AboutSection />
        <SunsetEndingSection />
      </main>
      <Footer />
      <ScrollJourneyTracker />
      <FloatingWhatsApp />
    </div>
  );
}
