'use client';

import React, { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const whatsappNumber = '918888724444';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Dhamankar Silver & Sons, I would like to schedule an appointment or make an inquiry.'
  )}`;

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
          message: message || 'General contact enquiry',
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        showToast('Enquiry received. Our concierge will connect with you shortly.');
      } else {
        showToast('Failed to submit enquiry. Please try WhatsApp.', 'error');
      }
    } catch (e) {
      showToast('Error sending message', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Jewellery Store Contact"
          title="Contact Our Jewellery Store"
          description="Whether you desire custom jewellery advice, size consultation, or want to visit our jewellery store, we are happy to assist you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-12">
          {/* Left: Contact Info & Store Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#041638] text-white p-8 border border-silver-400/20 shadow-xl space-y-6">
              <h3 className="font-serif text-2xl text-white">Jewellery Store Details</h3>

              <div className="space-y-4 text-sm text-silver-300 font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-silver-400 shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block font-medium">Store Address:</strong>
                    Near Shree Jewellers, Malwadi Road, NDA Road, Warje, Pune, Maharashtra 411058
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-silver-400 shrink-0" />
                  <div>
                    <strong className="text-white block font-medium">Store Contact Phone:</strong>
                    <a href="tel:+918888724444" className="hover:text-white transition-colors">
                      +91 88887 24444
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-silver-400 shrink-0" />
                  <div>
                    <strong className="text-white block font-medium">Store Email:</strong>
                    <a href="mailto:concierge@dhamankarsilver.com" className="hover:text-white transition-colors">
                      concierge@dhamankarsilver.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-silver-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Store Timings:</strong>
                    Monday – Sunday: 10:30 AM – 9:00 PM (Open 7 days)
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-silver-400/20">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 px-4 text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2 transition-colors shadow"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Appointment & Enquiry Form */}
          <div className="lg:col-span-7 bg-silver-50 p-8 sm:p-12 border border-silver-300">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-navy-900 mx-auto" />
                <h3 className="font-serif text-3xl text-navy-950">Thank You</h3>
                <p className="text-sm text-silver-600 font-light max-w-md mx-auto">
                  Your message has been safely delivered to our client concierge team. We will contact you via phone or WhatsApp shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 bg-[#041638] text-white text-xs uppercase tracking-widest px-6 py-3"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-navy-950 mb-2">
                  Request Private Assistance
                </h3>
                <p className="text-xs text-silver-600 font-light mb-8">
                  Kindly share your details and our senior jewellery consultant will attend to your request promptly.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Maharani Singhania"
                      className="w-full bg-white border border-silver-300 px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-navy-900 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 12345"
                        className="w-full bg-white border border-silver-300 px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-navy-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="client@domain.com"
                        className="w-full bg-white border border-silver-300 px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-navy-900 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-1">
                      How May We Assist You?
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify your inquiry: private viewing appointment, bespoke size consultation, bridal suite customization..."
                      className="w-full bg-white border border-silver-300 px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-navy-900 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#041638] hover:bg-[#082567] text-white text-xs uppercase tracking-[0.2em] font-medium py-4 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Transmitting Request...' : 'Transmit Enquiry'}</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
