import React, { useState } from 'react';
import { MapPin, Plane, Building2, Users, HelpCircle, ArrowRight, ChevronDown, Globe, Search } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SEO_PAGES } from '../data/seoPages';

const ROUTE_GROUPS = [
  {
    title: 'Airport & Nearby Hubs',
    routes: [
      'Tiruppur to Coimbatore Airport',
      'Tiruppur to Coimbatore',
      'Avinashi to Coimbatore Airport',
      'Palladam to Coimbatore',
      'Tiruppur to Erode',
      'Tiruppur to Pollachi',
      'Tiruppur to Udumalpet',
      'Tiruppur to Kangeyam',
      'Tiruppur to Dharapuram',
    ],
  },
  {
    title: 'Hill Stations & Kerala',
    routes: [
      'Tiruppur to Ooty',
      'Tiruppur to Coonoor & Kotagiri',
      'Tiruppur to Valparai',
      'Tiruppur to Kodaikanal',
      'Tiruppur to Munnar',
      'Tiruppur to Yercaud',
      'Tiruppur to Wayanad',
      'Tiruppur to Kochi & Athirapally',
      'Tiruppur to Guruvayur & Thrissur',
    ],
  },
  {
    title: 'Cities & Pilgrimage Routes',
    routes: [
      'Tiruppur to Chennai',
      'Tiruppur to Bangalore',
      'Tiruppur to Mysore',
      'Tiruppur to Madurai',
      'Tiruppur to Palani',
      'Tiruppur to Rameswaram',
      'Tiruppur to Kanyakumari',
      'Tiruppur to Trichy & Thanjavur',
      'Tiruppur to Pondicherry & Salem',
    ],
  },
];

const SPECIALIZED_PILLARS = [
  {
    icon: Plane,
    title: 'Airport & Railway Transfers',
    description:
      '24-hour doorstep pickups and drops for Coimbatore Airport, Tiruppur Railway Station, and Erode Junction—including early-morning and late-night flights.',
  },
  {
    icon: Building2,
    title: 'Corporate, Factory & Wedding Travel',
    description:
      'Punctual executive cabs for Tiruppur industrial & garment buyer visits, conferences, hotel pickups, and coordinated wedding guest transportation.',
  },
  {
    icon: Users,
    title: 'Family, Senior Citizen & Temple Tours',
    description:
      'Safe, unhurried outstation and pilgrimage trips across Tamil Nadu, Kerala, and Karnataka with 4-seater Sedans, 6–7 seater SUVs/MUVs, and Tempo Travellers.',
  },
];

const FAQS = [
  {
    q: 'How do I book a local or outstation taxi with YnD Travels in Tiruppur?',
    a: `You can book directly with zero broker middlemen by calling ${BUSINESS_INFO.phoneDisplay} or sending your pickup, destination, and travel date via our WhatsApp booking form.`,
  },
  {
    q: 'How are outstation and airport taxi fares calculated?',
    a: 'Fares depend on total distance, vehicle category (Sedan, SUV, MUV, or Tempo Traveller), and waiting time. Applicable highway tolls, parking fees, and inter-state permit charges may be additional and are clarified upfront before dispatch.',
  },
  {
    q: 'Do you provide one-way drops and round-trip packages from Tiruppur?',
    a: 'Yes. We arrange both one-way intercity drops (such as Tiruppur to Coimbatore Airport, Chennai, Bangalore, or Erode) and round-trip family or tourist packages to Ooty, Munnar, Kodaikanal, Madurai, and Rameswaram.',
  },
  {
    q: 'Which vehicle sizes are available for family and group travel?',
    a: 'We coordinate 4–5 seater Sedans, 6–7 seater family SUVs/MUVs, and multi-passenger Tempo Travellers or tourist vans based on your passenger count and luggage needs. Specific vehicle availability is confirmed upon enquiry.',
  },
];

export default function TiruppurSeoCoverageSection({ onSelectRoute, onNavigatePage }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = ROUTE_GROUPS.filter(
    (g) => activeFilter === 'All' || g.title === activeFilter
  )
    .map((g) => ({
      ...g,
      routes: g.routes.filter((r) =>
        r.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ),
    }))
    .filter((g) => g.routes.length > 0);

  const handleRouteClick = (routeText) => {
    const cleanDest = routeText.replace(/^Tiruppur to\s+/i, '').replace(/^Avinashi to\s+/i, '').replace(/^Palladam to\s+/i, '');
    if (onSelectRoute) {
      onSelectRoute({ destination: cleanDest });
    }
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="routes-coverage"
      className="bg-white py-20 sm:py-28 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            <MapPin className="h-3.5 w-3.5 text-[#B69A68]" />
            Tiruppur &amp; Tamil Nadu Coverage
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            LOCAL, AIRPORT &amp; <span className="text-[#B69A68]">OUTSTATION</span> ROUTES.
          </h2>
          <p className="text-sm sm:text-base text-[#17191C]/75 leading-relaxed">
            Based at 15 Velampalayam, Tiruppur, YnD Travels serves doorstep city rides,
            Coimbatore Airport transfers, and intercity journeys across Tamil Nadu, Kerala, and
            Karnataka. Click any route below to prefill your booking enquiry.
          </p>
        </div>

        {/* 3 Specialized Service Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIALIZED_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#B69A68]/30 bg-[#F5F0E3]/55 p-6 space-y-3"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B69A68]/45 bg-white text-[#B69A68]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-bold text-[#173D59]">{item.title}</h3>
                <p className="text-sm text-[#17191C]/75 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Filter Controls & Search for Routes */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {['All', ...ROUTE_GROUPS.map((g) => g.title)].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    activeFilter === tab
                      ? 'bg-[#173D59] text-white shadow-sm'
                      : 'border border-[#B69A68]/45 bg-[#F5F0E3]/60 text-[#173D59] hover:border-[#173D59]'
                  }`}
                >
                  {tab === 'All' ? 'All Routes' : tab}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#B69A68]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter city or route (e.g. Ooty)..."
                aria-label="Filter routes by city"
                className="w-full rounded-full border border-[#B69A68]/45 bg-[#F5F0E3]/40 pl-10 pr-4 py-2 text-xs sm:text-sm text-[#17191C] placeholder:text-[#17191C]/45 focus:border-[#173D59] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Popular Route Directory */}
          <div
            className={`grid grid-cols-1 gap-6 ${
              filteredGroups.length === 1
                ? 'lg:grid-cols-1'
                : filteredGroups.length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
            }`}
          >
            {filteredGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/40 p-6 space-y-4"
              >
                <h3 className="font-display text-2xl font-bold text-[#173D59] border-b border-[#B69A68]/25 pb-3">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.routes.map((route) => (
                    <button
                      key={route}
                      type="button"
                      onClick={() => handleRouteClick(route)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#B69A68]/40 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#173D59] transition-all hover:border-[#173D59] hover:bg-[#173D59] hover:text-white"
                    >
                      <span>{route}</span>
                      <ArrowRight className="h-3 w-3 text-[#B69A68]" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredGroups.length === 0 && (
            <p className="rounded-2xl border border-[#B69A68]/30 bg-[#F5F0E3]/40 p-5 text-sm text-[#173D59]">
              No matching route found for &ldquo;{searchQuery}&rdquo; — click Book Your Journey
              below to enquire about any custom destination.
            </p>
          )}
        </div>

        {/* Dedicated Service & Route Guide Links (Crawlable SEO Pages) */}
        <div className="rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/45 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <Globe className="h-5 w-5 text-[#B69A68]" />
            <h3 className="font-display text-2xl font-bold text-[#173D59]">
              Dedicated Route &amp; Service Guides
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {SEO_PAGES.map((page) => (
              <a
                key={page.slug}
                href={page.slug}
                onClick={(e) => {
                  if (onNavigatePage) {
                    e.preventDefault();
                    onNavigatePage(page.slug);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#B69A68]/45 bg-white px-4 py-2 text-xs font-semibold text-[#173D59] transition-all hover:border-[#173D59] hover:bg-[#173D59] hover:text-white"
              >
                <span>{page.navLabel}</span>
                <ArrowRight className="h-3 w-3 text-[#B69A68]" />
              </a>
            ))}
          </div>
        </div>

        {/* Customer FAQs */}
        <div className="rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/55 p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-[#B69A68]" />
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#173D59]">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#B69A68]/30 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-[#173D59]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B69A68] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#17191C]/75 leading-relaxed border-t border-[#F5F0E3] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
