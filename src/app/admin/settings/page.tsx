'use client';

import React, { useEffect, useState } from 'react';
import { Save, Check, Sparkles, Phone, MessageCircle, MapPin, Mail, Globe } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => {
        if (res.status === 401) {
          window.location.href = '/admin/login';
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.settings) setSettings(data.settings);
        setLoading(false);
      })
      .catch((e) => setLoading(false));
  }, []);

  const handleChange = (key: string, value: any) => {
    setSettings((prev: any) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
        showToast('Site settings & content successfully saved');
      } else {
        showToast('Failed to save settings', 'error');
      }
    } catch (e) {
      showToast('Error saving settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-silver-600">Loading settings...</div>;
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-silver-300">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-silver-600 block">
            Customization & Copy
          </span>
          <h1 className="font-serif text-3xl text-navy-950 font-normal">
            Website Content & Settings
          </h1>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-widest px-8 py-3.5 transition-colors font-medium flex items-center gap-2 shadow"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Section 1: Official Brand Identity & Concierge Coordinates */}
        <div className="bg-white p-6 sm:p-8 border border-silver-300 shadow-sm space-y-6">
          <h3 className="font-serif text-xl text-navy-950 border-b border-silver-200 pb-2">
            1. Brand Identity & Boutique Coordinates
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Official Brand Name
              </label>
              <input
                type="text"
                value={settings.brandName || ''}
                onChange={(e) => handleChange('brandName', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Brand Tagline
              </label>
              <input
                type="text"
                value={settings.tagline || ''}
                onChange={(e) => handleChange('tagline', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                WhatsApp Boutique Number (digits only, e.g. 919820012345)
              </label>
              <input
                type="text"
                value={settings.whatsappNumber || ''}
                onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Telephone Concierge
              </label>
              <input
                type="text"
                value={settings.phone || ''}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Concierge Email Address
              </label>
              <input
                type="email"
                value={settings.email || ''}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
              Boutique Showroom Address
            </label>
            <input
              type="text"
              value={settings.address || ''}
              onChange={(e) => handleChange('address', e.target.value)}
              className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
              Visiting Hours Description
            </label>
            <input
              type="text"
              value={settings.storeHours || ''}
              onChange={(e) => handleChange('storeHours', e.target.value)}
              className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
            />
          </div>
        </div>

        {/* Section 2: Announcement Bar */}
        <div className="bg-white p-6 sm:p-8 border border-silver-300 shadow-sm space-y-4">
          <h3 className="font-serif text-xl text-navy-950 border-b border-silver-200 pb-2">
            2. Announcement Bar
          </h3>
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              id="announcementEnabled"
              checked={settings.announcementEnabled !== false}
              onChange={(e) => handleChange('announcementEnabled', e.target.checked)}
              className="w-4 h-4 text-navy-900"
            />
            <label htmlFor="announcementEnabled" className="text-xs uppercase tracking-wider font-medium text-charcoal cursor-pointer">
              Display Announcement Bar at the Top of Website
            </label>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
              Promotional Announcement Copy
            </label>
            <input
              type="text"
              value={settings.announcementText || ''}
              onChange={(e) => handleChange('announcementText', e.target.value)}
              className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
            />
          </div>
        </div>

        {/* Section 3: Homepage Editorial Content */}
        <div className="bg-white p-6 sm:p-8 border border-silver-300 shadow-sm space-y-5">
          <h3 className="font-serif text-xl text-navy-950 border-b border-silver-200 pb-2">
            3. Homepage Editorial Copy
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Hero Headline
              </label>
              <input
                type="text"
                value={settings.heroHeading || ''}
                onChange={(e) => handleChange('heroHeading', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Hero Subheading
              </label>
              <textarea
                rows={2}
                value={settings.heroSubheading || ''}
                onChange={(e) => handleChange('heroSubheading', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Brand Introduction Content
              </label>
              <textarea
                rows={3}
                value={settings.aboutContent || ''}
                onChange={(e) => handleChange('aboutContent', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                The Royal Swan Motif Story
              </label>
              <textarea
                rows={3}
                value={settings.swanStoryContent || ''}
                onChange={(e) => handleChange('swanStoryContent', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Social Media & SEO */}
        <div className="bg-white p-6 sm:p-8 border border-silver-300 shadow-sm space-y-5">
          <h3 className="font-serif text-xl text-navy-950 border-b border-silver-200 pb-2">
            4. Social Media & SEO Settings
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Instagram Profile URL
              </label>
              <input
                type="text"
                value={settings.instagramUrl || ''}
                onChange={(e) => handleChange('instagramUrl', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                Facebook Profile URL
              </label>
              <input
                type="text"
                value={settings.facebookUrl || ''}
                onChange={(e) => handleChange('facebookUrl', e.target.value)}
                className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
              Global SEO Title
            </label>
            <input
              type="text"
              value={settings.seoTitle || ''}
              onChange={(e) => handleChange('seoTitle', e.target.value)}
              className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
              Global SEO Meta Description
            </label>
            <textarea
              rows={2}
              value={settings.seoDescription || ''}
              onChange={(e) => handleChange('seoDescription', e.target.value)}
              className="w-full bg-silver-50 border border-silver-300 px-3.5 py-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-widest px-8 py-4 transition-colors font-medium shadow-lg"
          >
            {saving ? 'Saving Modifications...' : 'Save All Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
