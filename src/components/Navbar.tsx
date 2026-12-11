'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Search, Heart, Menu, X, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

interface NavbarProps {
  onOpenSearch: () => void;
}

export default function Navbar({ onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { totalCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collections', href: '/collections' },
    { name: 'Silver Jewellery', href: '/jewellery' },
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Our Story', href: '/story' },
    { name: 'Craftsmanship', href: '/craftsmanship' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#041638]/95 backdrop-blur-md shadow-xl border-b border-silver-400/20 text-white'
          : 'bg-[#041638] text-white border-b border-silver-400/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tier 1: Top Brand Identity Bar */}
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'py-2' : 'py-3 sm:py-4'}`}>
          {/* Left: Showroom Flagship Info & Mobile Toggle */}
          <div className="flex items-center gap-4 flex-1 justify-start">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 text-silver-300 hover:text-white transition-colors lg:hidden"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link
              href="/store-location"
              className="hidden lg:flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-silver-300 hover:text-white transition-colors font-light"
            >
              <MapPin className="w-3.5 h-3.5 text-silver-400" />
              <span>Warje, Pune Showroom</span>
            </Link>
          </div>

          {/* Center: Official Brand Logo & Swan Emblem */}
          <div className="flex items-center justify-center shrink-0">
            <Link href="/" className="group flex flex-col items-center">
              <div
                className={`relative transition-all duration-300 group-hover:scale-[1.02] ${
                  isScrolled
                    ? 'h-11 sm:h-12 w-48 sm:w-56'
                    : 'h-14 sm:h-16 md:h-18 w-56 sm:w-68 md:w-72'
                }`}
              >
                <Image
                  src="/images/brand/logo-light-transparent.png"
                  alt="Dhamankar Silver & Sons - Royal Swan Emblem"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 768px) 220px, 290px"
                />
              </div>
            </Link>
          </div>

          {/* Right: Search, Wishlist & Boutique Assistance */}
          <div className="flex items-center gap-3 sm:gap-5 flex-1 justify-end">
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 text-silver-300 hover:text-white transition-colors p-1 text-[11px] uppercase tracking-wider font-light"
              aria-label="Search Fine Jewellery"
            >
              <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <span className="text-silver-500 hidden sm:inline">|</span>

            <Link
              href="/wishlist"
              className="relative flex items-center gap-1.5 text-silver-300 hover:text-white transition-colors p-1 text-[11px] uppercase tracking-wider font-light"
              aria-label="Saved Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              <span className="hidden sm:inline">Wishlist</span>
              {totalCount > 0 && (
                <span className="bg-silver-200 text-[#041638] font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center ml-0.5">
                  {totalCount}
                </span>
              )}
            </Link>

            <Link
              href="/contact"
              className="hidden xl:inline-flex items-center gap-1.5 bg-silver-200/10 hover:bg-silver-200 hover:text-[#041638] text-silver-200 border border-silver-400/30 text-[10px] uppercase tracking-[0.18em] px-3.5 py-1.5 transition-all font-medium ml-2"
            >
              <span>Store Contact</span>
            </Link>
          </div>
        </div>

        {/* Tier 2: Perfectly Centered, Unified Horizontal Navigation Links */}
        <nav
          className={`hidden lg:flex items-center justify-center border-t border-silver-400/15 transition-all duration-300 ${
            isScrolled ? 'py-2 gap-7' : 'py-3 gap-8 xl:gap-10'
          }`}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[12px] tracking-[0.2em] uppercase font-normal transition-all relative py-1 px-1 group ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-silver-300 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {/* Active Indicator Underline */}
                {isActive ? (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-silver-400/20 via-silver-200 to-silver-400/20" />
                ) : (
                  <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-silver-300 transition-all duration-300 group-hover:w-full group-hover:left-0" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sophisticated Slide-out Drawer for Mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#041638]/85 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-[#041638] text-white border-r border-silver-400/20 p-6 flex flex-col justify-between shadow-2xl z-50">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-silver-400/15">
                <div className="relative h-12 w-44">
                  <Image
                    src="/images/brand/logo-light-transparent.png"
                    alt="Dhamankar Silver & Sons"
                    fill
                    className="object-contain"
                  />
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-silver-300 hover:text-white p-1"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links in Mobile */}
              <div className="mt-8 space-y-3">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-2.5 text-xs tracking-[0.2em] uppercase transition-colors ${
                        isActive
                          ? 'text-white font-medium pl-3 border-l-2 border-silver-300 bg-[#082567]/40'
                          : 'text-silver-300 hover:text-white hover:pl-2'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              {/* Additional Quick Access in Mobile */}
              <div className="mt-8 pt-6 border-t border-silver-400/15 space-y-3">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 text-xs tracking-wider uppercase text-silver-300 hover:text-white"
                >
                  <span>Saved Wishlist</span>
                  <span className="bg-silver-200 text-[#041638] text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {totalCount} items
                  </span>
                </Link>
                <Link
                  href="/store-location"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-xs tracking-wider uppercase text-silver-300 hover:text-white"
                >
                  Warje, Pune Showroom
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-silver-400/15 text-xs text-silver-400 space-y-1">
              <p className="font-serif italic text-sm text-silver-200">Dhamankar Silver & Sons</p>
              <p className="text-[11px]">Warje, Pune • 92.5 Sterling Silver</p>
              <p className="pt-1 text-[10px] text-silver-500 uppercase tracking-wider">
                Certified Noble Silversmiths
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
