import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Armchair, ShieldCheck, UserCheck, Compass, Sparkles, BadgeIndianRupee, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Armchair, ShieldCheck, UserCheck, Compass, Sparkles, BadgeIndianRupee];

export default function WhyChooseSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="bg-white py-24 sm:py-32 text-[#17191C] border-t border-[#B69A68]/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl space-y-3 mb-14">
          <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            Why Travel With YnD?
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            THE <span className="text-[#B69A68]">YnD STANDARD</span> ON EVERY MILE.
          </h2>
          <p className="text-sm sm:text-base text-[#17191C]/70 leading-relaxed">
            Built around passenger peace of mind, punctual coordination, and attentive hospitality.
          </p>
        </div>

        {/* Editorial Highlight & InMy Digital Experience Block */}
        <div className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/60 p-6 sm:p-8">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#173D59]">
              Reliable Road Travel Across Tiruppur &amp; South India
            </h3>
            <p className="text-sm text-[#17191C]/75 leading-relaxed">
              Operating from 15 Velampalayam, Tiruppur, YnD Travels pairs well-maintained vehicles
              — including our 2026 Maruti Suzuki Dzire Tour S — with courteous local chauffeurs for
              Coimbatore Airport drops, family holidays, temple tours, and corporate travel.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#173D59]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#B69A68]" />
                Direct Call &amp; WhatsApp Dispatch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#B69A68]" />
                After 200 km Free Toll Charge
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#B69A68]" />
                SOS Safety &amp; 80 km/h Cruise Standard
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#B69A68]/40 bg-white p-5 sm:p-6 space-y-3 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B69A68]">
                Digital Experience by InMy
              </span>
              <a
                href="https://inmy.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#173D59] hover:text-[#B69A68]"
              >
                inmy.dev
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#17191C]/80">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B69A68] mt-0.5" />
                <span>Custom-built by InMy for instant, zero-broker WhatsApp &amp; phone booking.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B69A68] mt-0.5" />
                <span>Fast mobile-first route search across 60+ Tamil Nadu &amp; Kerala corridors.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B69A68] mt-0.5" />
                <span>Interactive vehicle comfort tour and clear fare-policy transparency.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="why-card rounded-3xl border border-[#B69A68]/30 bg-[#F5F0E3]/55 p-7 transition-all duration-300 hover:border-[#B69A68] hover:bg-[#F5F0E3] hover:shadow-[0_18px_45px_rgba(23,61,89,0.08)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B69A68]/45 bg-white text-[#B69A68] shadow-sm mb-5">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-bold text-[#173D59]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#17191C]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
