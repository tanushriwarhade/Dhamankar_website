'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, Phone, MessageCircle } from 'lucide-react';

interface AnnouncementBarProps {
  text?: string;
  phone?: string;
  whatsappNumber?: string;
}

export default function AnnouncementBar({
  text = 'Complimentary Royal Hallmarked Velvet Packaging & Insured Concierge Delivery Across India',
  phone = '+91 88887 24444',
  whatsappNumber = '918888724444',
}: AnnouncementBarProps) {
  return (
    <div className="bg-[#041638] text-white border-b border-silver-400/20 text-xs py-2 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <div className="flex items-center gap-2 font-light tracking-widest uppercase text-[11px] text-silver-300">
          <Sparkles className="w-3 h-3 text-silver-400 shrink-0" />
          <span>{text}</span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-[11px] tracking-wider text-silver-300">
          <a
            href={`tel:${phone}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3 h-3 text-silver-400" />
            <span>Concierge: {phone}</span>
          </a>
          <span className="text-silver-500">|</span>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Dhamankar Silver & Sons, I would like to inquire about your jewellery store collection.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-silver-300 hover:text-white transition-colors"
          >
            <MessageCircle className="w-3 h-3 text-emerald-400" />
            <span>WhatsApp Store</span>
          </a>
        </div>
      </div>
    </div>
  );
}
