'use client';

import React, { useState } from 'react';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import SearchModal from './SearchModal';
import QuickViewModal from './QuickViewModal';
import EnquiryModal from './EnquiryModal';
import { WishlistProvider } from '@/context/WishlistContext';
import { ToastProvider } from '@/context/ToastContext';

interface ClientLayoutWrapperProps {
  children: React.ReactNode;
  settings?: any;
}

export default function ClientLayoutWrapper({
  children,
  settings,
}: ClientLayoutWrapperProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<any | null>(null);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);

  const handleOpenQuickView = (product: any) => {
    setQuickViewProduct(product);
  };

  const handleOpenEnquiry = (product?: any) => {
    setEnquiryProduct(product || null);
    setEnquiryModalOpen(true);
  };

  return (
    <WishlistProvider>
      <ToastProvider>
        <div className="min-h-screen flex flex-col bg-white text-charcoal">
          {settings?.announcementEnabled !== false && (
            <AnnouncementBar
              text={settings?.announcementText}
              phone={settings?.phone}
              whatsappNumber={settings?.whatsappNumber}
            />
          )}

          <Navbar onOpenSearch={() => setSearchOpen(true)} />

          <main className="flex-1">{children}</main>

          <Footer settings={settings} />

          <FloatingWhatsApp whatsappNumber={settings?.whatsappNumber} />

          <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            onOpenEnquiry={handleOpenEnquiry}
            whatsappNumber={settings?.whatsappNumber}
          />

          <EnquiryModal
            product={enquiryProduct}
            isOpen={enquiryModalOpen}
            onClose={() => setEnquiryModalOpen(false)}
          />
        </div>
      </ToastProvider>
    </WishlistProvider>
  );
}
