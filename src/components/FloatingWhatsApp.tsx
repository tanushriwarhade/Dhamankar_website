'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  whatsappNumber?: string;
  defaultMessage?: string;
}

export default function FloatingWhatsApp({
  whatsappNumber = '918888724444',
  defaultMessage = 'Hello Dhamankar Silver & Sons Concierge, I would like to inquire about your fine jewellery collection.',
}: FloatingWhatsAppProps) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Concierge on WhatsApp"
        className="group flex items-center gap-3 bg-[#041638] text-white border border-silver-400/40 px-4 py-3 rounded-full shadow-2xl hover:bg-[#082567] hover:border-silver-200 transition-all duration-300 hover:scale-105"
      >
        <div className="relative flex items-center justify-center w-7 h-7 bg-emerald-500 rounded-full text-white shadow-md">
          <MessageCircle className="w-4 h-4 fill-current" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-300 rounded-full animate-ping" />
        </div>
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-[10px] uppercase tracking-widest text-silver-300 font-light">
            Jewellery Store
          </span>
          <span className="text-xs font-medium tracking-wide">
            WhatsApp Store Enquiry
          </span>
        </div>
      </a>
    </div>
  );
}
