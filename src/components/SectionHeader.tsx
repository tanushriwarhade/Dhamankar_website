'use client';

import React from 'react';
import Image from 'next/image';

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  alignment?: 'center' | 'left';
  dark?: boolean;
}

export default function SectionHeader({
  subtitle,
  title,
  description,
  alignment = 'center',
  dark = false,
}: SectionHeaderProps) {
  const isCenter = alignment === 'center';

  return (
    <div className={`mb-12 sm:mb-16 ${isCenter ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'}`}>
      {subtitle && (
        <div className={`flex items-center gap-3 mb-3 ${isCenter ? 'justify-center' : 'justify-start'}`}>
          <span className={`w-8 h-[1px] ${dark ? 'bg-silver-400/40' : 'bg-silver-400'}`} />
          <span className={`text-[11px] uppercase tracking-[0.22em] font-light ${dark ? 'text-silver-300' : 'text-navy-900'}`}>
            {subtitle}
          </span>
          <span className={`w-8 h-[1px] ${dark ? 'bg-silver-400/40' : 'bg-silver-400'}`} />
        </div>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight ${
          dark ? 'text-white' : 'text-navy-950'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-sm sm:text-base font-light leading-relaxed font-sans ${
            dark ? 'text-silver-300' : 'text-silver-600'
          }`}
        >
          {description}
        </p>
      )}

      {/* Subtle silver emblem accent */}
      <div className={`flex items-center gap-2 mt-4 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <span className={`h-[1px] w-12 ${dark ? 'bg-silver-400/20' : 'bg-silver-300'}`} />
        <span className={`text-xs ${dark ? 'text-silver-400' : 'text-silver-500'}`}>✦</span>
        <span className={`h-[1px] w-12 ${dark ? 'bg-silver-400/20' : 'bg-silver-300'}`} />
      </div>
    </div>
  );
}
