import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import YndLogo from './YndLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F5F0E3] text-[#17191C]/80 border-t border-[#B69A68]/30 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#B69A68]/25">
          <div className="lg:col-span-4 space-y-4">
            <YndLogo size="md" />
            <p className="text-sm text-[#17191C]/70 leading-relaxed max-w-sm">
              {BUSINESS_INFO.description}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#173D59]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-[#B69A68]">Home</a></li>
              <li><a href="#journey" className="hover:text-[#B69A68]">Journey</a></li>
              <li><a href="#comfort" className="hover:text-[#B69A68]">Cabin Comfort</a></li>
              <li><a href="#fleet" className="hover:text-[#B69A68]">Our Fleet</a></li>
              <li><a href="#destinations" className="hover:text-[#B69A68]">Destinations</a></li>
              <li><a href="#booking" className="hover:text-[#B69A68]">Booking</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#173D59]">
              Travel Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>Family &amp; Group Tours</li>
              <li>Honeymoon &amp; Adventure Trips</li>
              <li>Corporate Travel</li>
              <li>Weekend Getaways</li>
              <li>Local, Outstation &amp; Airport Transfers</li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#173D59]">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={BUSINESS_INFO.phoneHref} className="inline-flex items-center gap-2.5 hover:text-[#B69A68]">
                  <Phone className="h-4 w-4 text-[#B69A68]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#B69A68]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B69A68]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="inline-flex items-center gap-2.5 hover:text-[#B69A68]">
                  <Mail className="h-4 w-4 text-[#B69A68]" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B69A68] mt-0.5" />
                <div>
                  <p>{BUSINESS_INFO.address}</p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-[#173D59] hover:text-[#B69A68]"
                  >
                    Google Maps <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </li>
              {BUSINESS_INFO.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[#B69A68]"
                  >
                    <Instagram className="h-4 w-4 text-[#B69A68]" />
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 text-xs text-[#17191C]/55">
          <p>&copy; {currentYear} {BUSINESS_INFO.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_INFO.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#173D59] underline underline-offset-2"
            >
              YnD Tours &amp; Travels — Privacy &amp; Policy
            </a>
            <a
              href={BUSINESS_INFO.termsConditionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#173D59] underline underline-offset-2"
            >
              Terms &amp; Conditions
            </a>
          </div>
          <p>
            Application developed by{' '}
            <a
              href="https://inmy.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#173D59] hover:text-[#B69A68] underline underline-offset-2"
            >
              InMy
            </a>
          </p>
          <p>EVERY MILE. EVERY MEMORY. EVERY JOURNEY.</p>
        </div>
      </div>
    </footer>
  );
}
