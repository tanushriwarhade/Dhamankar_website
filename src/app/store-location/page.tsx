import React from 'react';
import SectionHeader from '@/components/SectionHeader';
import { MapPin, Clock, Phone, Mail, Navigation, ShieldCheck, Sparkles, Gift } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Showroom Location (Warje, Pune) | Dhamankar Silver & Sons',
  description: 'Visit the flagship showroom of Dhamankar Silver & Sons on NDA Road, Warje, Pune (Near Shree Jewellers). 92.5 sterling silver jewellery, gold-polished silver, and silver gifting.',
};

export default function StoreLocationPage() {
  const mapSearchUrl = "https://www.google.com/maps/search/?api=1&query=Dhamankar+Silver+%26+Sons+Warje+Pune+NDA+Road";

  return (
    <div className="bg-white min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Pune Showroom"
          title="Visit Our Warje Jewellery Store"
          description="Experience the brilliance of 92.5 sterling silver chains, custom bracelets, statement rings, gold-polished festive pieces, and auspicious silver gifting articles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
          {/* Details Card */}
          <div className="lg:col-span-5 bg-[#041638] text-white p-8 sm:p-10 border border-silver-400/20 shadow-2xl space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[1px] bg-silver-400" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-silver-300 font-light">
                Warje Malwadi Flagship
              </span>
            </div>

            <h3 className="font-serif text-3xl text-white">Pune Jewellery Store</h3>

            <div className="space-y-4 text-sm text-silver-300 font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-silver-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-white block font-medium">Store Address:</strong>
                  Near Shree Jewellers, Malwadi Road, NDA Road, Warje, Pune, Maharashtra 411058
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-silver-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-white block font-medium">Store Timings:</strong>
                  Monday – Sunday: 10:30 AM – 9:00 PM<br />
                  Open all 7 days for fine jewellery consultations
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-silver-400 shrink-0" />
                <div>
                  <strong className="text-white block font-medium">Store Phone:</strong>
                  +91 88887 24444
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-silver-400/20 space-y-3">
              <a
                href={mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center bg-silver-200 hover:bg-white text-[#041638] text-xs uppercase tracking-widest font-medium py-3.5 transition-colors shadow flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Navigate on Google Maps</span>
              </a>

              <Link
                href="/contact"
                className="block text-center border border-silver-400/40 hover:border-white text-white text-xs uppercase tracking-widest font-medium py-3.5 transition-colors"
              >
                Contact Store
              </Link>
            </div>
          </div>

          {/* Showroom Specializations */}
          <div className="lg:col-span-7 bg-silver-50 p-8 sm:p-10 border border-silver-300 space-y-6">
            <h3 className="font-serif text-2xl text-navy-950">In-Store Jewellery Collections</h3>
            <p className="text-sm text-silver-600 font-light leading-relaxed">
              At our Warje jewellery store, patrons can explore certified 92.5 sterling silver ornaments crafted for everyday elegance as well as festive celebrations:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-white border border-silver-200 shadow-sm">
                <Sparkles className="w-5 h-5 text-navy-900 mb-2" />
                <h5 className="font-serif text-base text-navy-950 font-normal">92.5 Silver Chains & Bracelets</h5>
                <p className="text-xs text-silver-600 mt-1 font-light">
                  Hand-linked curb, rope, and box chains alongside contemporary rhodium-finished bracelets.
                </p>
              </div>

              <div className="p-4 bg-white border border-silver-200 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-navy-900 mb-2" />
                <h5 className="font-serif text-base text-navy-950 font-normal">Solitaire & Cocktail Rings</h5>
                <p className="text-xs text-silver-600 mt-1 font-light">
                  Micro-pavé cocktail rings, couple bands, and the signature royal swan wing collection.
                </p>
              </div>

              <div className="p-4 bg-white border border-silver-200 shadow-sm">
                <Sparkles className="w-5 h-5 text-amber-600 mb-2" />
                <h5 className="font-serif text-base text-navy-950 font-normal">Gold-Polished Silver</h5>
                <p className="text-xs text-silver-600 mt-1 font-light">
                  Festive temple jewellery and bridal sets finished in rich 24K gold micro-electroplating.
                </p>
              </div>

              <div className="p-4 bg-white border border-silver-200 shadow-sm">
                <Gift className="w-5 h-5 text-navy-900 mb-2" />
                <h5 className="font-serif text-base text-navy-950 font-normal">Silver Gifting & Idols</h5>
                <p className="text-xs text-silver-600 mt-1 font-light">
                  Hallmarked pure silver coins, pooja articles, auspicious idols, and corporate giftware.
                </p>
              </div>
            </div>

            <div className="p-4 bg-silver-200/50 border border-silver-300 text-xs text-charcoal">
              <strong>Locational Landmark:</strong> Located on <strong>Malwadi Road / NDA Road in Warje, Pune (Near Shree Jewellers)</strong>. Ample parking and personalized showroom viewing trays are available upon arrival.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
