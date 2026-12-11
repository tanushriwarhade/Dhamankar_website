'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Gem,
  Inbox,
  Clock,
  Eye,
  Users,
  TrendingUp,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/analytics')
      .then((res) => {
        if (res.status === 401) {
          window.location.href = '/admin/login';
          return null;
        }
        return res.json();
      })
      .then((d) => {
        if (d) setData(d);
        setLoading(false);
      })
      .catch((e) => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-silver-600 font-light">
        Loading Dhamankar boutique telemetry...
      </div>
    );
  }

  const metrics = data?.metrics || {};
  const mostViewed = data?.mostViewed || [];
  const recentEnquiries = data?.recentEnquiries || [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-silver-300">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-silver-600 block">
            Executive Telemetry
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-navy-950 font-normal">
            Boutique Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-widest px-5 py-3 transition-colors font-medium shadow"
          >
            Manage Catalogue
          </Link>
          <Link
            href="/admin/enquiries"
            className="bg-white border border-silver-300 hover:border-navy-950 text-navy-950 text-xs uppercase tracking-widest px-5 py-3 transition-colors font-medium"
          >
            Review Inquiries
          </Link>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 border border-silver-300 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-silver-600 font-medium block">
              Active Creations
            </span>
            <span className="font-serif text-3xl sm:text-4xl text-navy-950 block mt-1">
              {metrics.totalProducts || 0}
            </span>
            <span className="text-[11px] text-silver-500 font-light mt-1 block">
              Across {metrics.categoriesCount || 0} Categories
            </span>
          </div>
          <div className="w-12 h-12 bg-silver-100 rounded-full flex items-center justify-center text-navy-900">
            <Gem className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 border border-silver-300 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-silver-600 font-medium block">
              Total Inquiries
            </span>
            <span className="font-serif text-3xl sm:text-4xl text-navy-950 block mt-1">
              {metrics.totalEnquiries || 0}
            </span>
            <span className="text-[11px] text-emerald-700 font-medium mt-1 block">
              {metrics.newEnquiries || 0} New Pending Action
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-700">
            <Inbox className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 border border-silver-300 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-silver-600 font-medium block">
              Active Follow-ups
            </span>
            <span className="font-serif text-3xl sm:text-4xl text-navy-950 block mt-1">
              {metrics.pendingFollowups || 0}
            </span>
            <span className="text-[11px] text-amber-700 font-light mt-1 block">
              In-Progress Concierge Chats
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-700">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-6 border border-silver-300 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-wider text-silver-600 font-medium block">
              Salon Subscribers
            </span>
            <span className="font-serif text-3xl sm:text-4xl text-navy-950 block mt-1">
              {metrics.subscribersCount || 0}
            </span>
            <span className="text-[11px] text-silver-500 font-light mt-1 block">
              Newsletter & Private Invitations
            </span>
          </div>
          <div className="w-12 h-12 bg-silver-100 rounded-full flex items-center justify-center text-navy-900">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Two Column Grid: Recent Inquiries + Most Viewed Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Recent Customer Enquiries */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 border border-silver-300 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-silver-200">
            <h3 className="font-serif text-xl text-navy-950 font-normal">
              Recent Concierge Inquiries
            </h3>
            <Link
              href="/admin/enquiries"
              className="text-xs text-navy-900 hover:underline uppercase tracking-wider font-medium"
            >
              View All ({metrics.totalEnquiries})
            </Link>
          </div>

          <div className="divide-y divide-silver-200 mt-4">
            {recentEnquiries.length > 0 ? (
              recentEnquiries.map((enq: any) => (
                <div key={enq.id} className="py-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm text-navy-950">{enq.name}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 uppercase tracking-wider font-medium ${
                        enq.status === 'NEW'
                          ? 'bg-emerald-100 text-emerald-800'
                          : enq.status === 'IN_PROGRESS'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-silver-200 text-charcoal'
                      }`}
                    >
                      {enq.status}
                    </span>
                  </div>

                  <p className="text-xs text-silver-600 line-clamp-1 font-light">
                    {enq.message}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-silver-500 pt-1">
                    <span>
                      {enq.productName ? `Inquiring on: ${enq.productName}` : 'General Inquiry'} • {enq.phone}
                    </span>
                    <a
                      href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-900 flex items-center gap-1 font-medium"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>WhatsApp Client</span>
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-xs text-silver-500">No enquiries recorded yet.</p>
            )}
          </div>
        </div>

        {/* Right: Most Viewed Creations */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-silver-300 shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-silver-200">
            <h3 className="font-serif text-xl text-navy-950 font-normal">
              Most Viewed Creations
            </h3>
            <span className="text-xs text-silver-500 uppercase tracking-wider font-light">
              Client Engagement
            </span>
          </div>

          <div className="divide-y divide-silver-200 mt-4">
            {mostViewed.map((prod: any) => (
              <div key={prod.id} className="py-3 flex items-center gap-3">
                <div className="relative w-12 h-12 bg-silver-100 rounded-sm overflow-hidden shrink-0">
                  <Image
                    src={prod.images[0]?.url || '/images/brand/swan-collection.jpg'}
                    alt={prod.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-serif text-navy-950 truncate font-medium">
                    {prod.name}
                  </h4>
                  <p className="text-[11px] text-silver-500 font-light font-sans">
                    {prod.price ? `₹${prod.price.toLocaleString('en-IN')}` : 'Price on request'}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-silver-600 shrink-0">
                  <Eye className="w-3.5 h-3.5 text-silver-400" />
                  <span>{prod.viewsCount} views</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
