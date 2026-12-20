import React from 'react';

export default function YndLogo({ size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'h-11 w-32 sm:h-12 sm:w-36 rounded-xl',
    md: 'h-16 w-44 sm:h-20 sm:w-56 rounded-2xl',
    lg: 'h-20 w-56 sm:h-24 sm:w-64 rounded-2xl',
  };

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden border border-[#B69A68]/45 bg-[#F5F0E3] shadow-sm ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
    >
      <img
        src="/images/ynd-logo.jpg"
        alt="YnD Tours and Travels Official Logo"
        className="h-full w-full object-cover object-center scale-[1.32]"
      />
    </div>
  );
}
