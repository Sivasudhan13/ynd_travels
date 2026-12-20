import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import YndLogo from './YndLogo';
import CometDial from './CometDial';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const logoRef = useRef(null);
  const titleRef = useRef(null);
  const carRef = useRef(null);
  const roadRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      gsap.set([logoRef.current, titleRef.current], { opacity: 0, y: 24 });
      gsap.set(carRef.current, { x: '-28vw', scale: 0.88, opacity: 0 });
      gsap.set(roadRef.current, { opacity: 0, scaleX: 0.85 });

      tl.to(logoRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.15)
        .to(titleRef.current, { opacity: 1, y: 0, duration: 0.85 }, 0.3)
        .to(roadRef.current, { opacity: 1, scaleX: 1, duration: 0.9 }, 0.35)
        .to(
          carRef.current,
          { x: '0vw', scale: 1, opacity: 1, duration: 1.55, ease: 'power4.out' },
          0.45
        );

      // Scroll-driven subtle camera zoom & forward drive into the journey
      gsap.to(carRef.current, {
        xPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white via-[#F5F0E3]/45 to-[#F5F0E3] pt-28 pb-10 px-5 sm:px-8 text-[#17191C]"
    >
      {/* Top Brand & Headline */}
      <div className="relative z-10 mx-auto max-w-5xl text-center space-y-5 mt-2 sm:mt-4">
        <div ref={logoRef} className="inline-flex justify-center">
          <YndLogo size="lg" className="shadow-md" />
        </div>

        <div ref={titleRef} className="space-y-3">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#173D59] leading-[1.05]">
            YOUR JOURNEY, <span className="text-[#B69A68]">OUR PRIORITY.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#17191C]/70 font-medium">
            Don&apos;t just visit our website — experience the journey from highway horizons to
            refined cabin comfort.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B69A68] bg-[#F5F0E3] px-4 py-1.5 text-xs sm:text-sm font-bold text-[#173D59] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#B69A68]" />
            After 200 km Free Toll Charge
          </div>
        </div>
      </div>

      {/* Centerpiece Realistic Studio Luxury SUV on Road */}
      <div className="relative z-10 mx-auto w-full max-w-5xl my-auto py-4">
        <div ref={carRef} className="relative mx-auto w-full">
          <div className="relative overflow-hidden rounded-3xl border border-[#B69A68]/30 bg-white shadow-[0_30px_80px_rgba(23,61,89,0.14)]">
            <img
              src="/images/suv/suv-studio-entry.jpg"
              alt="YnD Tours and Travels luxury touring SUV on clean white-ivory studio road"
              className="w-full h-auto max-h-[52vh] object-cover object-center block"
            />

            {/* Interactive CometDial Speed Meter Widget */}
            <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-4 sm:right-4 flex flex-col items-center rounded-2xl border border-[#B69A68]/45 bg-white/92 p-3 shadow-lg backdrop-blur-md">
              <CometDial
                defaultValue={80}
                min={0}
                max={200}
                step={5}
                unit=" km/h"
                label="Cruising Speed"
                accent="#B69A68"
                ink="#173D59"
                size={136}
                sweep={280}
                thickness={5}
              />
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#173D59]/75">
                Interactive Speed Meter
              </span>
            </div>
          </div>
        </div>

        {/* Realistic Studio Road Strip Underneath */}
        <div
          ref={roadRef}
          aria-hidden="true"
          className="mx-auto mt-3 h-2 w-[88%] rounded-full bg-gradient-to-r from-transparent via-[#173D59]/25 to-transparent"
        />
      </div>

      {/* Bottom Gold Scroll Indicator & Quick CTA */}
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#173D59] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1f4f73]"
          >
            <Phone className="h-4 w-4 text-[#B69A68]" />
            Contact Us
          </a>
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#B69A68] bg-white px-7 py-3 text-sm font-semibold text-[#173D59] transition-all hover:bg-[#F5F0E3]"
          >
            Book Your Journey
          </a>
        </div>

        <div className="flex flex-col items-center gap-1 pt-1">
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#B69A68]">
            Scroll to Experience
          </span>
          <ChevronDown className="h-4 w-4 text-[#B69A68] animate-scroll-cue" />
        </div>
      </div>
    </section>
  );
}
