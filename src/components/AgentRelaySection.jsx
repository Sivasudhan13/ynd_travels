import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Headset,
  TicketCheck,
  Award,
  BadgeIndianRupee,
  ShieldAlert,
  Gauge,
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import AgentRelay from './AgentRelay';

gsap.registerPlugin(ScrollTrigger);

const RELAY_COMMITMENTS = [
  {
    id: 'support',
    step: '01',
    name: '24/7 Customer Support',
    task: 'Always reachable on call & WhatsApp',
    detail: 'Round-the-clock phone and WhatsApp assistance before, during, and after your trip.',
    color: '#173D59',
    icon: <Headset className="h-4 w-4" />,
  },
  {
    id: 'toll-free',
    step: '02',
    name: 'Toll Free Rides',
    task: 'After 200 km free toll charge',
    detail: 'After 200 km free toll charge on eligible outstation journeys.',
    color: '#B69A68',
    icon: <TicketCheck className="h-4 w-4" />,
  },
  {
    id: 'rewards',
    step: '03',
    name: 'Rewards Points',
    task: 'Loyalty perks on repeat journeys',
    detail: 'Earn loyalty points on repeat family, airport, and corporate rides with YnD Travels.',
    color: '#16A34A',
    icon: <Award className="h-4 w-4" />,
  },
  {
    id: 'zero-fees',
    step: '04',
    name: 'Zero Hidden Fees',
    task: 'Upfront distance & waiting clarity',
    detail: 'Transparent distance and waiting-time fares with every charge clarified upfront.',
    color: '#173D59',
    icon: <BadgeIndianRupee className="h-4 w-4" />,
  },
  {
    id: 'sos',
    step: '05',
    name: 'SOS Safety Features',
    task: 'Family & women-traveller protection',
    detail: 'Live trip sharing and quick emergency support for families and women travellers.',
    color: '#DC2626',
    icon: <ShieldAlert className="h-4 w-4" />,
  },
  {
    id: 'speed-limit',
    step: '06',
    name: 'Speed Limit 80 km/h',
    task: 'Controlled highway cruising',
    detail: 'Controlled highway cruising capped at 80 km/h for smooth, safe passenger comfort.',
    color: '#EA580C',
    icon: <Gauge className="h-4 w-4" />,
  },
  {
    id: 'drivers',
    step: '07',
    name: 'Professional Drivers',
    task: 'Verified & route-experienced',
    detail: 'Verified, courteous, route-experienced chauffeurs trained for city and hill roads.',
    color: '#B69A68',
    icon: <UserCheck className="h-4 w-4" />,
  },
];

export default function AgentRelaySection() {
  const sectionRef = useRef(null);
  const [selectedId, setSelectedId] = useState(RELAY_COMMITMENTS[0].id);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.relay-flow-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const idx = RELAY_COMMITMENTS.findIndex((c) => c.id === prev);
        return RELAY_COMMITMENTS[(idx + 1) % RELAY_COMMITMENTS.length].id;
      });
    }, 2600);

    return () => clearInterval(timer);
  }, [paused]);

  const activeIndex = RELAY_COMMITMENTS.findIndex((c) => c.id === selectedId);
  const active = RELAY_COMMITMENTS[activeIndex >= 0 ? activeIndex : 0];

  return (
    <section
      id="safety-relay"
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        <div className="relay-flow-reveal max-w-3xl space-y-2.5">
          <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            <span className="normal-case">YnD</span> Travel Assurance Relay
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            BUILT FOR <span className="text-[#B69A68]">SAFETY, CLARITY</span> &amp; TRUST.
          </h2>
          <p className="text-sm sm:text-base text-[#17191C]/75">
            Every YnD Travels ride passes through seven passenger-first commitments from pickup to
            drop-off.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Official React Bits <AgentRelay /> Diagram */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relay-flow-reveal lg:col-span-7 flex justify-center lg:justify-start py-2"
          >
            <AgentRelay
              agents={RELAY_COMMITMENTS}
              value={selectedId}
              onChange={(id) => {
                setPaused(true);
                setSelectedId(id);
              }}
              label="YnD Hub"
              width={560}
              spacing={10}
              duration={720}
              showTasks
              colored
            />
          </div>

          {/* Right: Active Commitment Spotlight Card with Smooth Flow Transition */}
          <div className="relay-flow-reveal lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 18, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -18, scale: 0.98 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="rounded-3xl border border-[#B69A68]/45 bg-[#F5F0E3] p-7 sm:p-9 shadow-[0_18px_50px_rgba(23,61,89,0.08)] space-y-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B69A68]">
                    Step {active.step} of 07
                  </span>
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ backgroundColor: active.color }}
                  >
                    {active.icon}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#173D59]">
                  {active.name}
                </h3>

                <p className="text-sm sm:text-base text-[#17191C]/80 leading-relaxed">
                  {active.detail}
                </p>

                {/* Live 7-Step Flow Progress Bar */}
                <div className="flex items-center gap-1.5 pt-1">
                  {RELAY_COMMITMENTS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={`Select ${c.name}`}
                      onClick={() => {
                        setPaused(true);
                        setSelectedId(c.id);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-8 bg-[#173D59]' : 'w-2 bg-[#B69A68]/40'
                      }`}
                    />
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="#booking"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#173D59] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1f4f73]"
                  >
                    Book With YnD Travels
                    <ArrowRight className="h-4 w-4 text-[#B69A68]" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
