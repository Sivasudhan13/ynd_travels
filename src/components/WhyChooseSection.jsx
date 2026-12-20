import React from 'react';
import { motion } from 'framer-motion';
import {
  Armchair,
  ShieldCheck,
  UserCheck,
  Compass,
  Sparkles,
  BadgeIndianRupee,
  CheckCircle2,
  ArrowUpRight,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_ITEMS } from '../data/business';

const ICONS = [Armchair, ShieldCheck, UserCheck, Compass, Sparkles, BadgeIndianRupee];

export default function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="bg-white py-20 sm:py-28 text-[#17191C] border-t border-[#B69A68]/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl space-y-3 mb-10">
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
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/60 p-6 sm:p-8">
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

        {/* 6 Standard Cards (Always Visible with Smooth Motion Reveal) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-3xl border border-[#B69A68]/30 bg-[#F5F0E3]/55 p-7 transition-all duration-300 hover:border-[#B69A68] hover:bg-[#F5F0E3] hover:shadow-[0_18px_45px_rgba(23,61,89,0.08)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B69A68]/45 bg-white text-[#B69A68] shadow-sm mb-5">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-bold text-[#173D59]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#17191C]/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Readiness & Quick Action Strip */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-5 rounded-3xl border border-[#B69A68]/40 bg-[#173D59] p-6 sm:p-8 text-white shadow-md">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B69A68]">
              Ready When You Are
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Need a Cab in Tiruppur or Outstation Right Now?
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F0E3]/80">
              Speak directly with YnD Travels for Mini, Sedan, SUV, MUV, or Tempo Traveller trips.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#B69A68] px-6 py-3 text-sm font-bold text-[#17191C] hover:bg-[#c8ae7d]"
            >
              <Phone className="h-4 w-4" />
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E3]/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              Book Online
              <ArrowRight className="h-4 w-4 text-[#B69A68]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
