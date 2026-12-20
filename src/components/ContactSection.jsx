import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight, Send, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export default function ContactSection() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState('');

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.message.trim()) {
      setError('Please enter your name and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Enquiry from ${contactForm.name.trim()} — YnD Tours and Travels`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name.trim()}\nEmail: ${contactForm.email.trim() || 'Not provided'}\n\nMessage:\n${contactForm.message.trim()}`
    );
    window.location.href = `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="bg-[#173D59] py-24 sm:py-32 text-white border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Verified Business Details */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#17191C]/35 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A68]">
                Contact Us
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {BUSINESS_INFO.brandName}
              </h2>
              <p className="text-sm sm:text-base text-[#F5F0E3]/80 leading-relaxed max-w-lg">
                Reach out directly by phone, WhatsApp, email, or visit our office for personalized
                travel arrangements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-3.5 rounded-2xl border border-[#B69A68]/35 bg-[#17191C]/35 p-4 transition-colors hover:border-[#B69A68]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B69A68]/20 text-[#B69A68]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#F5F0E3]/60">Phone</p>
                  <p className="text-sm font-semibold text-white truncate">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${BUSINESS_INFO.brandName}, I would like to enquire about a journey.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-[#B69A68]/35 bg-[#17191C]/35 p-4 transition-colors hover:border-[#B69A68]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B69A68]/20 text-[#B69A68]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#F5F0E3]/60">WhatsApp</p>
                  <p className="text-sm font-semibold text-white">Chat Directly</p>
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

          {/* Right: Direct Message Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleContactSubmit}
              noValidate
              className="rounded-3xl border border-[#B69A68]/35 bg-[#17191C]/50 p-6 sm:p-9 backdrop-blur-md space-y-5"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Send a Message</h3>
                <p className="text-xs text-[#F5F0E3]/70 mt-1">
                  Have a custom itinerary question? Write to us directly.
                </p>
              </div>

              <div>
                <label
                  htmlFor="ct-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F0E3]/80 mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="ct-name"
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => {
                    setContactForm((p) => ({ ...p, name: e.target.value }));
                    if (error) setError('');
                  }}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-[#B69A68]/30 bg-[#17191C]/75 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#B69A68] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ct-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F0E3]/80 mb-2"
                >
                  Email Address
                </label>
                <input
                  id="ct-email"
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#B69A68]/30 bg-[#17191C]/75 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#B69A68] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ct-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F0E3]/80 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="ct-message"
                  rows="4"
                  required
                  value={contactForm.message}
                  onChange={(e) => {
                    setContactForm((p) => ({ ...p, message: e.target.value }));
                    if (error) setError('');
                  }}
                  placeholder="Tell us about your upcoming trip or question"
                  className="w-full rounded-xl border border-[#B69A68]/30 bg-[#17191C]/75 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#B69A68] focus:outline-none"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-xs text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-300" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#B69A68] px-6 py-3.5 text-sm font-bold text-[#17191C] transition-all hover:bg-[#c8ae7d]"
              >
                <Send className="h-4 w-4" />
                Send Email Enquiry
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Google Maps Location */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#B69A68]/40 bg-[#17191C]/40 p-2 sm:p-3 shadow-xl space-y-2">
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
          <div className="overflow-hidden rounded-2xl h-72 sm:h-96 w-full bg-[#0f293c]">
            <iframe
              title="YnD Travels — 89/4f, Valluvan Thottam, Nehru Street, 15 Velampalayam, Tirupur - 641652"
              src="https://maps.google.com/maps?q=89%2F4f%2C%20Valluvan%20Thottam%2C%20Nehru%20Street%2C%2015%20Velampalayam%2C%20Tirupur%20-%20641652&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
