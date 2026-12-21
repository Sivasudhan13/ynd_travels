import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#173D59] py-24 sm:py-32 text-white border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Verified Business Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#17191C]/35 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A68]">
                Contact Us
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {BUSINESS_INFO.brandName}
              </h2>
              <p className="text-sm sm:text-base text-[#F5F0E3]/80 leading-relaxed">
                Reach out directly by phone, WhatsApp, email, or visit our office for personalized
                travel arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3.5 rounded-2xl border border-[#B69A68]/35 bg-[#17191C]/35 p-4 transition-colors hover:border-[#B69A68]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B69A68]/20 text-[#B69A68]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#F5F0E3]/60">
                    Booking &amp; Support
                  </p>
                  <p className="text-sm font-semibold text-white truncate">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.secondaryPhoneHref}
                className="flex items-center gap-3.5 rounded-2xl border border-[#B69A68]/35 bg-[#17191C]/35 p-4 transition-colors hover:border-[#B69A68]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B69A68]/20 text-[#B69A68]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#F5F0E3]/60">
                    Support Line 2
                  </p>
                  <p className="text-sm font-semibold text-white truncate">
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${BUSINESS_INFO.brandName}, I would like to enquire about a journey.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 lg:col-span-1 xl:col-span-2 flex items-center gap-3.5 rounded-2xl border border-[#B69A68]/35 bg-[#17191C]/35 p-4 transition-colors hover:border-[#B69A68]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B69A68]/20 text-[#B69A68]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#F5F0E3]/60">WhatsApp</p>
                  <p className="text-sm font-semibold text-white">
                    Chat Directly ({BUSINESS_INFO.phoneDisplay})
                  </p>
                </div>
              </a>
            </div>

            <div className="rounded-2xl border border-[#B69A68]/30 bg-[#17191C]/35 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#B69A68] mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#F5F0E3]/60">Email</p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-sm font-medium text-white hover:text-[#B69A68]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-white/10">
                <MapPin className="h-5 w-5 shrink-0 text-[#B69A68] mt-0.5" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#F5F0E3]/60">
                    Business Address
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">{BUSINESS_INFO.address}</p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#B69A68] hover:underline"
                  >
                    View on Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {BUSINESS_INFO.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-3 border-t border-white/10">
                  {BUSINESS_INFO.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[#B69A68]/40 px-3.5 py-1.5 text-xs font-semibold text-[#F5F0E3] hover:bg-[#B69A68] hover:text-[#17191C]"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Embedded Google Maps Location */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border border-[#B69A68]/40 bg-[#17191C]/40 p-2 sm:p-3 shadow-xl space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 text-xs text-[#F5F0E3]/85">
              <span className="inline-flex items-center gap-2 font-medium">
                <MapPin className="h-4 w-4 shrink-0 text-[#B69A68]" />
                <span>89/4f, Valluvan Thottam, Nehru Street, 15 Velampalayam, Tirupur - 641652</span>
              </span>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#B69A68] hover:underline shrink-0"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="flex-1 overflow-hidden rounded-2xl min-h-[300px] sm:min-h-[380px] w-full bg-[#0f293c]">
              <iframe
                title="YnD Travels — 15 Velampalayam, Tiruppur (11.1318102, 77.2967224)"
                src="https://maps.google.com/maps?q=11.1318102,77.2967224&t=&z=17&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
