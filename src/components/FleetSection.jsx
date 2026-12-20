import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Car, Eye } from 'lucide-react';
import { FLEET_DATA } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function FleetSection({ onSelectVehicle }) {
  const sectionRef = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showInteriorPreview, setShowInteriorPreview] = useState(false);
  const activeFleet = FLEET_DATA[selectedIdx];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.fleet-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookVehicle = (category) => {
    if (onSelectVehicle) {
      onSelectVehicle({ vehiclePreference: category });
    }
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="bg-[#F5F0E3] py-24 sm:py-32 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="fleet-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/50 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
              <Car className="h-3.5 w-3.5 text-[#B69A68]" />
              Vehicle Showcase
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
              TRAVEL IN REFINED <span className="text-[#B69A68]">COMFORT.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#17191C]/70 leading-relaxed">
              Explore our fleet categories from executive sedans to luxury tourist vehicles.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FLEET_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setShowInteriorPreview(false);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  idx === selectedIdx
                    ? 'bg-[#173D59] text-white shadow-md border border-[#B69A68]'
                    : 'border border-[#B69A68]/40 bg-white text-[#173D59] hover:border-[#173D59]'
                }`}
              >
                {item.category}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Interactive Showcase Card */}
        <div className="fleet-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7" style={{ perspective: '1200px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeFleet.id}-${showInteriorPreview ? 'int' : 'ext'}`}
                initial={{ opacity: 0, rotateY: -6, scale: 0.98 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 6, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                whileHover={{ rotateY: 2, rotateX: -1 }}
                className="relative overflow-hidden rounded-3xl border border-[#B69A68]/45 bg-white p-2 shadow-[0_24px_65px_rgba(23,61,89,0.14)]"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-[#F5F0E3]">
                  <img
                    src={showInteriorPreview ? '/images/dzire/dzire-2026-interior.jpg' : activeFleet.image}
                    alt={showInteriorPreview ? `${activeFleet.category} interior cabin view` : activeFleet.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#173D59]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      {activeFleet.category} • {showInteriorPreview ? 'Interior View' : 'Exterior View'}
                    </span>

                    <button
                      type="button"
                      onClick={() => setShowInteriorPreview((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#B69A68] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#173D59] shadow-sm hover:bg-[#F5F0E3]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#B69A68]" />
                      {showInteriorPreview ? 'Show Exterior' : 'Step Inside'}
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFleet.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 rounded-3xl border border-[#B69A68]/35 bg-white p-7 sm:p-9 shadow-[0_18px_50px_rgba(23,61,89,0.08)]"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B69A68]">
                    {activeFleet.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#173D59]">
                    {activeFleet.category}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#17191C]/75 leading-relaxed">
                  {activeFleet.description}
                </p>

                <ul className="space-y-2.5 pt-3 border-t border-[#F5F0E3]">
                  {activeFleet.highlights.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm font-medium text-[#173D59]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B69A68]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleBookVehicle(activeFleet.category)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#173D59] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#1f4f73]"
                >
                  Select {activeFleet.category}
                  <ArrowRight className="h-4 w-4 text-[#B69A68]" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
