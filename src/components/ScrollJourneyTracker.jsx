import React, { useEffect, useState } from 'react';
import { Car } from 'lucide-react';

export default function ScrollJourneyTracker() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 hidden md:block"
    >
      <div className="relative h-1 w-full bg-[#17191C]/20 backdrop-blur-sm">
        <div
          className="h-full bg-gradient-to-r from-[#173D59] via-[#B69A68] to-[#173D59] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
        <div
          className="absolute -top-3.5 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-[#B69A68] bg-[#173D59] text-[#F5F0E3] shadow-md transition-[left] duration-75"
          style={{ left: `${progress}%` }}
        >
          <Car className="h-3.5 w-3.5 text-[#B69A68]" />
        </div>
      </div>
    </div>
  );
}
