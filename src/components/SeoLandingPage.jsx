import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export default function SeoLandingPage({ page, onBackHome, onBookRoute }) {
  if (!page) return null;

  return (
    <section className="bg-[#F5F0E3] pt-28 pb-16 text-[#17191C] border-b border-[#B69A68]/30">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#173D59]/75">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 hover:text-[#B69A68]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </button>
          <span>/</span>
          <span className="text-[#173D59]">{page.navLabel}</span>
        </nav>

        {/* Main Card */}
        <div className="rounded-3xl border border-[#B69A68]/40 bg-white p-7 sm:p-11 shadow-[0_20px_60px_rgba(23,61,89,0.1)] space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#173D59]">
            <MapPin className="h-3.5 w-3.5 text-[#B69A68]" />
            Ynd Travels • Tiruppur, Tamil Nadu
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59] leading-[1.08]">
            {page.h1}
          </h1>

          <p className="text-sm sm:text-base text-[#17191C]/80 leading-relaxed">{page.intro}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {page.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-2xl border border-[#B69A68]/25 bg-[#F5F0E3]/45 p-3.5 text-sm font-medium text-[#173D59]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B69A68] mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#173D59]/75 mb-2.5">
              Popular Coverage on This Service
            </h2>
            <div className="flex flex-wrap gap-2">
              {page.relatedKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-[#B69A68]/35 bg-[#F5F0E3] px-3.5 py-1 text-xs font-semibold text-[#173D59]"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#F5F0E3] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onBookRoute(page.prefillDestination)}
              className="inline-flex items-center gap-2 rounded-full bg-[#B69A68] px-6 py-3.5 text-sm font-bold text-[#17191C] shadow-sm hover:bg-[#c8ae7d]"
            >
              Book This Route
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#173D59] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1f4f73]"
            >
              <Phone className="h-4 w-4 text-[#B69A68]" />
              Call {BUSINESS_INFO.phoneDisplay}
            </a>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                `Hello ${BUSINESS_INFO.brandName}, I would like to enquire about ${page.navLabel} (${page.prefillDestination}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#173D59]/30 bg-white px-5 py-3.5 text-sm font-semibold text-[#173D59] hover:bg-[#F5F0E3]"
            >
              <MessageCircle className="h-4 w-4 text-[#B69A68]" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
