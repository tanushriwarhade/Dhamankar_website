import React from 'react';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import Link from 'next/link';

export const revalidate = 60;

export const metadata = {
  title: 'New Haute Arrivals | Dhamankar Silver & Sons',
  description: 'Discover the latest fine jewellery creations fresh from the Dhamankar silver atelier.',
};

export default async function NewArrivalsPage() {
  const [products, settings] = await Promise.all([
    prisma.product.findMany({
      where: { isAvailable: true, isNewArrival: true },
      orderBy: { createdAt: 'desc' },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
      },
    }),
    prisma.siteSettings.findUnique({ where: { id: 'settings-default' } }),
  ]);

  return (
    <div className="bg-white min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-silver-600 mb-6 font-light">
          <Link href="/" className="hover:text-navy-950">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-950 font-normal">New Arrivals</span>
        </nav>

        <SectionHeader
          subtitle="Latest Salon Releases"
          title="New Haute Arrivals"
          description="Freshly sculpted and hand-finished masterpieces crafted in pure 925 sterling silver with precision pavé stones and mirror platinum sheen."
          alignment="left"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              whatsappNumber={settings?.whatsappNumber}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
