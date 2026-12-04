'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Corporate Event Inquiry');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, company, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not send message');
      setSent(true);
      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="bg-ivory-card border border-cashmere-sand p-8 text-center space-y-4">
        <CheckCircle2 className="w-10 h-10 text-emerald-brand mx-auto" />
        <h3 className="font-serif text-3xl text-emerald-brand">Inquiry Received</h3>
        <p className="text-sm text-ink-body">
          Thank you for reaching out. Christina Mishell and our corporate planning team will respond
          within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-xs uppercase tracking-[0.18em] font-semibold text-cashmere-bronze underline"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-ivory-card border border-cashmere-sand/70 p-8 shadow-card space-y-5"
    >
      <h3 className="font-serif text-3xl text-emerald-brand">Send a Direct Corporate Inquiry</h3>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-2.5 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-emerald-brand mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-emerald-brand mb-1.5">
            Company / Institution
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-emerald-brand mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+251 9..."
            className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-emerald-brand mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-emerald-brand mb-1.5">
          Subject
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.16em] font-semibold text-emerald-brand mb-1.5">
          Message *
        </label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your upcoming launch, conference, or corporate workshop..."
          className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-glint inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors disabled:opacity-60"
      >
        <Send className="w-4 h-4 text-cashmere-blush" />
        <span>{loading ? 'Sending...' : 'Send Inquiry'}</span>
      </button>
    </form>
  );
}
