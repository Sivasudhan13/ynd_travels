import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(10% 0% 10% 0% round 24px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 24px)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.to(imageRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-[#F5F0E3] py-24 sm:py-32 text-[#17191C]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Split-Screen Parallax Photography */}
          <div className="lg:col-span-6">
            <div
              ref={imageWrapRef}
              className="relative overflow-hidden rounded-3xl border border-[#B69A68]/35 bg-[#173D59] aspect-[4/4.6] shadow-[0_24px_60px_rgba(23,61,89,0.16)]"
            >
              <img
                ref={imageRef}
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
                alt="Scenic mountain lake and winding travel road"
                loading="lazy"
                className="h-[115%] w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#173D59]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#B69A68]/40 bg-[#17191C]/80 p-5 text-white backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B69A68]">
                  YnD Tours and Travels
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#F5F0E3]">
                  Crafted for Comfort, Guided With Care.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Story */}
          <div className="lg:col-span-6 space-y-7">
            <div className="about-reveal space-y-3">
              <span className="inline-block rounded-full border border-[#B69A68]/50 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#173D59]">
                About YnD Tours and Travels
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#173D59] leading-[1.08]">
                {BUSINESS_INFO.aboutHeadline}
              </h2>
            </div>

            <p className="about-reveal text-base sm:text-lg text-[#17191C]/80 leading-relaxed">
              At <strong className="text-[#173D59]">YnD Tours and Travels</strong>, we believe the
              road to your destination should be just as memorable as the arrival. Every journey is
              arranged around unhurried comfort, spotless vehicles, and dependable scheduling.
            </p>

            <p className="about-reveal text-sm sm:text-base text-[#17191C]/70 leading-relaxed">
              Whether you are planning a quiet family retreat in the hills, a seamless airport
              transfer, or an extended multi-city holiday, our team handles every travel detail so
              you can simply enjoy the horizon.
            </p>

            <div className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                { icon: Compass, title: 'Curated Routes', sub: 'Local & Outstation' },
                { icon: ShieldCheck, title: 'Dependable Care', sub: 'Reliable Planning' },
                { icon: Clock, title: 'Punctual Pickups', sub: 'Respecting Your Time' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#B69A68]/30 bg-white p-4 shadow-sm"
                  >
                    <Icon className="h-5 w-5 text-[#B69A68] mb-2" />
                    <p className="text-sm font-bold text-[#173D59]">{item.title}</p>
                    <p className="text-xs text-[#17191C]/65 mt-0.5">{item.sub}</p>
                  </div>
                );
              })}
            </div>

            <div className="about-reveal pt-2">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#173D59] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1f4f73]"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 text-[#B69A68]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
