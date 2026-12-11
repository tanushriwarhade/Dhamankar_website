import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import { ShieldCheck, Sparkles, Award, Hammer, Gem, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'Craftsmanship & Savoir-Faire | Dhamankar Silver & Sons',
  description: 'Learn about our 925 sterling silver silversmithing, micro-pavé setting, hand-polishing, and dual platinum rhodium finishes.',
};

export default function CraftsmanshipPage() {
  const steps = [
    {
      num: '01',
      title: 'Architectural Sculpting & Proportions',
      desc: 'Every design begins with precise anatomical proportioning. Silhouettes are drafted to contour naturally against the collarbone, wrist, or finger, ensuring weight is balanced for royal comfort.',
      image: '/images/hero/hero-arch.jpg',
    },
    {
      num: '02',
      title: 'Noble 925 Sterling Silver Casting',
      desc: 'Only certified virgin silver and deoxidized alloys are melted to form dense, porosity-free castings. Each ingot undergoes spectroscopic assaying before entering the master workshop.',
      image: '/images/products/sapphire-silver-suite.jpg',
    },
    {
      num: '03',
      title: 'Binocular Microscope Pavé Setting',
      desc: 'Master setters work under high-magnification microscopes to cut micro-beads and seat brilliant stones with sub-millimeter precision, maximizing light refraction and stone security.',
      image: '/images/products/cluster-earrings.jpg',
    },
    {
      num: '04',
      title: 'Dual Platinum Rhodium Electroplating',
      desc: 'To guard against oxidation and atmospheric tarnishing, finished silver pieces are submerged into rare platinum-group rhodium baths. This creates a hard, hypoallergenic mirror shield.',
      image: '/images/products/triple-pave-bangle.jpg',
    },
  ];

  return (
    <div className="bg-white min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Atelier Savoir-Faire"
          title="Crafted With Precision. Designed With Grace."
          description="A rare confluence of classical silversmithing discipline and modern optical perfection."
        />

        {/* Visual Process Stages */}
        <div className="mt-16 space-y-20">
          {steps.map((s, idx) => (
            <div
              key={s.num}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="relative aspect-[16/11] bg-silver-100 overflow-hidden border border-silver-300 shadow-xl">
                  <Image src={s.image} alt={s.title} fill className="object-cover" />
                </div>
              </div>

              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                <span className="font-serif text-3xl sm:text-4xl text-silver-400 font-light block mb-2">
                  Stage {s.num}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-navy-950 font-normal leading-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-silver-600 font-light leading-relaxed">
                  {s.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs text-navy-900 font-medium tracking-wider uppercase">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Quality Inspected Benchmark</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quality Banner */}
        <div className="mt-24 p-8 sm:p-12 bg-[#041638] text-white border border-silver-400/30 text-center">
          <Sparkles className="w-8 h-8 text-silver-300 mx-auto mb-3" />
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
            The Dhamankar Hallmarked Standard
          </h3>
          <p className="mt-3 text-sm text-silver-300 font-light max-w-xl mx-auto leading-relaxed">
            Every piece bearing the Dhamankar Silver & Sons name carries an unequivocal guarantee of certified 925 noble purity, hand inspection, and lasting luminescence.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/jewellery"
              className="bg-silver-200 hover:bg-white text-[#041638] text-xs uppercase tracking-widest font-medium px-8 py-3.5 shadow transition-colors"
            >
              View The Creations
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
