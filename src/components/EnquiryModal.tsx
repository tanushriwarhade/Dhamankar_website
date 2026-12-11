'use client';

import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

interface EnquiryModalProps {
  product?: any | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryModal({ product, isOpen, onClose }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          message: message || (product ? `Inquiring about ${product.name}` : 'General jewellery inquiry'),
          productName: product?.name,
          productSlug: product?.slug,
          productId: product?.id,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        showToast('Enquiry received. Our concierge will contact you shortly.', 'success');
        setTimeout(() => {
          setSubmitted(false);
          setName('');
          setPhone('');
          setEmail('');
          setMessage('');
          onClose();
        }, 2000);
      } else {
        showToast('Unable to submit enquiry. Please try WhatsApp.', 'error');
      }
    } catch (e) {
      console.error(e);
      showToast('Error submitting enquiry', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#041638]/85 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-[#041638] text-white border border-silver-400/30 p-6 sm:p-8 z-10 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-silver-400 hover:text-white"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-silver-300 mx-auto" />
            <h3 className="font-serif text-2xl text-white">Inquiry Received</h3>
            <p className="text-xs text-silver-300 font-light max-w-xs mx-auto">
              A private concierge from Dhamankar Silver & Sons will connect with you via phone or WhatsApp shortly.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-silver-400" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-silver-400 font-light">
                Private Concierge Enquiry
              </span>
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">
              {product ? `Inquire: ${product.name}` : 'Connect With Our Salon'}
            </h3>
            <p className="text-xs text-silver-300 font-light mb-6">
              Kindly share your contact details. Our senior jewellery consultant will provide full pricing, availability, and delivery timelines.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-silver-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Radhika Singhania"
                  className="w-full bg-[#082567]/50 border border-silver-400/30 px-3.5 py-2.5 text-white placeholder-silver-500 text-sm focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-silver-300 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 12345"
                    className="w-full bg-[#082567]/50 border border-silver-400/30 px-3.5 py-2.5 text-white placeholder-silver-500 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-silver-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full bg-[#082567]/50 border border-silver-400/30 px-3.5 py-2.5 text-white placeholder-silver-500 text-sm focus:outline-none focus:border-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-silver-300 mb-1">
                  Message / Customization Request
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Let us know your preferred ring size, delivery location, or appointment time..."
                  className="w-full bg-[#082567]/50 border border-silver-400/30 px-3.5 py-2.5 text-white placeholder-silver-500 text-sm focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-silver-200 hover:bg-white text-[#041638] font-medium tracking-widest uppercase text-xs py-3 flex items-center justify-center gap-2 transition-colors disabled:opacity-50 mt-2 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Submitting Enquiry...' : 'Submit Private Enquiry'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
