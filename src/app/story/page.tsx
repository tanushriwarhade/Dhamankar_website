import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import { ShieldCheck, Sparkles, Award, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Our Story & Heritage | Dhamankar Silver & Sons',
  description: 'Discover the heritage of Dhamankar Silver & Sons, the symbolism of the royal swan, and our uncompromising standard of luxury silversmithing.',
};

export default function StoryPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative h-[50vh] sm:h-[60vh] bg-[#041638] text-white flex items-center overflow-hidden">
        <Image
          src="/images/hero/royal-navy-editorial.jpg"
          alt="Dhamankar Heritage"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041638] via-transparent to-[#041638]/40" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-silver-300 font-light block mb-3">
            The Maison’s Philosophy
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal">
            An Expression of Timeless Elegance
          </h1>
          <p className="mt-4 text-sm sm:text-base text-silver-300 font-light leading-relaxed max-w-xl mx-auto">
            Honouring noble silversmithing with modern architectural grace and the eternal majesty of the royal swan.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 space-y-24">
        {/* Section 1: The Foundation of Silver Artistry */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 relative">
            <div className="relative aspect-[4/5] bg-silver-100 overflow-hidden border border-silver-300 shadow-xl">
              <Image
                src="/images/hero/hero-arch.jpg"
                alt="Architectural Romance"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-6">
            <span className="text-xs uppercase tracking-[0.22em] text-navy-900 font-light block mb-2">
              Philosophical Roots
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy-950 font-normal leading-tight">
              Noble Silver Reimagined
            </h2>
            <p className="mt-6 text-sm text-silver-600 leading-relaxed font-light">
              Silver has fascinated civilizations for millenia, celebrated for its pure lunar luster, cool crystalline touch, and natural luminescence. At Dhamankar Silver & Sons, our devotion is singular: elevating pure 925 sterling silver into high jewellery that transcends seasonal trends.
            </p>
            <p className="mt-4 text-sm text-silver-600 leading-relaxed font-light">
              Rather than treating silver as a secondary alloy, we treat it with the reverence demanded by haute joaillerie — employing micro-pavé settings, hand-pierced openwork, and dual platinum electroplating.
            </p>
          </div>
        </div>

        {/* Section 2: The Royal Swan Insignia */}
        <div className="bg-[#041638] text-white p-8 sm:p-14 border border-silver-400/20 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <span className="text-xs uppercase tracking-[0.24em] text-silver-300 font-light block mb-2">
                The Insignia
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
                Grace in Every Detail
              </h2>
              <p className="mt-4 text-sm text-silver-300 leading-relaxed font-light">
                The royal swan in our crest is not a coincidental motif; it embodies the ideals of poise, fidelity, and sovereign grace. Gliding effortlessly through still waters, the swan reflects perfect calm while maintaining purposeful balance.
              </p>
              <p className="mt-4 text-sm text-silver-300 leading-relaxed font-light">
                In our workshop, this philosophy governs every curvature. From the sweep of a pendant loop to the subtle contour of a cocktail ring shank, every line is crafted to feel natural, poised, and eternal.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-56 h-56 rounded-full bg-[#082567]/50 border border-silver-400/40 p-6 flex items-center justify-center">
                <Image
                  src="/images/brand/logo-light-transparent.png"
                  alt="Dhamankar Swan Emblem"
                  width={200}
                  height={140}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Pillars of Trust */}
        <div className="text-center max-w-3xl mx-auto pt-8">
          <SectionHeader
            subtitle="The Dhamankar Standard"
            title="Four Pillars of Integrity"
            description="Our customer commitments remain steadfast across every collection and commission."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left mt-10">
            <div className="p-6 bg-silver-50 border border-silver-200">
              <ShieldCheck className="w-6 h-6 text-navy-950 mb-3" />
              <h4 className="font-serif text-lg text-navy-950">925 Hallmark Certification</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Absolute transparency in purity. Stamped with official hallmarks adhering to national precious metal standards.
              </p>
            </div>

            <div className="p-6 bg-silver-50 border border-silver-200">
              <Sparkles className="w-6 h-6 text-navy-950 mb-3" />
              <h4 className="font-serif text-lg text-navy-950">Dual Rhodium Shield</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Platinum group rhodium electroplating provides an impenetrable anti-tarnish barrier with diamond-like reflectivity.
              </p>
            </div>

            <div className="p-6 bg-silver-50 border border-silver-200">
              <Award className="w-6 h-6 text-navy-950 mb-3" />
              <h4 className="font-serif text-lg text-navy-950">Microscope Pavé Accuracy</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Individual hand-setting under binocular loupes ensures flawless stone alignment and secure lifelong prong grip.
              </p>
            </div>

            <div className="p-6 bg-silver-50 border border-silver-200">
              <ShieldCheck className="w-6 h-6 text-navy-950 mb-3" />
              <h4 className="font-serif text-lg text-navy-950">Bespoke Concierge Care</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Direct client advisors assist with custom size adjustments, private appointments, and insured delivery across India.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <Link
              href="/jewellery"
              className="inline-flex items-center gap-2 bg-[#041638] text-white hover:bg-[#082567] text-xs uppercase tracking-widest px-8 py-4 transition-colors font-medium shadow"
            >
              <span>Explore The Fine Jewellery Atelier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
