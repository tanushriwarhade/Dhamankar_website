'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SectionHeader from '@/components/SectionHeader';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { Heart, Trash2, MessageCircle, ArrowRight, ShoppingBag } from 'lucide-react';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { showToast } = useToast();
  const whatsappNumber = '918888724444';

  const handleWhatsAppEnquiry = (item: any) => {
    const appUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const productUrl = `${appUrl}/jewellery/${item.slug}`;
    const msg = `Hello Dhamankar Silver & Sons,\nI would like to inquire about "${item.name}" from my Wishlist.\nProduct link: ${productUrl}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="bg-white min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-silver-600 mb-6 font-light">
          <Link href="/" className="hover:text-navy-950">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy-950 font-normal">Saved Wishlist</span>
        </nav>

        <SectionHeader
          subtitle="Personal Selection"
          title="Your Curated Wishlist"
          description="Your saved heirlooms are preserved here for consultation with our salon team."
          alignment="left"
        />

        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
            {items.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col bg-white border border-silver-300 hover:border-navy-900 transition-all shadow-sm"
              >
                <div className="relative aspect-[4/5] bg-silver-100 overflow-hidden">
                  <Image
                    src={item.image || '/images/brand/swan-collection.jpg'}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={() => {
                      removeFromWishlist(item.id);
                      showToast(`Removed "${item.name}" from Wishlist`);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-charcoal hover:bg-red-600 hover:text-white flex items-center justify-center transition-colors shadow"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {item.categoryName && (
                      <span className="text-[10px] uppercase tracking-widest text-silver-600 block mb-1">
                        {item.categoryName}
                      </span>
                    )}
                    <h3 className="font-serif text-lg text-navy-950 font-normal line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-silver-500 mt-1">{item.purity || '925 Sterling Silver'}</p>
                    {item.price && (
                      <p className="text-base font-light text-navy-950 mt-2 font-sans">
                        ₹{item.price.toLocaleString('en-IN')}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-silver-200 flex items-center gap-2">
                    <button
                      onClick={() => handleWhatsAppEnquiry(item)}
                      className="flex-1 bg-[#041638] hover:bg-[#082567] text-white text-[11px] uppercase tracking-wider py-2.5 px-3 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Inquire</span>
                    </button>
                    <Link
                      href={`/jewellery/${item.slug}`}
                      className="border border-silver-300 hover:border-navy-950 text-navy-950 text-[11px] uppercase tracking-wider py-2.5 px-3 transition-colors text-center"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center border border-dashed border-silver-300 bg-silver-50 mt-8">
            <Heart className="w-10 h-10 text-silver-400 mx-auto mb-3" />
            <h3 className="font-serif text-2xl text-navy-950">Your Wishlist is Empty</h3>
            <p className="text-xs text-silver-600 max-w-sm mx-auto mt-1 mb-6">
              Discover our signature 925 sterling silver creations and save your favorites to compare or share with our concierge.
            </p>
            <Link
              href="/jewellery"
              className="inline-block bg-[#041638] text-white text-xs uppercase tracking-widest px-8 py-3.5 shadow"
            >
              Explore Fine Jewellery
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
