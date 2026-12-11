'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Gem,
  Layers,
  Inbox,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // If on login page, render children without sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { name: 'Analytics & Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Product Management', href: '/admin/products', icon: Gem },
    { name: 'Enquiries & Concierge', href: '/admin/enquiries', icon: Inbox },
    { name: 'Content & Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-[#041638] text-white p-4 flex items-center justify-between border-b border-silver-400/20">
        <div className="relative h-10 w-44">
          <Image
            src="/images/brand/logo-light-transparent.png"
            alt="Dhamankar Silver & Sons"
            fill
            className="object-contain"
          />
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-silver-300 hover:text-white"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#041638] text-white flex flex-col justify-between border-r border-silver-400/20 transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-silver-400/15">
            <div className="relative h-12 w-48 mx-auto">
              <Image
                src="/images/brand/logo-light-transparent.png"
                alt="Dhamankar Silver & Sons"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-silver-400 block text-center mt-2 font-light">
              Boutique Admin Suite
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-xs tracking-wider uppercase transition-colors ${
                    isActive
                      ? 'bg-[#082567] text-white border-l-2 border-silver-300 font-medium'
                      : 'text-silver-300 hover:bg-[#082567]/50 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 text-silver-400 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-silver-400/15 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-4 py-2.5 text-xs text-silver-300 hover:text-white hover:bg-[#082567]/40 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-silver-300" />
              <span>Live Showroom</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-red-300 hover:text-red-200 hover:bg-red-950/40 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 max-w-7xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}
