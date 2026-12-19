import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { DESTINATIONS_DATA } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function DestinationsSection({ onSelectDestination }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${Math.max(1200, track.scrollWidth - window.innerWidth)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const handlePlanTrip = (name) => {
    if (onSelectDestination) {
      onSelectDestination({ destination: name });
    }
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="destinations"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F0E3] py-20 lg:py-24 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-block rounded-full border border-[#B69A68]/50 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            Popular Destinations
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            ICONIC HORIZONS ACROSS SOUTH INDIA.
          </h2>
        </div>
        <p className="text-xs sm:text-sm font-medium text-[#17191C]/65 max-w-xs">
          Scroll to glide through mist-covered hills, backwaters, and coastal highways.
        </p>
      </div>

      {/* Horizontal Track (GSAP Pinned on Desktop, Snap Scroll on Mobile) */}
      <div
        ref={trackRef}
        className="flex gap-6 px-5 sm:px-8 lg:px-12 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-6 lg:pb-0"
      >
        {DESTINATIONS_DATA.map((dest, index) => (
          <article
            key={dest.id}
            className="group relative shrink-0 snap-center w-[82vw] sm:w-[420px] lg:w-[440px] h-[470px] sm:h-[520px] overflow-hidden rounded-3xl border border-[#B69A68]/35 bg-[#173D59] shadow-[0_20px_50px_rgba(23,61,89,0.18)]"
          >
            <img
              src={dest.image}
              alt={dest.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#17191C] via-[#17191C]/35 to-transparent"
            />

            <span className="absolute top-5 left-5 rounded-full border border-[#B69A68]/50 bg-[#17191C]/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#B69A68] backdrop-blur-md">
              0{index + 1} • {dest.region}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 space-y-3 text-white">
              <div className="flex items-center gap-1.5 text-xs text-[#B69A68] font-medium">
                <MapPin className="h-3.5 w-3.5" />
                <span>{dest.region}</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {dest.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#F5F0E3]/80 leading-relaxed line-clamp-3">
                {dest.description}
              </p>

              <button
                type="button"
                onClick={() => handlePlanTrip(dest.name)}
                className="inline-flex items-center gap-2 rounded-full bg-[#B69A68] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#17191C] transition-all hover:bg-[#c8ae7d]"
              >
                Plan Journey
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
