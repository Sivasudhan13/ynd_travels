import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.brandName}, I would like to enquire about booking a journey.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Ynd Tours and Travels"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#B69A68] bg-[#173D59] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_12px_30px_rgba(23,25,28,0.4)] transition-transform hover:scale-105 hover:bg-[#1f4f73]"
    >
      <MessageCircle className="h-5 w-5 text-[#B69A68]" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
