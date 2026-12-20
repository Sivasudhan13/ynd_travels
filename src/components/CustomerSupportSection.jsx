import React from 'react';
import { Headset, Phone, MessageCircle, Mail, ShieldAlert, Clock, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const SUPPORT_CHANNELS = [
  {
    icon: Phone,
    title: '24/7 Direct Phone Support',
    detail: 'Speak directly with our Tiruppur dispatch team for immediate pickup updates, schedule changes, or urgent travel.',
    ctaLabel: `Call ${BUSINESS_INFO.phoneDisplay}`,
    href: BUSINESS_INFO.phoneHref,
    external: false,
  },
  {
    icon: MessageCircle,
    title: 'Instant WhatsApp Assistance',
    detail: 'Share your pickup location, flight timing, or route questions on WhatsApp for fast human coordination.',
    ctaLabel: 'Chat on WhatsApp',
    href: `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      `Hello ${BUSINESS_INFO.brandName} Support, I need assistance with my trip.`
    )}`,
    external: true,
  },
  {
    icon: ShieldAlert,
    title: 'SOS & Live Trip Support',
    detail: 'Dedicated emergency assistance and trip-sharing support for families, senior citizens, and women travellers.',
    ctaLabel: 'SOS Helpline',
    href: BUSINESS_INFO.phoneHref,
    external: false,
  },
];

export default function CustomerSupportSection() {
  return (
    <section
      id="customer-support"
      className="bg-[#F5F0E3] py-20 sm:py-28 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/50 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
              <Headset className="h-3.5 w-3.5 text-[#B69A68]" />
              Customer Support
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
              ALWAYS HERE FOR <span className="text-[#B69A68]">YOUR JOURNEY.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#17191C]/75 leading-relaxed">
              From early-morning Coimbatore Airport pickups to multi-day outstation trips, our
              support desk stays connected with you before, during, and after every ride.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#B69A68]/45 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-[#173D59] shadow-sm self-start">
            <Clock className="h-4 w-4 text-[#B69A68]" />
            <span>24/7 Dispatch &amp; Trip Assistance</span>
          </div>
        </div>

        {/* 3 Support Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORT_CHANNELS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#B69A68]/35 bg-white p-7 shadow-[0_14px_40px_rgba(23,61,89,0.06)] space-y-5"
              >
                <div className="space-y-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B69A68]/45 bg-[#F5F0E3] text-[#173D59]">
                    <Icon className="h-5 w-5 text-[#B69A68]" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#173D59]">{item.title}</h3>
                  <p className="text-sm text-[#17191C]/75 leading-relaxed">{item.detail}</p>
                </div>

                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center justify-between rounded-full border border-[#B69A68]/50 bg-[#F5F0E3]/60 px-5 py-3 text-xs sm:text-sm font-bold text-[#173D59] transition-all hover:bg-[#173D59] hover:text-white"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B69A68]" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Email & Address Support Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#B69A68]/40 bg-white px-6 py-5 text-sm">
          <div className="flex items-center gap-3 text-[#173D59]">
            <Mail className="h-5 w-5 text-[#B69A68] shrink-0" />
            <span>
              Prefer email support? Write to{' '}
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="font-bold underline underline-offset-2 hover:text-[#B69A68]"
              >
                {BUSINESS_INFO.email}
              </a>
            </span>
          </div>
          <span className="text-xs font-medium text-[#17191C]/65">
            Tiruppur Base: {BUSINESS_INFO.address}
          </span>
        </div>
      </div>
    </section>
  );
}
