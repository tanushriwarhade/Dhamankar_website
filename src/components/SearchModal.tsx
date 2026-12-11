'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';

interface SearchResult {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  purity: string | null;
  images: { url: string }[];
  category: { name: string };
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data.products || []);
        }
      } catch (e) {
        console.error('Search failed', e);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#041638]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#041638] text-white border border-silver-400/30 rounded-none shadow-2xl p-6 sm:p-8 z-10">
        <div className="flex items-center justify-between pb-4 border-b border-silver-400/20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-silver-300" />
            <span className="text-xs tracking-[0.2em] uppercase text-silver-300 font-light">
              Catalogue Search
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-silver-400 hover:text-white transition-colors"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input box */}
        <div className="relative mt-6">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search necklaces, solitaire rings, bangles..."
            className="w-full bg-[#082567]/50 border-b-2 border-silver-400/40 focus:border-white text-white placeholder-silver-400 text-lg sm:text-xl py-3 px-10 focus:outline-none transition-colors"
          />
          <Search className="absolute left-1 top-4 w-5 h-5 text-silver-400" />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-2 top-4 text-silver-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results / Suggestions */}
        <div className="mt-6 max-h-96 overflow-y-auto divide-y divide-silver-400/10">
          {loading ? (
            <div className="py-8 text-center text-silver-400 text-sm">
              Searching Dhamankar fine jewellery...
            </div>
          ) : results.length > 0 ? (
            results.map((product) => (
              <Link
                key={product.id}
                href={`/jewellery/${product.slug}`}
                onClick={onClose}
                className="flex items-center gap-4 py-3 hover:bg-[#082567]/30 px-2 transition-colors group"
              >
                <div className="relative w-14 h-14 bg-silver-100 rounded-sm overflow-hidden shrink-0">
                  <Image
                    src={product.images[0]?.url || '/images/brand/swan-collection.jpg'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-serif font-normal text-white truncate group-hover:text-silver-200">
                    {product.name}
                  </h4>
                  <p className="text-xs text-silver-400">
                    {product.category?.name} • {product.purity || '925 Silver'}
                  </p>
                </div>
                {product.price && (
                  <span className="text-sm font-sans text-silver-300 font-light">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                )}
                <ArrowRight className="w-4 h-4 text-silver-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))
          ) : query.trim() ? (
            <div className="py-8 text-center text-silver-400 text-sm">
              No creations found matching &quot;{query}&quot;. Try exploring our collections.
            </div>
          ) : (
            <div className="py-4 text-xs text-silver-400 space-y-2">
              <p className="uppercase tracking-widest text-[10px] text-silver-300">Suggested Collections:</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {['The Royal Swan Collection', 'Midnight Sapphire', 'Solitaire Rings', 'Pavé Bangles'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="border border-silver-400/30 px-3 py-1 text-silver-300 hover:text-white hover:border-white transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
