'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Eye, MessageCircle, Sparkles } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

export interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number | null;
    originalPrice?: number | null;
    purity?: string | null;
    metal?: string | null;
    weight?: number | null;
    isAvailable?: boolean;
    isNewArrival?: boolean;
    category?: { name: string };
    images: { url: string; altText?: string | null }[];
  };
  onQuickView?: (product: any) => void;
  whatsappNumber?: string;
}

export default function ProductCard({
  product,
  onQuickView,
  whatsappNumber = '918888724444',
}: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const primaryImage = product.images[0]?.url || '/images/brand/swan-collection.jpg';
  const secondaryImage = product.images[1]?.url || primaryImage;
  const isSaved = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      purity: product.purity || '925 Sterling Silver',
      image: primaryImage,
      categoryName: product.category?.name,
    });
    showToast(
      isSaved
        ? `Removed "${product.name}" from Wishlist`
        : `Added "${product.name}" to your Wishlist`
    );
  };

  const handleWhatsAppEnquiry = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const appUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const productUrl = `${appUrl}/jewellery/${product.slug}`;
    const message = `Hello Dhamankar Silver & Sons,\nI am interested in inquiring about "${product.name}" (${product.purity || '925 Sterling Silver'}).\nProduct link: ${productUrl}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="group relative flex flex-col bg-white border border-silver-200/80 hover:border-silver-400 transition-all duration-300 shadow-sm hover:shadow-luxury-card">
      {/* Image Container with Editorial Zoom & Hover Actions */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-silver-100">
        <Link href={`/jewellery/${product.slug}`} className="block w-full h-full">
          <Image
            src={primaryImage}
            alt={product.images[0]?.altText || product.name}
            fill
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10 pointer-events-none">
          {product.isNewArrival && (
            <span className="bg-[#041638] text-white text-[10px] tracking-widest uppercase px-2.5 py-0.5 font-light shadow-sm">
              New Haute
            </span>
          )}
          {product.purity && (
            <span className="bg-white/90 backdrop-blur-sm text-[#041638] border border-silver-300 text-[10px] tracking-wider px-2 py-0.5 font-medium">
              {product.purity}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            isSaved
              ? 'bg-[#041638] text-white shadow-md'
              : 'bg-white/85 text-[#041638] hover:bg-white hover:text-red-500 shadow-sm'
          }`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-silver-300' : ''}`} />
        </button>

        {/* Hover Quick Action Drawer */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#041638]/90 via-[#041638]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between gap-2 z-10">
          {onQuickView && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onQuickView(product);
              }}
              className="flex-1 bg-white/90 hover:bg-white text-[#041638] text-xs py-2 px-3 tracking-wider uppercase font-medium flex items-center justify-center gap-1.5 transition-colors shadow"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          )}

          <button
            onClick={handleWhatsAppEnquiry}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-2 px-3 tracking-wider uppercase font-medium flex items-center justify-center gap-1.5 transition-colors shadow"
            title="Enquire on WhatsApp"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Enquire</span>
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-1 justify-between text-left">
        <div>
          {product.category && (
            <span className="text-[11px] tracking-[0.16em] uppercase text-silver-600 font-light block mb-1">
              {product.category.name}
            </span>
          )}
          <Link href={`/jewellery/${product.slug}`} className="block">
            <h3 className="font-serif text-lg text-charcoal group-hover:text-navy-900 transition-colors line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>
          {product.weight && (
            <p className="text-[11px] text-silver-600 mt-1 font-sans">
              Weight: {product.weight}g approx.
            </p>
          )}
        </div>

        {/* Pricing & Link */}
        <div className="mt-4 pt-3 border-t border-silver-200 flex items-center justify-between">
          <div>
            {product.price ? (
              <div className="flex items-baseline gap-2">
                <span className="text-base font-normal text-navy-950 font-sans tracking-tight">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xs text-silver-500 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-xs tracking-wider text-navy-800 uppercase font-medium">
                Price on Request
              </span>
            )}
          </div>
          <Link
            href={`/jewellery/${product.slug}`}
            className="text-xs tracking-widest uppercase font-medium text-navy-900 hover:text-navy-600 transition-colors"
          >
            Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
