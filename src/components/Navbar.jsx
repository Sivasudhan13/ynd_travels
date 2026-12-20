import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import YndLogo from './YndLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Journey', href: '#journey' },
  { label: 'Comfort', href: '#comfort' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Booking', href: '#booking' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#B69A68]/30 shadow-[0_8px_28px_rgba(23,61,89,0.08)] py-3'
          : 'bg-white/75 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A68] rounded-lg"
          aria-label="Ynd Tours and Travels Home"
        >
          <YndLogo variant="dark" showSubtitle={false} />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-semibold text-[#173D59]/85 transition-colors hover:text-[#B69A68] focus:outline-none focus-visible:text-[#B69A68]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#booking"
            onClick={(e) => handleNavClick(e, '#booking')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#173D59] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1f4f73] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A68]"
          >
            Book Your Journey
            <ArrowUpRight className="h-4 w-4 text-[#B69A68]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#B69A68]/45 bg-[#F5F0E3] text-[#173D59]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B69A68]/25 bg-white px-6 py-5 shadow-xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-[#173D59] hover:bg-[#F5F0E3]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#B69A68]" />
              </a>
            ))}
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#173D59] px-6 py-3 text-sm font-semibold text-white"
            >
              Book Your Journey
              <ArrowUpRight className="h-4 w-4 text-[#B69A68]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
