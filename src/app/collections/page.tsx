import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import SectionHeader from '@/components/SectionHeader';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const revalidate = 60;

export const metadata = {
  title: 'Curated Collections | Dhamankar Silver & Sons',
  description: 'Explore the iconic collections of Dhamankar Silver & Sons: The Royal Swan, Midnight Sapphire, Haute Luminary, and Artisan Filigree.',
};

export default async function CollectionsPage() {
  const collections = await prisma.collection.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    include: {
      products: {
        where: { isAvailable: true },
        select: { id: true },
      },
    },
  });

  return (
    <div className="bg-white min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Curated Maisons"
          title="The Signature Collections"
          description="Each collection by Dhamankar Silver & Sons represents an artistic exploration of noble silver, expressing architectural balance and poetic grace."
        />

        <div className="space-y-16 lg:space-y-24 mt-12">
          {collections.map((col, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={col.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-silver-100 border border-silver-300 shadow-xl group">
                    <Image
                      src={col.bannerImage || col.image || '/images/brand/swan-collection.jpg'}
                      alt={col.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#041638]/20 group-hover:bg-transparent transition-colors" />
                  </div>
                </div>

                {/* Editorial Description */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-[1px] bg-silver-400" />
                    <span className="text-[11px] uppercase tracking-[0.24em] text-navy-900 font-light">
                      Collection {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-navy-950 font-normal leading-tight">
                    {col.name}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-silver-600 font-light leading-relaxed">
                    {col.description}
                  </p>

                  <div className="mt-8 flex items-center gap-6">
                    <Link
                      href={`/collections/${col.slug}`}
                      className="inline-flex items-center gap-2 bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors font-medium shadow"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <span className="text-xs text-silver-500 font-light">
                      {col.products.length} exclusive creations
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
