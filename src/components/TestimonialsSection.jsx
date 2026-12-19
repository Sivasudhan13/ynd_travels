import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, MessageSquarePlus } from 'lucide-react';
import { VERIFIED_TESTIMONIALS } from '../data/business';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hasTestimonials = VERIFIED_TESTIMONIALS.length > 0;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? VERIFIED_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === VERIFIED_TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="bg-white py-20 sm:py-28 text-[#17191C] border-t border-[#B69A68]/20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
          Guest Experiences
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
          VOICES FROM THE JOURNEY.
        </h2>

        {hasTestimonials ? (
          <div className="mt-10 relative rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/60 p-8 sm:p-12 shadow-sm">
            <Quote className="mx-auto h-8 w-8 text-[#B69A68] mb-5" />
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#173D59] leading-snug">
              &ldquo;{VERIFIED_TESTIMONIALS[activeIndex].quote}&rdquo;
            </p>
            <p className="mt-5 text-sm font-bold text-[#17191C]">
              {VERIFIED_TESTIMONIALS[activeIndex].author}
            </p>
            <p className="text-xs text-[#17191C]/65">
              {VERIFIED_TESTIMONIALS[activeIndex].route}
            </p>

            {VERIFIED_TESTIMONIALS.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173D59]/25 bg-white text-[#173D59] hover:border-[#B69A68]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173D59]/25 bg-white text-[#173D59] hover:border-[#B69A68]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-[#B69A68]/35 bg-[#F5F0E3]/65 p-8 sm:p-12">
            <MessageSquarePlus className="mx-auto h-8 w-8 text-[#B69A68] mb-4" />
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#173D59]">
              Verified Traveller Stories Coming Soon
            </h3>
            <p className="mt-2.5 mx-auto max-w-xl text-sm text-[#17191C]/70 leading-relaxed">
              We publish only genuine guest feedback from completed YND Tours and Travels journeys.
              Travelled with us recently? Share your experience via our contact form below.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
