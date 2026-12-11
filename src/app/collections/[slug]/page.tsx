import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';

interface SingleCollectionPageProps {
  params: { slug: string };
}

export const revalidate = 60;

export async function generateMetadata({ params }: SingleCollectionPageProps) {
  const collection = await prisma.collection.findUnique({
    where: { slug: params.slug },
  });

  if (!collection) return { title: 'Collection Not Found' };

  return {
    title: `${collection.name} | Dhamankar Silver & Sons`,
    description: collection.description,
  };
}

export default async function SingleCollectionPage({ params }: SingleCollectionPageProps) {
  const collection = await prisma.collection.findUnique({
    where: { slug: params.slug },
    include: {
      products: {
        where: { isAvailable: true },
        include: {
          images: { orderBy: { sortOrder: 'asc' } },
          category: true,
        },
      },
    },
  });

  if (!collection) notFound();

  const settings = await prisma.siteSettings.findUnique({ where: { id: 'settings-default' } });

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Banner */}
      <div className="relative h-[45vh] sm:h-[55vh] bg-[#041638] text-white flex items-center overflow-hidden">
        <Image
          src={collection.bannerImage || collection.image || '/images/brand/swan-collection.jpg'}
          alt={collection.name}
          fill
          priority
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#041638] via-[#041638]/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-silver-300 font-light block mb-3">
            Haute Collection
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal">
            {collection.name}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-silver-300 font-light max-w-2xl mx-auto leading-relaxed">
            {collection.description}
          </p>
        </div>
      </div>

      {/* Products in Collection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <nav className="text-xs text-silver-600 mb-8 font-light">
          <Link href="/" className="hover:text-navy-950">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/collections" className="hover:text-navy-950">Collections</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-950 font-normal">{collection.name}</span>
        </nav>

        {collection.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {collection.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings?.whatsappNumber}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-dashed border-silver-300 bg-silver-50">
            <h3 className="font-serif text-2xl text-navy-950 mb-2">Creations in Preparation</h3>
            <p className="text-xs text-silver-600 max-w-sm mx-auto mb-6">
              New pieces for {collection.name} are currently being finished in our atelier.
            </p>
            <Link
              href="/jewellery"
              className="bg-[#041638] text-white text-xs uppercase tracking-widest px-6 py-3"
            >
              Browse All Jewellery
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
