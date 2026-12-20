import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Armchair, ShieldCheck, UserCheck, Compass, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Armchair, ShieldCheck, UserCheck, Compass, Sparkles];

export default function WhyChooseSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="bg-white py-24 sm:py-32 text-[#17191C] border-t border-[#B69A68]/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl space-y-3 mb-14">
          <span className="inline-block rounded-full border border-[#B69A68]/50 bg-[#F5F0E3] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
            Why Travel With YnD?
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#173D59]">
            THE <span className="text-[#B69A68]">YnD STANDARD</span> ON EVERY MILE.
          </h2>
          <p className="text-sm sm:text-base text-[#17191C]/70 leading-relaxed">
            Built around passenger peace of mind, punctual coordination, and attentive hospitality.
          </p>
        </div>

        <div className="why-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="why-card rounded-3xl border border-[#B69A68]/30 bg-[#F5F0E3]/55 p-7 transition-all duration-300 hover:border-[#B69A68] hover:bg-[#F5F0E3] hover:shadow-[0_18px_45px_rgba(23,61,89,0.08)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B69A68]/45 bg-white text-[#B69A68] shadow-sm mb-5">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-bold text-[#173D59]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#17191C]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
