'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@dhamankarsilver.com');
  const [password, setPassword] = useState('Dhamankar@Admin2026');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push('/admin');
        router.refresh();
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch (e) {
      setError('Connection failed. Please verify server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#041638] text-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-radial-gradient opacity-40 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="relative h-16 w-64 mx-auto mb-4">
          <Image
            src="/images/brand/logo-light-transparent.png"
            alt="Dhamankar Silver & Sons"
            fill
            className="object-contain"
          />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-white">
          Boutique Management Portal
        </h2>
        <p className="mt-2 text-xs text-silver-300 font-light tracking-wide">
          Private administrative access for Dhamankar Silver & Sons
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#082567]/40 backdrop-blur-md py-8 px-6 sm:px-10 border border-silver-400/30 shadow-2xl">
          {error && (
            <div className="mb-6 p-3 bg-red-950/80 border border-red-500/40 text-red-200 text-xs text-center font-light">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-silver-300 font-medium mb-1">
                Administrative Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#041638]/70 border border-silver-400/30 text-white text-sm px-4 py-3 pl-10 focus:outline-none focus:border-white transition-colors"
                />
                <Mail className="w-4 h-4 text-silver-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-silver-300 font-medium mb-1">
                Access Security Key / Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#041638]/70 border border-silver-400/30 text-white text-sm px-4 py-3 pl-10 focus:outline-none focus:border-white transition-colors"
                />
                <Lock className="w-4 h-4 text-silver-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-silver-200 hover:bg-white text-[#041638] py-3.5 text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50 mt-4"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Preset Demo Access Credentials */}
          <div className="mt-8 pt-6 border-t border-silver-400/20 text-center">
            <span className="text-[10px] uppercase tracking-widest text-silver-400 block mb-2">
              Default System Credentials
            </span>
            <div className="bg-[#041638] p-3 text-[11px] text-silver-300 font-mono space-y-1 border border-silver-400/20">
              <p>Email: admin@dhamankarsilver.com</p>
              <p>Password: Dhamankar@Admin2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
