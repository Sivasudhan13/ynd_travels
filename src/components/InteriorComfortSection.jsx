import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, ShieldAlert } from 'lucide-react';
import { BUSINESS_INFO, INTERIOR_COMFORT_CALLOUTS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function InteriorComfortSection() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=420%',
        pin: true,
        scrub: 0.85,
        onUpdate: (self) => setProgress(self.progress),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // 3-stage camera transition: Exterior -> Open Door -> Interior Cabin Pan
  const exteriorOpacity = progress < 0.28 ? 1 - Math.max(0, (progress - 0.14) / 0.14) : 0;
  const doorOpacity =
    progress >= 0.14 && progress < 0.56
      ? progress < 0.28
        ? (progress - 0.14) / 0.14
        : 1 - Math.max(0, (progress - 0.42) / 0.14)
      : 0;
  const interiorOpacity = progress >= 0.42 ? Math.min(1, (progress - 0.42) / 0.14) : 0;

  const exteriorScale = 1 + Math.min(0.28, progress * 0.9);
  const doorScale = 1 + Math.max(0, (progress - 0.14) * 0.5);
  const interiorScale = 1.06 + Math.max(0, (progress - 0.5) * 0.14);
  const interiorPanX = progress >= 0.5 ? (progress - 0.5) * -10 : 0;

  const activeCalloutIdx =
    progress >= 0.48
      ? Math.min(
          INTERIOR_COMFORT_CALLOUTS.length - 1,
          Math.floor(((progress - 0.48) / 0.52) * INTERIOR_COMFORT_CALLOUTS.length)
        )
      : -1;

  const activeCallout =
    activeCalloutIdx >= 0 ? INTERIOR_COMFORT_CALLOUTS[activeCalloutIdx] : null;

  return (
    <section
      id="comfort"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-5 sm:px-8 pt-20 pb-8">
        {/* Top Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173D59]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#B69A68]" />
              Inside The Vehicle
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
              WHERE JOURNEYS BECOME <span className="text-[#B69A68]">STORIES.</span>
            </h2>
            <p className="text-xs sm:text-base text-[#17191C]/70">
              Relax, enjoy the ride and let us take care of the journey.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/35 bg-[#F5F0E3] px-4 py-1.5 text-xs font-semibold text-[#173D59] self-start">
            {progress < 0.22
              ? 'Approaching Vehicle'
              : progress < 0.48
              ? 'Stepping Through Cabin Door'
              : activeCallout
              ? `${activeCalloutIdx + 1}/${INTERIOR_COMFORT_CALLOUTS.length} • ${activeCallout.label}`
              : 'Cabin Tour'}
          </div>
        </div>

        {/* Camera Transition Stage */}
        <div className="relative my-auto h-[55vh] sm:h-[60vh] w-full overflow-hidden rounded-3xl border border-[#B69A68]/40 bg-[#F5F0E3] shadow-[0_26px_70px_rgba(23,61,89,0.14)]">
          {/* Exterior Approach */}
          <img
            src="/images/dzire/dzire-2026-studio.jpg"
            alt="2026 Maruti Suzuki Dzire Tour S exterior approach"
            style={{ opacity: exteriorOpacity, transform: `scale(${exteriorScale.toFixed(3)})` }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />

          {/* Door Opening Transition */}
          <img
            src="/images/dzire/dzire-2026-door.jpg"
            alt="2026 Maruti Suzuki Dzire Tour S door opening into cabin"
            style={{ opacity: doorOpacity, transform: `scale(${doorScale.toFixed(3)})` }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />

          {/* Interior Cabin Pan */}
          <img
            src="/images/dzire/dzire-2026-interior.jpg"
            alt="2026 Maruti Suzuki Dzire Tour S interior seating, legroom, and luggage space"
            style={{
              opacity: interiorOpacity,
              transform: `scale(${interiorScale.toFixed(3)}) translate3d(${interiorPanX.toFixed(2)}%, 0, 0)`,
            }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />

          {/* Interactive SOS Safety Button on Car */}
          <a
            href={BUSINESS_INFO.phoneHref}
            title="24/7 Emergency SOS Support"
            className="absolute top-4 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-red-500/70 bg-white/95 px-4 py-2 text-xs font-bold text-[#173D59] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
          >
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-white">
              <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-60" />
              <ShieldAlert className="relative h-3 w-3" />
            </span>
            <span>SOS Emergency Button</span>
          </a>

          {/* Gold-Highlighted Callout Marker & Floating Card */}
          {activeCallout && (
            <>
              <div
                style={{ left: activeCallout.x, top: activeCallout.y }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#B69A68] bg-white/90 shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-[#173D59]" />
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md rounded-2xl border border-[#B69A68] bg-white/95 p-4 sm:p-5 shadow-xl backdrop-blur-md">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B69A68]">
                  Cabin Feature 0{activeCalloutIdx + 1}
                </span>
                <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#173D59]">
                  {activeCallout.label}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#17191C]/75">
                  {activeCallout.detail}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Bottom Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {INTERIOR_COMFORT_CALLOUTS.map((item, idx) => (
            <span
              key={item.id}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                idx === activeCalloutIdx
                  ? 'bg-[#173D59] text-white border border-[#B69A68]'
                  : 'bg-[#F5F0E3] text-[#173D59]/75 border border-[#B69A68]/30'
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
