import React from 'react';
import SectionHeader from '@/components/SectionHeader';

export const metadata = {
  title: 'Terms & Conditions | Dhamankar Silver & Sons',
  description: 'Official Terms & Conditions governing fine jewellery acquisitions, hallmarking, and concierge services.',
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Legal & Governance"
          title="Terms & Conditions"
          description="Terms governing Dhamankar Silver & Sons showroom services and fine jewellery catalogue browsing."
          alignment="left"
        />

        <div className="prose prose-sm max-w-none text-silver-600 space-y-8 font-light leading-relaxed">
          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">1. Noble Silver Hallmarking & Purity</h3>
            <p className="mt-2 text-sm">
              All silver creations presented by Dhamankar Silver & Sons are crafted from certified 925 sterling silver containing a minimum of 92.5% pure silver alloyed with noble strengthening elements. Every piece carries the official hallmark stamp.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">2. Handcrafted Variations</h3>
            <p className="mt-2 text-sm">
              Because our jewellery involves master hand-setting, hand-polishing, and artisanal filigree, nominal tolerances in gram weights (+/- 5%) and stone carat equivalents may occur naturally, certifying the unique human craftsmanship of every piece.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">3. Pricing & Private Quotations</h3>
            <p className="mt-2 text-sm">
              Catalogue prices reflect prevailing bullion and artisanal rates. For bespoke commissions and high jewellery suites, formal quotations provided via our concierge are valid for 7 business days.
            </p>
          </section>

          <section>
            <h3 className="font-serif text-xl text-navy-950 font-normal">4. Insured Concierge Transit</h3>
            <p className="mt-2 text-sm">
              All dispatches are shipped in sealed, tamper-evident royal velvet cases via verified insured courier partners. Consignments require physical signature verification upon arrival.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
