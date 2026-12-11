'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Heart, MessageCircle, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

interface QuickViewModalProps {
  product: any | null;
  onClose: () => void;
  onOpenEnquiry: (product: any) => void;
  whatsappNumber?: string;
}

export default function QuickViewModal({
  product,
  onClose,
  onOpenEnquiry,
  whatsappNumber = '918888724444',
}: QuickViewModalProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [{ url: '/images/brand/swan-collection.jpg' }];
  const isSaved = isInWishlist(product.id);

  const handleWhatsAppEnquiry = () => {
    const appUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const productUrl = `${appUrl}/jewellery/${product.slug}`;
    const msg = `Hello Dhamankar Silver & Sons,\nI would like to inquire about "${product.name}" (${product.purity || '925 Sterling Silver'}).\nProduct link: ${productUrl}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#041638]/85 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-white text-charcoal shadow-2xl border border-silver-300 z-10 overflow-hidden my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 text-navy-950 hover:bg-[#041638] hover:text-white flex items-center justify-center transition-colors shadow"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Gallery */}
          <div className="bg-silver-100 p-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full aspect-square max-h-[380px] overflow-hidden">
              <Image
                src={images[selectedImage]?.url || '/images/brand/swan-collection.jpg'}
                alt={product.name}
                fill
                className="object-cover transition-all duration-500"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 mt-4">
                {images.map((img: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-14 h-14 border-2 transition-all overflow-hidden ${
                      selectedImage === idx ? 'border-navy-900' : 'border-silver-300 opacity-70'
                    }`}
                  >
                    <Image src={img.url} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-silver-600 font-light">
                  {product.category?.name || '925 Sterling Silver'}
                </span>
                {product.purity && (
                  <span className="bg-silver-100 text-[#041638] text-[10px] px-2 py-0.5 border border-silver-300">
                    {product.purity}
                  </span>
                )}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-navy-950 mb-3 leading-tight">
                {product.name}
              </h2>

              {product.price ? (
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl font-light text-navy-900 font-sans">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm text-silver-500 line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-sm text-navy-800 font-medium mb-4">
                  Price upon private inquiry
                </p>
              )}

              <p className="text-xs sm:text-sm text-silver-600 leading-relaxed font-light mb-6">
                {product.shortDescription || product.description}
              </p>

              {/* Specifications */}
              <div className="border-t border-b border-silver-200 py-3 mb-6 space-y-1.5 text-xs text-charcoal">
                {product.metal && (
                  <div className="flex justify-between">
                    <span className="text-silver-600">Metal Specification:</span>
                    <span className="font-medium">{product.metal}</span>
                  </div>
                )}
                {product.weight && (
                  <div className="flex justify-between">
                    <span className="text-silver-600">Approx. Silver Weight:</span>
                    <span className="font-medium">{product.weight} grams</span>
                  </div>
                )}
                {product.sizeOptions && (
                  <div className="flex justify-between">
                    <span className="text-silver-600">Sizing / Options:</span>
                    <span className="font-medium">{product.sizeOptions}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-silver-600">Authentication:</span>
                  <span className="font-medium text-emerald-800 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Certified 925 Hallmark
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <div className="flex gap-3">
                <button
                  onClick={handleWhatsAppEnquiry}
                  className="flex-1 bg-[#041638] hover:bg-[#082567] text-white py-3 px-4 text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2 transition-colors shadow"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Inquiry</span>
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenEnquiry(product);
                  }}
                  className="border border-navy-900 hover:bg-navy-900 hover:text-white text-navy-900 py-3 px-4 text-xs uppercase tracking-widest font-medium transition-colors"
                >
                  Send Form
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => {
                    toggleWishlist({
                      id: product.id,
                      name: product.name,
                      slug: product.slug,
                      price: product.price,
                      purity: product.purity || '925 Sterling Silver',
                      image: images[0]?.url || '/images/brand/swan-collection.jpg',
                      categoryName: product.category?.name,
                    });
                    showToast(isSaved ? 'Removed from Wishlist' : 'Saved to Wishlist');
                  }}
                  className="flex items-center gap-2 text-xs text-navy-900 hover:text-navy-600"
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-red-500' : ''}`} />
                  <span>{isSaved ? 'In Your Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <Link
                  href={`/jewellery/${product.slug}`}
                  onClick={onClose}
                  className="text-xs text-silver-600 hover:text-navy-900 underline underline-offset-4"
                >
                  View Full Product Page →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
