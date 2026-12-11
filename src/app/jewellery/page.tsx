import React from 'react';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import Link from 'next/link';
import { Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface JewelleryPageProps {
  searchParams: {
    category?: string;
    collection?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
  };
}

export const revalidate = 60;

export default async function JewelleryPage({ searchParams }: JewelleryPageProps) {
  const { category, collection, sort, minPrice, maxPrice } = searchParams;

  // Build filter conditions
  const where: any = { isAvailable: true };

  if (category) {
    where.category = { slug: category };
  }

  if (collection) {
    where.collection = { slug: collection };
  }

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = parseFloat(minPrice);
    if (maxPrice) where.price.lte = parseFloat(maxPrice);
  }

  // Order by
  let orderBy: any = { createdAt: 'desc' };
  if (sort === 'price_asc') orderBy = { price: 'asc' };
  if (sort === 'price_desc') orderBy = { price: 'desc' };
  if (sort === 'popular') orderBy = { viewsCount: 'desc' };

  const [products, categories, collections, settings] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
        collection: true,
      },
    }),
    prisma.category.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } }),
    prisma.collection.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } }),
    prisma.siteSettings.findUnique({ where: { id: 'settings-default' } }),
  ]);

  return (
    <div className="bg-white min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="text-xs text-silver-600 mb-6 font-light">
          <Link href="/" className="hover:text-navy-950 transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-950 font-normal">Fine Jewellery Catalogue</span>
        </nav>

        <SectionHeader
          subtitle="925 Sterling Silver"
          title="The Jewellery Catalogue"
          description="Every design reflects noble silversmithing traditions, handcrafted in pure 925 sterling silver with dual-layer platinum rhodium protection."
          alignment="left"
        />

        {/* Filters & Sorting Bar */}
        <div className="bg-silver-100 p-4 border border-silver-300 mb-10 flex flex-wrap items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/jewellery"
              className={`text-xs px-3.5 py-1.5 uppercase tracking-wider transition-colors font-medium ${
                !category
                  ? 'bg-[#041638] text-white'
                  : 'bg-white text-charcoal hover:bg-silver-200 border border-silver-300'
              }`}
            >
              All Pieces ({products.length})
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/jewellery?category=${cat.slug}${collection ? `&collection=${collection}` : ''}`}
                className={`text-xs px-3.5 py-1.5 uppercase tracking-wider transition-colors font-medium ${
                  category === cat.slug
                    ? 'bg-[#041638] text-white'
                    : 'bg-white text-charcoal hover:bg-silver-200 border border-silver-300'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-silver-600 uppercase tracking-wider font-light flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sort:
            </span>
            <div className="flex gap-1">
              {[
                { label: 'Featured', value: '' },
                { label: 'Price: Low → High', value: 'price_asc' },
                { label: 'Price: High → Low', value: 'price_desc' },
                { label: 'Most Desired', value: 'popular' },
              ].map((s) => (
                <Link
                  key={s.value}
                  href={`/jewellery?${category ? `category=${category}&` : ''}${collection ? `collection=${collection}&` : ''}sort=${s.value}`}
                  className={`text-[11px] px-2.5 py-1 tracking-wider uppercase transition-colors ${
                    (sort || '') === s.value
                      ? 'bg-navy-900 text-white font-medium'
                      : 'bg-white text-silver-600 hover:text-navy-950 border border-silver-300'
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings?.whatsappNumber}
              />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center border border-dashed border-silver-300 bg-silver-50">
            <h3 className="font-serif text-2xl text-navy-950 mb-2">No Jewellery Found</h3>
            <p className="text-xs text-silver-600 max-w-sm mx-auto mb-6">
              We could not find any active pieces matching this selection.
            </p>
            <Link
              href="/jewellery"
              className="bg-[#041638] text-white text-xs uppercase tracking-widest px-6 py-3"
            >
              Reset Filters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
