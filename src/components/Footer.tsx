'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, ShieldCheck, ArrowRight } from 'lucide-react';

interface FooterProps {
  settings?: {
    brandName?: string;
    phone?: string;
    whatsappNumber?: string;
    email?: string;
    address?: string;
    storeHours?: string;
    instagramUrl?: string;
    facebookUrl?: string;
  };
}

export default function Footer({ settings }: FooterProps) {
  const brandName = settings?.brandName || 'Dhamankar Silver & Sons';
  const phone = settings?.phone || '+91 88887 24444';
  const whatsappNumber = settings?.whatsappNumber || '918888724444';
  const email = settings?.email || 'concierge@dhamankarsilver.com';
  const address = settings?.address || 'Near Shree Jewellers, Malwadi Road, NDA Road, Warje, Pune, Maharashtra 411058';
  const storeHours = settings?.storeHours || 'Monday – Sunday: 10:30 AM – 9:00 PM';
  const instagramUrl = settings?.instagramUrl || 'https://instagram.com';
  const facebookUrl = settings?.facebookUrl || 'https://facebook.com';

  return (
    <footer className="bg-[#041638] text-white border-t border-silver-400/20 pt-16 pb-12 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Branding & Swan Seal */}
        <div className="flex flex-col items-center text-center pb-12 border-b border-silver-400/15">
          <div className="relative h-16 sm:h-20 w-64 sm:w-80 mb-4">
            <Image
              src="/images/brand/logo-light-transparent.png"
              alt="Dhamankar Silver & Sons - Royal Swan Emblem"
              fill
              className="object-contain"
            />
          </div>
          <p className="max-w-xl text-silver-300 font-light text-sm sm:text-base leading-relaxed tracking-wide font-sans">
            Dedicated to pure 925 sterling silver craftsmanship. Each heirloom design captures the poise and regal majesty of the royal swan.
          </p>
          <div className="flex items-center gap-2 mt-4 text-xs tracking-widest text-silver-400 uppercase">
            <ShieldCheck className="w-4 h-4 text-silver-300" />
            <span>Certified 925 Sterling Silver • Lifetime Radiance Finish</span>
          </div>
        </div>

        {/* Multi-column editorial footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-silver-400/15">
          {/* Column 1: Curated Collections */}
          <div>
            <h4 className="font-serif text-lg tracking-wider text-white mb-5 uppercase text-[15px] border-b border-silver-400/20 pb-2">
              Collections
            </h4>
            <ul className="space-y-3 text-sm text-silver-300 font-light">
              <li>
                <Link href="/collections/royal-swan-collection" className="hover:text-white transition-colors">
                  The Royal Swan Collection
                </Link>
              </li>
              <li>
                <Link href="/collections/midnight-sapphire" className="hover:text-white transition-colors">
                  Midnight Sapphire & Silver
                </Link>
              </li>
              <li>
                <Link href="/collections/haute-luminary" className="hover:text-white transition-colors">
                  Haute Luminary Solitaires
                </Link>
              </li>
              <li>
                <Link href="/collections/artisan-filigree" className="hover:text-white transition-colors">
                  Artisan Filigree & Chandelier
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="hover:text-white transition-colors">
                  Latest Haute Creations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: The House */}
          <div>
            <h4 className="font-serif text-lg tracking-wider text-white mb-5 uppercase text-[15px] border-b border-silver-400/20 pb-2">
              The House
            </h4>
            <ul className="space-y-3 text-sm text-silver-300 font-light">
              <li>
                <Link href="/story" className="hover:text-white transition-colors">
                  Our Story & Heritage
                </Link>
              </li>
              <li>
                <Link href="/craftsmanship" className="hover:text-white transition-colors">
                  925 Silver Silversmithing
                </Link>
              </li>
              <li>
                <Link href="/store-location" className="hover:text-white transition-colors">
                  Jewellery Store Location
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Store
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white transition-colors opacity-60 text-xs">
                  Store Management Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Store Contact & Address */}
          <div>
            <h4 className="font-serif text-lg tracking-wider text-white mb-5 uppercase text-[15px] border-b border-silver-400/20 pb-2">
              Store Contact
            </h4>
            <ul className="space-y-3.5 text-sm text-silver-300 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-silver-400 shrink-0 mt-1" />
                <span className="leading-snug">{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-silver-400 shrink-0" />
                <a href={`tel:${phone}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-silver-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-silver-400 shrink-0 mt-0.5" />
                <span className="text-xs text-silver-400 leading-relaxed">{storeHours}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Jewellery Updates */}
          <div>
            <h4 className="font-serif text-lg tracking-wider text-white mb-5 uppercase text-[15px] border-b border-silver-400/20 pb-2">
              Jewellery Updates
            </h4>
            <p className="text-xs text-silver-300 leading-relaxed font-light mb-4">
              Receive updates on new 92.5 sterling silver collections, gold-polished arrivals, and festive store offers.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for subscribing to Dhamankar Silver & Sons private updates.');
              }}
              className="space-y-2"
            >
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  className="w-full bg-[#082567]/50 border border-silver-400/30 text-white placeholder-silver-400 text-xs px-3.5 py-2.5 focus:outline-none focus:border-white transition-colors rounded-none"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-silver-200 text-[#041638] hover:bg-white transition-colors flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            <div className="flex items-center gap-4 mt-6">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-silver-400/30 flex items-center justify-center text-silver-300 hover:text-white hover:border-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-silver-400/30 flex items-center justify-center text-silver-300 hover:text-white hover:border-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar with legal & copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-silver-400 gap-4">
          <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-silver-200 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-silver-200 transition-colors">
              Terms & Conditions
            </Link>
            <span>•</span>
            <Link href="/store-location" className="hover:text-silver-200 transition-colors">
              Store Locator
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
