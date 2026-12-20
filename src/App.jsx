import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScrollJourneyExperience from './components/ScrollJourneyExperience';
import InteriorComfortSection from './components/InteriorComfortSection';
import FleetSection from './components/FleetSection';
import DestinationsSection from './components/DestinationsSection';
import WhyChooseSection from './components/WhyChooseSection';
import TiruppurSeoCoverageSection from './components/TiruppurSeoCoverageSection';
import BookingSection from './components/BookingSection';
import SunsetEndingSection from './components/SunsetEndingSection';
import Footer from './components/Footer';
import ScrollJourneyTracker from './components/ScrollJourneyTracker';
import FloatingWhatsApp from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState(null);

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
        <HeroSection />
        <ScrollJourneyExperience />
        <InteriorComfortSection />
        <FleetSection onSelectVehicle={setBookingPrefill} />
        <DestinationsSection onSelectDestination={setBookingPrefill} />
        <WhyChooseSection />
        <TiruppurSeoCoverageSection onSelectRoute={setBookingPrefill} />
        <BookingSection prefill={bookingPrefill} />
        <SunsetEndingSection />
      </main>
      <Footer />
      <ScrollJourneyTracker />
      <FloatingWhatsApp />
    </div>
  );
}
