import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { SERVICES_DATA } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection({ onSelectService }) {
  const sectionRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookService = (service) => {
    setActiveService(null);
    if (onSelectService) {
      onSelectService({ destination: '', notes: `Enquiry for ${service.title}` });
    }
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-white py-24 sm:py-32 text-[#17191C] border-t border-[#B69A68]/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-3xl space-y-3 mb-14">
          <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            Travel Services
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            TAILORED JOURNEYS FOR EVERY OCCASION.
          </h2>
          <p className="text-sm sm:text-base text-[#17191C]/70 leading-relaxed">
            From serene family vacations and honeymoon escapes to punctual corporate transit and
            airport transfers, every ride is arranged to your schedule.
          </p>
        </div>

        {/* 8 Service Cards */}
        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="service-card group flex flex-col overflow-hidden rounded-3xl border border-[#B69A68]/25 bg-[#F5F0E3]/55 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#B69A68] hover:shadow-[0_20px_45px_rgba(23,61,89,0.12)]"
            >
              <div className="relative h-48 overflow-hidden bg-[#173D59]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#17191C]/70 via-transparent to-transparent"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#173D59]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#B69A68] backdrop-blur-sm">
                  {service.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#173D59]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#17191C]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#173D59] transition-colors group-hover:text-[#B69A68] self-start"
                >
                  Explore More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Explore More Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17191C]/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#B69A68]/40 bg-[#F5F0E3] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#17191C]/70 text-white hover:bg-[#173D59]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-52 w-full overflow-hidden bg-[#173D59]">
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <span className="inline-block rounded-full bg-[#173D59] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#B69A68]">
                  {activeService.tag}
                </span>
                <h3 className="font-display text-3xl font-bold text-[#173D59]">
                  {activeService.title}
                </h3>
                <p className="text-sm text-[#17191C]/80 leading-relaxed">
                  {activeService.details}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookService(activeService)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#173D59] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1f4f73]"
                  >
                    Request a Booking
                    <ArrowUpRight className="h-4 w-4 text-[#B69A68]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="rounded-full border border-[#173D59]/30 px-5 py-3 text-sm font-semibold text-[#173D59] hover:bg-white/60"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
