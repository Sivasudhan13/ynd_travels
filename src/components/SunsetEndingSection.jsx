import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import YndLogo from './YndLogo';

gsap.registerPlugin(ScrollTrigger);

export default function SunsetEndingSection() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08 },
        {
          scale: 0.94,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        }
      );

      gsap.from(contentRef.current?.children || [], {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F0E3] to-[#F5F0E3] py-24 sm:py-32 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
        {/* Sunset Road Image Gently Pulling Away into Ivory */}
        <div className="relative overflow-hidden rounded-3xl border border-[#B69A68]/40 bg-white p-2 shadow-[0_24px_70px_rgba(23,61,89,0.12)]">
          <div className="relative overflow-hidden rounded-2xl aspect-[16/7]">
            <img
              ref={imageRef}
              src="/images/journey/scene-6-sunset.jpg"
              alt="Luxury touring SUV driving toward a golden sunset horizon"
              loading="lazy"
              className="h-full w-full object-cover will-change-transform"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#F5F0E3] via-transparent to-transparent"
            />
          </div>
        </div>

        {/* Final Brand Reveal */}
        <div ref={contentRef} className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex justify-center">
            <YndLogo size="lg" className="shadow-md" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#173D59] leading-[1.08]">
            EVERY MILE. EVERY MEMORY.{' '}
            <span className="text-[#B69A68]">EVERY JOURNEY.</span>
          </h2>

          <div className="pt-2">
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#B69A68] px-8 py-4 text-sm font-extrabold tracking-wider text-[#17191C] shadow-[0_12px_30px_rgba(182,154,104,0.35)] transition-all hover:bg-[#c8ae7d]"
            >
              START YOUR JOURNEY
              <ArrowUp className="h-4 w-4 text-[#173D59]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
