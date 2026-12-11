import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import {
  ShieldCheck,
  Sparkles,
  Award,
  Truck,
  RotateCcw,
  MessageCircle,
  Heart,
  Share2,
  Check,
} from 'lucide-react';

interface ProductDetailPageProps {
  params: { slug: string };
}

export const revalidate = 60;

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { images: true },
  });

  if (!product) {
    return { title: 'Product Not Found | Dhamankar Silver & Sons' };
  }

  return {
    title: `${product.name} | Dhamankar Silver & Sons`,
    description: product.shortDescription || product.description,
    openGraph: {
      title: `${product.name} | Dhamankar Silver & Sons`,
      description: product.shortDescription || product.description,
      images: [{ url: product.images[0]?.url || '/images/brand/swan-collection.jpg' }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: {
      images: { orderBy: { sortOrder: 'asc' } },
      category: true,
      collection: true,
    },
  });

  if (!product) notFound();

  // Increment view counter
  await prisma.product.update({
    where: { id: product.id },
    data: { viewsCount: { increment: 1 } },
  });

  const [relatedProducts, settings] = await Promise.all([
    prisma.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        isAvailable: true,
      },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
      },
      take: 4,
    }),
    prisma.siteSettings.findUnique({ where: { id: 'settings-default' } }),
  ]);

  const whatsappNumber = settings?.whatsappNumber || '918888724444';
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://dhamankarsilver.com';
  const productUrl = `${appUrl}/jewellery/${product.slug}`;
  const whatsappMsg = `Hello Dhamankar Silver & Sons,\nI would like to inquire about "${product.name}" (SKU: ${product.sku || 'N/A'}, Purity: ${product.purity || '925 Silver'}).\nProduct URL: ${productUrl}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className="bg-white min-h-screen py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-silver-600 mb-8 font-light flex items-center gap-2">
          <Link href="/" className="hover:text-navy-950 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/jewellery" className="hover:text-navy-950 transition-colors">Fine Jewellery</Link>
          <span>/</span>
          {product.category && (
            <>
              <Link href={`/jewellery?category=${product.category.slug}`} className="hover:text-navy-950 transition-colors">
                {product.category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-navy-950 font-normal truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Showcase: Gallery + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Gallery Section */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] w-full bg-silver-100 overflow-hidden border border-silver-300 shadow-md">
              <Image
                src={product.images[0]?.url || '/images/brand/swan-collection.jpg'}
                alt={product.images[0]?.altText || product.name}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.purity && (
                  <span className="bg-[#041638] text-white text-[11px] px-3 py-1 tracking-widest uppercase font-light">
                    {product.purity}
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="bg-white/95 text-navy-950 border border-silver-300 text-[10px] px-2.5 py-0.5 tracking-widest uppercase font-medium">
                    New Haute
                  </span>
                )}
              </div>
            </div>

            {/* Additional Views Grid */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, i) => (
                  <div
                    key={img.id || i}
                    className="relative aspect-square bg-silver-100 border border-silver-300 overflow-hidden"
                  >
                    <Image
                      src={img.url}
                      alt={img.altText || `${product.name} angle ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Editorial Product Details & Purchase Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Collection / Category Badge */}
              <div className="flex items-center gap-2 mb-2">
                {product.collection && (
                  <Link
                    href={`/collections/${product.collection.slug}`}
                    className="text-xs uppercase tracking-[0.22em] text-navy-800 font-medium hover:underline"
                  >
                    {product.collection.name}
                  </Link>
                )}
                {product.sku && (
                  <span className="text-[11px] text-silver-500 font-mono tracking-wider">
                    • SKU: {product.sku}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 font-normal leading-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="mt-4 pb-6 border-b border-silver-200">
                {product.price ? (
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl text-navy-950 font-light font-sans tracking-tight">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-sm text-silver-500 line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="text-[11px] text-silver-600 font-light">
                      (Inclusive of luxury hallmarked box & taxes)
                    </span>
                  </div>
                ) : (
                  <span className="text-base tracking-wider uppercase text-navy-900 font-medium">
                    Price on private request
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mt-6 text-sm text-silver-600 leading-relaxed font-light space-y-4">
                <p>{product.description}</p>
              </div>

              {/* Key Specifications Grid */}
              <div className="mt-8 p-5 bg-silver-50 border border-silver-200 space-y-2 text-xs text-charcoal">
                <h4 className="font-serif text-sm text-navy-950 uppercase tracking-widest mb-3 border-b border-silver-200 pb-1.5">
                  Precious Metal Specifications
                </h4>
                {product.purity && (
                  <div className="flex justify-between py-1">
                    <span className="text-silver-600 font-light">Noble Purity:</span>
                    <span className="font-medium text-navy-950">{product.purity}</span>
                  </div>
                )}
                {product.metal && (
                  <div className="flex justify-between py-1">
                    <span className="text-silver-600 font-light">Plating / Finish:</span>
                    <span className="font-medium text-navy-950">{product.metal}</span>
                  </div>
                )}
                {product.weight && (
                  <div className="flex justify-between py-1">
                    <span className="text-silver-600 font-light">Approx. Silver Weight:</span>
                    <span className="font-medium text-navy-950">{product.weight} grams</span>
                  </div>
                )}
                {product.sizeOptions && (
                  <div className="flex justify-between py-1">
                    <span className="text-silver-600 font-light">Standard Sizing:</span>
                    <span className="font-medium text-navy-950">{product.sizeOptions}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-silver-600 font-light">Hallmarking:</span>
                  <span className="font-medium text-emerald-800 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Bureau of Indian Standards / National Hallmark
                  </span>
                </div>
              </div>

              {/* Primary Call to Actions: WhatsApp & Private Enquiry */}
              <div className="mt-8 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#041638] hover:bg-[#082567] text-white py-4 px-6 text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-silver-glow"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Enquire on WhatsApp Boutique</span>
                </a>

                <div className="text-center pt-2">
                  <p className="text-[11px] text-silver-500 font-light">
                    Direct access to senior jewellery consultant • Custom sizing & bespoke appointments available
                  </p>
                </div>
              </div>

              {/* Assurance Pillars */}
              <div className="mt-10 pt-8 border-t border-silver-200 grid grid-cols-2 gap-4 text-xs text-charcoal">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
                  <span className="leading-snug">Certified Authenticity & Noble Silver Hallmark</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
                  <span className="leading-snug">Insured Tamper-Proof Pan-India Delivery</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
                  <span className="leading-snug">Dual Anti-Tarnish Platinum Rhodium Shield</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-navy-900 shrink-0 mt-0.5" />
                  <span className="leading-snug">Complimentary Royal Velvet Box</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Creations */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-16 border-t border-silver-300">
            <SectionHeader
              subtitle="Complementary Creations"
              title="You May Also Desire"
              description="Explore coordinated pieces crafted in identical purity and silversmithing excellence."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  whatsappNumber={settings?.whatsappNumber}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
