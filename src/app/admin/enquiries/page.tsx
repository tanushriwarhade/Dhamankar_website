'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle, Check, Clock, User, Phone, Mail, Save } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [editingNotes, setEditingNotes] = useState<{ [id: string]: string }>({});
  const { showToast } = useToast();

  const loadEnquiries = async () => {
    try {
      const res = await fetch('/api/admin/enquiries');
      if (res.status === 401) {
        window.location.href = '/admin/login';
        return;
      }
      const data = await res.json();
      setEnquiries(data.enquiries || []);
      const notesMap: { [id: string]: string } = {};
      (data.enquiries || []).forEach((e: any) => {
        notesMap[e.id] = e.followUpNote || '';
      });
      setEditingNotes(notesMap);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/enquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (res.ok) {
        showToast('Enquiry status updated');
        setEnquiries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
        );
      }
    } catch (e) {
      showToast('Status update failed', 'error');
    }
  };

  const handleSaveNotes = async (id: string) => {
    try {
      const res = await fetch('/api/admin/enquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, followUpNote: editingNotes[id] }),
      });
      if (res.ok) {
        showToast('Follow-up note recorded');
      }
    } catch (e) {
      showToast('Error saving note', 'error');
    }
  };

  const filtered = enquiries.filter((e) => {
    if (filter === 'ALL') return true;
    return e.status === filter;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-silver-300">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-silver-600 block">
            Customer Communications
          </span>
          <h1 className="font-serif text-3xl text-navy-950 font-normal">
            Client Inquiries & Concierge Desk
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {['ALL', 'NEW', 'IN_PROGRESS', 'RESOLVED'].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-xs px-3.5 py-1.5 uppercase tracking-wider font-medium transition-colors ${
                filter === s
                  ? 'bg-[#041638] text-white'
                  : 'bg-white border border-silver-300 text-charcoal hover:bg-silver-100'
              }`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries List */}
      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((enq) => {
            const cleanPhone = enq.phone.replace(/[^0-9]/g, '');
            const whatsappMsg = `Hello ${enq.name}, this is the Dhamankar Silver & Sons concierge following up on your inquiry.`;
            const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <div
                key={enq.id}
                className="bg-white p-6 border border-silver-300 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-silver-200">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-lg text-navy-950 font-normal">
                      {enq.name}
                    </span>
                    <span className="text-xs text-silver-500 font-light">
                      • {new Date(enq.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-silver-600 font-light">Status:</span>
                    <select
                      value={enq.status}
                      onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                      className={`text-xs px-3 py-1 font-medium uppercase border ${
                        enq.status === 'NEW'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : enq.status === 'IN_PROGRESS'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-silver-100 text-charcoal border-silver-300'
                      }`}
                    >
                      <option value="NEW">NEW</option>
                      <option value="IN_PROGRESS">IN PROGRESS</option>
                      <option value="RESOLVED">RESOLVED</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-2">
                    <div className="flex flex-wrap gap-4 text-xs text-silver-600">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-navy-900" />
                        <a href={`tel:${enq.phone}`} className="hover:underline">{enq.phone}</a>
                      </span>
                      {enq.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-navy-900" />
                          <a href={`mailto:${enq.email}`} className="hover:underline">{enq.email}</a>
                        </span>
                      )}
                    </div>

                    {enq.productName && (
                      <p className="text-xs font-medium text-navy-950 pt-1">
                        Inquiring regarding: <span className="font-serif italic text-sm">{enq.productName}</span>
                      </p>
                    )}

                    <div className="p-3 bg-silver-50 border border-silver-200 text-xs text-charcoal font-light leading-relaxed">
                      &ldquo;{enq.message}&rdquo;
                    </div>

                    <div className="pt-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 font-medium tracking-wider uppercase transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-current" />
                        <span>Open WhatsApp Conversation</span>
                      </a>
                    </div>
                  </div>

                  {/* Right: Concierge Follow-up Notes */}
                  <div className="md:col-span-5 bg-silver-50/70 p-4 border border-silver-200 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-charcoal font-medium block mb-1">
                        Concierge Follow-up Notes
                      </span>
                      <textarea
                        rows={3}
                        value={editingNotes[enq.id] || ''}
                        onChange={(e) =>
                          setEditingNotes({ ...editingNotes, [enq.id]: e.target.value })
                        }
                        placeholder="Log client call details, appointment confirmation, delivery preferences..."
                        className="w-full bg-white border border-silver-300 p-2.5 text-xs text-charcoal focus:outline-none focus:border-navy-900"
                      />
                    </div>
                    <div className="mt-2 flex justify-end">
                      <button
                        onClick={() => handleSaveNotes(enq.id)}
                        className="bg-navy-900 hover:bg-navy-800 text-white text-[11px] uppercase tracking-wider px-3.5 py-1.5 flex items-center gap-1"
                      >
                        <Save className="w-3 h-3" />
                        <span>Save Note</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-20 text-center bg-white border border-dashed border-silver-300">
            <p className="text-xs text-silver-600">No client enquiries match this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
