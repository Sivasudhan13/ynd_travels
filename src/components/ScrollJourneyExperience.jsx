import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollJourneyExperience() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(frameRef.current, {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-[#F5F0E3] py-20 sm:py-28 text-[#17191C] border-t border-[#B69A68]/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B69A68]/50 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173D59]">
              <Compass className="h-3.5 w-3.5 text-[#B69A68]" />
              <span>
                The <span className="normal-case">YnD</span> Journey
              </span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#173D59]">
              EXPERIENCE THE <span className="text-[#B69A68]">JOURNEY.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#17191C]/70 max-w-md">
            Every mile crafted for comfort, scenic beauty, and unforgettable memories with YnD Tours
            and Travels.
          </p>
        </div>

        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-3xl border border-[#B69A68]/40 bg-white p-2 sm:p-3 shadow-[0_28px_70px_rgba(23,61,89,0.14)]"
        >
          <div className="relative overflow-hidden rounded-2xl bg-[#17191C] aspect-video">
            <video
              src="/video/video2_no_watermark.mp4"
              poster="/images/journey/scene-1-mountain.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
