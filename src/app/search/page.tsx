import React from 'react';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import Link from 'next/link';

interface SearchPageProps {
  searchParams: { q?: string };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';

  const products = query.trim()
    ? await prisma.product.findMany({
        where: {
          AND: [
            { isAvailable: true },
            {
              OR: [
                { name: { contains: query } },
                { description: { contains: query } },
                { purity: { contains: query } },
                { metal: { contains: query } },
                { category: { name: { contains: query } } },
                { collection: { name: { contains: query } } },
              ],
            },
          ],
        },
        include: {
          images: { orderBy: { sortOrder: 'asc' } },
          category: true,
        },
      })
    : [];

  const settings = await prisma.siteSettings.findUnique({ where: { id: 'settings-default' } });

  return (
    <div className="bg-white min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-silver-600 mb-6 font-light">
          <Link href="/" className="hover:text-navy-950">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-950 font-normal">Search Catalogue</span>
        </nav>

        <SectionHeader
          subtitle="Catalogue Search"
          title={query ? `Results for “${query}”` : 'Search Dhamankar Fine Jewellery'}
          description={
            query
              ? `Found ${products.length} exclusive creation${products.length === 1 ? '' : 's'} matching your search.`
              : 'Enter keywords such as necklace, solitaire, bangles, or swan motif.'
          }
          alignment="left"
        />

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings?.whatsappNumber}
              />
            ))}
          </div>
        ) : query ? (
          <div className="py-20 text-center border border-dashed border-silver-300 bg-silver-50 mt-8">
            <h3 className="font-serif text-2xl text-navy-950">No Creations Found</h3>
            <p className="text-xs text-silver-600 max-w-sm mx-auto mt-2 mb-6">
              We could not find any fine pieces matching &ldquo;{query}&rdquo;.
            </p>
            <Link
              href="/jewellery"
              className="bg-[#041638] text-white text-xs uppercase tracking-widest px-6 py-3"
            >
              Browse Full Catalogue
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
