import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import { ShieldCheck, Sparkles, Award, Clock, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';

export const revalidate = 60; // Refresh dynamic data every 60 seconds

async function getHomeData() {
  const [settings, collections, featuredProducts, newArrivals] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: 'settings-default' } }),
    prisma.collection.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      take: 4,
    }),
    prisma.product.findMany({
      where: { isAvailable: true, isFeatured: true },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
      },
      take: 6,
    }),
    prisma.product.findMany({
      where: { isAvailable: true, isNewArrival: true },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        category: true,
      },
      take: 4,
    }),
  ]);

  return { settings, collections, featuredProducts, newArrivals };
}

export default async function HomePage() {
  const { settings, collections, featuredProducts, newArrivals } = await getHomeData();

  const heroHeading = settings?.heroHeading || 'Elegance That Lasts Beyond Time.';
  const heroSubheading =
    settings?.heroSubheading ||
    'Discover timeless silver craftsmanship, designed to celebrate life’s most beautiful moments.';
  const aboutHeading = settings?.aboutHeading || 'An Expression of Timeless Elegance.';
  const aboutContent =
    settings?.aboutContent ||
    'At Dhamankar Silver & Sons, each jewel is an heirloom forged with reverence for traditional silversmithing. Balancing sculptural precision with pure 925 sterling silver, we invite you to experience an international standard of luxury that honours personal milestones.';
  const swanHeading = settings?.swanStoryHeading || 'Grace in Every Detail.';
  const swanContent =
    settings?.swanStoryContent ||
    'The royal swan in our insignia symbolizes poise, majesty, and uncompromised purity. Inspired by the swan’s fluid grace, our master craftsmen shape noble metals with delicate precision, bringing to life silken curves and breathtaking metallic reflections.';

  return (
    <div className="bg-white">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] bg-[#041638] text-white overflow-hidden flex items-center">
        {/* Background Visual Layer */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/model-editorial.jpg"
            alt="Dhamankar Silver & Sons Haute Jewellery"
            fill
            priority
            className="object-cover object-[70%_25%] sm:object-center opacity-40 lg:opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041638] via-[#041638]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041638] via-transparent to-[#041638]/40" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl">
            {/* Subtle Brand Tag */}
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 border border-silver-400/30 bg-[#082567]/40 backdrop-blur-md mb-6">
              <Sparkles className="w-3.5 h-3.5 text-silver-300" />
              <span className="text-xs uppercase tracking-[0.25em] text-silver-200 font-light">
                Haute 925 Sterling Silversmiths
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.12] tracking-tight">
              {heroHeading}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-silver-300 font-light leading-relaxed max-w-xl font-sans">
              {heroSubheading}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/collections"
                className="bg-silver-200 hover:bg-white text-[#041638] font-medium tracking-[0.16em] uppercase text-xs px-8 py-4 text-center transition-all duration-300 shadow-lg hover:shadow-silver-glow"
              >
                Explore Collections
              </Link>
              <Link
                href="/story"
                className="border border-silver-400/50 hover:border-white text-white hover:bg-white/10 tracking-[0.16em] uppercase text-xs px-8 py-4 text-center transition-all duration-300 backdrop-blur-sm"
              >
                Discover Our Story
              </Link>
            </div>

            {/* Micro hallmark badges */}
            <div className="mt-12 pt-8 border-t border-silver-400/20 flex flex-wrap items-center gap-6 text-xs text-silver-300 font-light">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-silver-300" />
                <span>Certified 925 Hallmark</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-silver-300" />
                <span>Dual Platinum Rhodium Plated</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-silver-300" />
                <span>Bespoke Handcrafted Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Editorial Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden shadow-2xl border border-silver-200">
                <Image
                  src="/images/hero/hero-arch.jpg"
                  alt="Dhamankar Architectural Romance"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative Silver Offset Box */}
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-48 h-48 border border-silver-300 -z-10" />
            </div>

            {/* Right Editorial Text */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-silver-400" />
                <span className="text-xs uppercase tracking-[0.24em] text-navy-900 font-light">
                  The Heritage of Dhamankar
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 font-normal leading-tight tracking-tight">
                {aboutHeading}
              </h2>

              <p className="mt-6 text-base sm:text-lg text-silver-600 font-light leading-relaxed">
                {aboutContent}
              </p>

              <div className="grid grid-cols-2 gap-8 mt-10 pt-8 border-t border-silver-200">
                <div>
                  <h4 className="font-serif text-2xl text-navy-900">925 Purity</h4>
                  <p className="text-xs text-silver-600 mt-1 font-light leading-normal">
                    Precision certified sterling silver tested against stringent national hallmark benchmarks.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl text-navy-900">Royal Swan</h4>
                  <p className="text-xs text-silver-600 mt-1 font-light leading-normal">
                    The emblem of pure elegance, eternal balance, and sculptural grace.
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <Link
                  href="/story"
                  className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-medium text-navy-950 hover:text-navy-700 transition-colors border-b border-navy-950 pb-1"
                >
                  <span>Explore The Maison’s Philosophy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="py-20 lg:py-28 bg-[#F3F4F6] border-y border-silver-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Curated Maisons"
            title="The Signature Collections"
            description="Explore our celebrated creations, each designed with distinct aesthetic balance and timeless precious metal finishing."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group relative flex flex-col bg-white overflow-hidden border border-silver-300 hover:border-navy-900 transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-silver-200">
                  <Image
                    src={col.image || '/images/brand/swan-collection.jpg'}
                    alt={col.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041638]/85 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-silver-300 font-light block mb-1">
                      Collection
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-silver-200 transition-colors leading-snug">
                      {col.name}
                    </h3>
                    <p className="text-xs text-silver-300 line-clamp-2 mt-2 font-light opacity-90">
                      {col.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-3 text-xs tracking-wider uppercase text-silver-200 font-medium">
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/collections"
              className="inline-block bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-[0.18em] px-8 py-3.5 transition-colors font-medium"
            >
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS (THE ATELIER PIECES) */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Iconic Haute Creations"
            title="Masterpieces in Pure Silver"
            description="Meticulously micro-set with high-brilliance stones and finished in dual platinum rhodium for lifetime lustrous reflection."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                whatsappNumber={settings?.whatsappNumber}
              />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/jewellery"
              className="inline-flex items-center gap-3 border border-navy-950 text-navy-950 hover:bg-navy-950 hover:text-white px-8 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition-all"
            >
              <span>Explore Complete Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CRAFTSMANSHIP & ATELIER SPLIT-SCREEN */}
      <section className="py-20 lg:py-28 bg-[#041638] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-silver-400/40" />
                <span className="text-xs uppercase tracking-[0.24em] text-silver-300 font-light">
                  Haute Savoir-Faire
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-tight tracking-tight">
                Crafted With Precision. Designed With Grace.
              </h2>

              <p className="mt-6 text-sm sm:text-base text-silver-300 font-light leading-relaxed">
                Every Dhamankar jewel embodies a disciplined standard of silver craftsmanship. From precision-sculpted wax casting to microscopically aligned stone setting, our master silversmiths demand perfection at each stage.
              </p>

              {/* Craftsmanship Pillars */}
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 p-4 bg-[#082567]/30 border border-silver-400/20">
                  <Sparkles className="w-5 h-5 text-silver-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg text-white">Dual Platinum Rhodium Shield</h4>
                    <p className="text-xs text-silver-300 font-light mt-1">
                      Double-electroplated with precious rhodium to preserve mirror brilliance and prevent tarnishing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#082567]/30 border border-silver-400/20">
                  <ShieldCheck className="w-5 h-5 text-silver-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg text-white">925 Hallmark Certification</h4>
                    <p className="text-xs text-silver-300 font-light mt-1">
                      Every piece is stamped with the official 925 sterling hallmark confirming noble purity.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#082567]/30 border border-silver-400/20">
                  <Award className="w-5 h-5 text-silver-300 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg text-white">Microscope Pavé Stone Setting</h4>
                    <p className="text-xs text-silver-300 font-light mt-1">
                      Gemstones are individually seated under high-magnification binocular lenses for lifetime retention.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/craftsmanship"
                  className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-medium text-silver-200 hover:text-white border-b border-silver-300 pb-1"
                >
                  <span>Explore Silversmithing Techniques</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border border-silver-400/30">
                <Image
                  src="/images/hero/royal-navy-editorial.jpg"
                  alt="Dhamankar Haute Silversmithing"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BRAND STORY / THE ROYAL SWAN IDENTITY */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Visual of Swan Suite */}
            <div className="lg:col-span-6 relative order-2 lg:order-1">
              <div className="relative aspect-square w-full max-w-lg mx-auto overflow-hidden shadow-xl border border-silver-200">
                <Image
                  src="/images/brand/swan-collection.jpg"
                  alt="The Royal Swan Insignia Suite"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Editorial Text */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-silver-400" />
                <span className="text-xs uppercase tracking-[0.24em] text-navy-900 font-light">
                  The Official Insignia
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 font-normal leading-tight tracking-tight">
                {swanHeading}
              </h2>

              <p className="mt-6 text-base text-silver-600 font-light leading-relaxed">
                {swanContent}
              </p>

              <div className="mt-6 p-5 bg-silver-100 border-l-2 border-navy-900 text-xs text-charcoal font-light leading-relaxed">
                &ldquo;A swan glides with calm majesty while beneath the surface lies steady, purposeful motion. In identical fashion, every Dhamankar creation balances outer tranquility with inner structural resilience.&rdquo;
              </div>

              <div className="mt-8">
                <Link
                  href="/collections/royal-swan-collection"
                  className="inline-flex items-center gap-2 bg-[#041638] text-white hover:bg-[#082567] text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors font-medium shadow"
                >
                  <span>Explore The Swan Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRUST & CONCIERGE PROMISES */}
      <section className="py-16 bg-[#F3F4F6] border-y border-silver-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white border border-silver-200 shadow-sm">
              <ShieldCheck className="w-8 h-8 text-navy-900 mx-auto mb-3" />
              <h4 className="font-serif text-lg text-navy-950">925 Hallmark Guarantee</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Every piece is hallmarked with official purity stamps guaranteeing genuine 92.5% noble silver.
              </p>
            </div>

            <div className="text-center p-6 bg-white border border-silver-200 shadow-sm">
              <Sparkles className="w-8 h-8 text-navy-900 mx-auto mb-3" />
              <h4 className="font-serif text-lg text-navy-950">Dual Rhodium Plating</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Sealed with mirror platinum-rhodium coats to ensure anti-tarnish protection and eternal luster.
              </p>
            </div>

            <div className="text-center p-6 bg-white border border-silver-200 shadow-sm">
              <Clock className="w-8 h-8 text-navy-900 mx-auto mb-3" />
              <h4 className="font-serif text-lg text-navy-950">Insured Delivery</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Secure, tamper-evident royal packaging with fully insured concierge courier tracking across India.
              </p>
            </div>

            <div className="text-center p-6 bg-white border border-silver-200 shadow-sm">
              <Award className="w-8 h-8 text-navy-900 mx-auto mb-3" />
              <h4 className="font-serif text-lg text-navy-950">Private Concierge</h4>
              <p className="text-xs text-silver-600 font-light mt-2 leading-relaxed">
                Dedicated client advisors available for bespoke sizing, video viewings, and boutique appointments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EDITORIAL INSTAGRAM GALLERY */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="@DhamankarSilver"
            title="Moments of Refinement"
            description="Follow our international digital salon for daily glimpses into heirloom craftsmanship, editorial styling, and private client commissions."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { src: '/images/products/teardrop-solitaire-ring.jpg', label: 'Imperial Solitaire' },
              { src: '/images/products/triple-pave-bangle.jpg', label: 'Trinity Bangles' },
              { src: '/images/products/cluster-earrings.jpg', label: 'Winston Cluster' },
              { src: '/images/products/swan-wing-suite.jpg', label: 'Swan Plume' },
              { src: '/images/products/chandelier-earrings.jpg', label: 'Royal Filigree' },
              { src: '/images/products/halo-suite.jpg', label: 'Classic Halo' },
            ].map((img, i) => (
              <a
                key={i}
                href={settings?.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-silver-100 border border-silver-200 block"
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#041638]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                  <span className="text-[11px] text-white uppercase tracking-wider font-medium">
                    {img.label}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION */}
      <section className="py-20 bg-[#041638] text-white border-t border-silver-400/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Sparkles className="w-6 h-6 text-silver-300 mx-auto mb-3" />
          <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal">
            Stay Close to Elegance.
          </h3>
          <p className="mt-3 text-sm text-silver-300 font-light max-w-lg mx-auto">
            Subscribe to receive private invitations to new haute collections, limited salon launches, and curated silversmithing stories.
          </p>

          <form
            action="/api/newsletter"
            method="POST"
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email address"
              className="flex-1 bg-[#082567]/60 border border-silver-400/40 text-white placeholder-silver-400 text-xs px-4 py-3.5 focus:outline-none focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="bg-silver-200 hover:bg-white text-[#041638] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 transition-colors shadow"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-3 text-[11px] text-silver-400 font-light">
            We honor your privacy. Unsubscribe at any moment.
          </p>
        </div>
      </section>
    </div>
  );
}
