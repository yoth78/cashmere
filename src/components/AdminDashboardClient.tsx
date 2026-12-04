'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  Film,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  Settings,
  Upload,
} from 'lucide-react';
import { CORE_SERVICES, PortfolioItem, SiteStats } from '@/lib/data';
import type {
  BookingNoteRecord,
  BookingRecord,
  BookingStatus,
  ContactMessageRecord,
  EmailLogRecord,
  SocialLinksSettings,
} from '@/lib/db';

type BookingWithNotes = BookingRecord & { internalNotes: BookingNoteRecord[] };

const STATUS_OPTIONS: BookingStatus[] = ['New', 'Contacted', 'Confirmed', 'Completed'];

export function AdminDashboardClient() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'bookings' | 'media' | 'settings' | 'outbox'>('bookings');
  const [bookings, setBookings] = useState<BookingWithNotes[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [noteInputs, setNoteInputs] = useState<Record<number, string>>({});

  const [stats, setStats] = useState<SiteStats>({
    yearsExperience: '7+',
    eventsDelivered: '65+',
    clientSatisfaction: '98%',
    institutionalPartners: '25+',
  });
  const [servicePrices, setServicePrices] = useState<Record<string, string>>({});
  const [socialLinks, setSocialLinks] = useState<SocialLinksSettings>({
    instagram: '',
    tiktok: '',
    linkedin: '',
    featuredInstagramPostUrl: '',
    featuredTikTokPostUrl: '',
  });
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [emailLogs, setEmailLogs] = useState<EmailLogRecord[]>([]);
  const [toast, setToast] = useState('');

  // New portfolio item state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<PortfolioItem['category']>('Launch Events');
  const [newClient, setNewClient] = useState('');
  const [newVenue, setNewVenue] = useState('');
  const [newCity, setNewCity] = useState('Addis Ababa');
  const [newOverview, setNewOverview] = useState('');
  const [newIgUrl, setNewIgUrl] = useState('');
  const [newTtUrl, setNewTtUrl] = useState('');
  const [newMediaFile, setNewMediaFile] = useState<File | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadAllData = useCallback(async () => {
    const [authRes, bookingsRes, settingsRes, portfolioRes, contactRes] = await Promise.all([
      fetch('/api/admin/auth'),
      fetch('/api/bookings'),
      fetch('/api/settings'),
      fetch('/api/portfolio'),
      fetch('/api/contact'),
    ]);

    if (authRes.ok) {
      const authData = await authRes.json();
      setEmailLogs(authData.emailLogs || []);
    }
    if (bookingsRes.ok) {
      const bData = await bookingsRes.json();
      setBookings(bData.bookings || []);
    }
    if (settingsRes.ok) {
      const sData = await settingsRes.json();
      if (sData.stats) setStats(sData.stats);
      if (sData.servicePrices) setServicePrices(sData.servicePrices);
      if (sData.socialLinks) setSocialLinks(sData.socialLinks);
    }
    if (portfolioRes.ok) {
      const pData = await portfolioRes.json();
      setPortfolioItems(pData.items || []);
    }
    if (contactRes.ok) {
      const cData = await contactRes.json();
      setMessages(cData.messages || []);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/admin/auth');
        if (res.ok) {
          setAuthenticated(true);
          await loadAllData();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    if (!res.ok) {
      setAuthError('Incorrect passcode. Default passcode is cashmere2026.');
      return;
    }
    setAuthenticated(true);
    await loadAllData();
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setPasscode('');
  };

  const handleStatusChange = async (id: number, status: BookingStatus) => {
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
      showToast(`Booking status updated to ${status}.`);
    }
  };

  const handleAddNote = async (bookingId: number) => {
    const note = (noteInputs[bookingId] || '').trim();
    if (!note) return;
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ note }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? { ...b, internalNotes: [data.note, ...b.internalNotes] }
            : b
        )
      );
      setNoteInputs((prev) => ({ ...prev, [bookingId]: '' }));
      showToast('Internal note saved.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stats, servicePrices, socialLinks }),
    });
    if (res.ok) {
      showToast('Live stats, ETB pricing, and social links updated!');
    }
  };

  const handleUploadPortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newClient.trim()) return;
    const fd = new FormData();
    fd.append('title', newTitle);
    fd.append('category', newCategory);
    fd.append('client', newClient);
    fd.append('venue', newVenue || 'Addis Ababa Venue');
    fd.append('city', newCity);
    fd.append('overview', newOverview);
    fd.append('instagramUrl', newIgUrl);
    fd.append('tiktokUrl', newTtUrl);
    if (newMediaFile) fd.append('mediaFile', newMediaFile);

    const res = await fetch('/api/portfolio', { method: 'POST', body: fd });
    if (res.ok) {
      const data = await res.json();
      setPortfolioItems((prev) => [data.item, ...prev]);
      setNewTitle('');
      setNewClient('');
      setNewVenue('');
      setNewOverview('');
      setNewIgUrl('');
      setNewTtUrl('');
      setNewMediaFile(null);
      showToast('New corporate event added to portfolio!');
    }
  };

  if (checkingAuth) {
    return (
      <div className="max-w-md mx-auto py-20 text-center text-sm text-ink-muted">
        Verifying admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto my-12 bg-ivory-card border border-cashmere-sand p-8 sm:p-10 shadow-editorial">
        <div className="w-12 h-12 bg-emerald-brand text-cashmere-blush flex items-center justify-center mb-5">
          <Lock className="w-5 h-5" />
        </div>
        <h2 className="font-serif text-3xl text-emerald-brand mb-2">Cashmere Events Admin</h2>
        <p className="text-xs text-ink-muted mb-6">
          Sign in to manage corporate bookings, internal notes, Instagram/TikTok links, ETB pricing,
          and live stats. (Default demo passcode: <code className="text-emerald-brand font-semibold">cashmere2026</code>)
        </p>

        {authError && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-3 py-2 text-xs mb-4">
            {authError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Enter admin passcode"
            required
            className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm focus:outline-none focus:border-emerald-brand"
          />
          <button
            type="submit"
            className="w-full bg-emerald-brand text-ivory hover:bg-emerald-deep py-3.5 text-xs uppercase tracking-[0.18em] font-semibold"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  const filteredBookings =
    statusFilter === 'All' ? bookings : bookings.filter((b) => b.status === statusFilter);

  return (
    <div className="space-y-8">
      {toast && (
        <div className="fixed bottom-6 left-6 z-50 bg-emerald-brand text-ivory border border-cashmere-blush px-5 py-3 shadow-editorial flex items-center gap-2 text-xs">
          <CheckCircle2 className="w-4 h-4 text-cashmere-blush" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cashmere-sand pb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'bookings', label: `Bookings (${bookings.length})`, icon: ClipboardList },
            { id: 'media', label: 'Media, Instagram & TikTok', icon: Film },
            { id: 'settings', label: 'Editable Stats & ETB Pricing', icon: Settings },
            { id: 'outbox', label: `Inquiries & Email Logs (${messages.length})`, icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold border transition-colors ${
                  active
                    ? 'bg-emerald-brand text-ivory border-emerald-brand'
                    : 'bg-ivory-card text-emerald-brand border-cashmere-sand hover:border-emerald-brand'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-ink-muted hover:text-emerald-brand"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* TAB 1: BOOKINGS */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {['All', ...STATUS_OPTIONS].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 text-xs font-medium border ${
                    statusFilter === st
                      ? 'bg-cashmere-blush text-emerald-brand border-cashmere-bronze'
                      : 'bg-ivory-card text-ink-body border-cashmere-sand/70'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <span className="text-xs text-ink-muted">
              Showing {filteredBookings.length} corporate consultation requests
            </span>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="bg-ivory-card border border-cashmere-sand p-10 text-center text-sm text-ink-muted">
              No bookings in this status yet. Submit a test booking on the Booking page to see it here.
            </div>
          ) : (
            <div className="space-y-5">
              {filteredBookings.map((b) => {
                const svcs: string[] = (() => {
                  try {
                    return JSON.parse(b.services_json || '[]');
                  } catch {
                    return [];
                  }
                })();
                return (
                  <div
                    key={b.id}
                    className="bg-ivory-card border border-cashmere-sand/80 p-6 sm:p-7 shadow-card space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          <span className="text-xs font-semibold bg-emerald-brand text-cashmere-blush px-2.5 py-0.5">
                            {b.reference_code}
                          </span>
                          <span className="text-xs uppercase tracking-wider text-cashmere-bronze font-semibold">
                            {b.event_type} · {b.planning_scope}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-emerald-brand">
                          {b.company_name}
                        </h3>
                        <p className="text-xs text-ink-body mt-1">
                          Contact: <strong>{b.contact_person}</strong> · {b.phone}
                          {b.email ? ` · ${b.email}` : ''}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <label className="text-[11px] uppercase tracking-wider text-ink-muted">
                          Status:
                        </label>
                        <select
                          value={b.status}
                          onChange={(e) =>
                            handleStatusChange(b.id, e.target.value as BookingStatus)
                          }
                          className="bg-ivory border border-cashmere-sand px-3 py-2 text-xs font-semibold text-emerald-brand focus:outline-none focus:border-emerald-brand"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-ivory p-4 border border-cashmere-sand/50 text-xs">
                      <div>
                        <span className="text-ink-muted block">Preferred Date</span>
                        <strong className="text-emerald-brand">
                          {b.preferred_date} {b.preferred_time}
                        </strong>
                      </div>
                      <div>
                        <span className="text-ink-muted block">City & Venue</span>
                        <strong className="text-emerald-brand">
                          {b.city}
                          {b.venue ? ` — ${b.venue}` : ''}
                        </strong>
                      </div>
                      <div>
                        <span className="text-ink-muted block">Guest Count</span>
                        <strong className="text-emerald-brand">{b.guest_count} Guests</strong>
                      </div>
                      <div>
                        <span className="text-ink-muted block">Package / Est. ETB</span>
                        <strong className="text-emerald-brand">
                          {b.estimated_budget_etb
                            ? `ETB ${b.estimated_budget_etb.toLocaleString()}`
                            : b.package_tier || 'Custom'}
                        </strong>
                      </div>
                    </div>

                    {svcs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {svcs.map((s) => (
                          <span
                            key={s}
                            className="text-[11px] bg-ivory-soft border border-cashmere-sand px-2.5 py-1 text-ink-body"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    {(b.notes || b.brief_file_url) && (
                      <div className="text-xs text-ink-body space-y-2 border-t border-cashmere-sand/40 pt-3">
                        {b.notes && (
                          <p>
                            <strong>Client Notes:</strong> {b.notes}
                          </p>
                        )}
                        {b.brief_file_url && (
                          <a
                            href={b.brief_file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-cashmere-bronze font-semibold hover:underline"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>View Uploaded Brief: {b.brief_file_name}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    )}

                    {/* Internal Notes */}
                    <div className="border-t border-cashmere-sand/50 pt-4 space-y-3">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-brand font-semibold">
                        Internal Team Notes ({b.internalNotes.length})
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={noteInputs[b.id] || ''}
                          onChange={(e) =>
                            setNoteInputs((prev) => ({ ...prev, [b.id]: e.target.value }))
                          }
                          placeholder="Add internal follow-up note (e.g., Sent venue options at Skylight)..."
                          className="flex-1 bg-ivory border border-cashmere-sand px-3.5 py-2 text-xs focus:outline-none focus:border-emerald-brand"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddNote(b.id)}
                          className="bg-emerald-brand text-ivory px-4 py-2 text-xs uppercase tracking-wider font-semibold"
                        >
                          Add Note
                        </button>
                      </div>

                      {b.internalNotes.length > 0 && (
                        <ul className="space-y-1.5">
                          {b.internalNotes.map((n) => (
                            <li
                              key={n.id}
                              className="text-xs bg-ivory-soft px-3 py-2 border-l-2 border-cashmere-bronze flex justify-between gap-4"
                            >
                              <span>
                                <strong className="text-emerald-brand">{n.author}:</strong> {n.note}
                              </span>
                              <span className="text-[10px] text-ink-muted shrink-0">
                                {new Date(n.created_at).toLocaleDateString()}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MEDIA, INSTAGRAM & TIKTOK */}
      {activeTab === 'media' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSaveSettings}
            className="lg:col-span-5 bg-ivory-card border border-cashmere-sand p-7 space-y-5 h-fit"
          >
            <h3 className="font-serif text-2xl text-emerald-brand">
              Paste Featured Instagram & TikTok Links
            </h3>
            <p className="text-xs text-ink-muted">
              Links saved here automatically power the pull-ready Instagram & TikTok showcase cards
              on the Home and Portfolio pages.
            </p>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-emerald-brand mb-1.5">
                Featured Instagram Reel / Post URL
              </label>
              <input
                type="url"
                value={socialLinks.featuredInstagramPostUrl}
                onChange={(e) =>
                  setSocialLinks((s) => ({ ...s, featuredInstagramPostUrl: e.target.value }))
                }
                placeholder="https://www.instagram.com/reel/..."
                className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-emerald-brand mb-1.5">
                Featured TikTok Video URL
              </label>
              <input
                type="url"
                value={socialLinks.featuredTikTokPostUrl}
                onChange={(e) =>
                  setSocialLinks((s) => ({ ...s, featuredTikTokPostUrl: e.target.value }))
                }
                placeholder="https://www.tiktok.com/@cashmereevents.et/video/..."
                className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-brand text-ivory py-3 text-xs uppercase tracking-[0.16em] font-semibold"
            >
              Save Social Video Links
            </button>
          </form>

          <form
            onSubmit={handleUploadPortfolio}
            className="lg:col-span-7 bg-ivory-card border border-cashmere-sand p-7 space-y-4"
          >
            <h3 className="font-serif text-2xl text-emerald-brand flex items-center gap-2">
              <Plus className="w-5 h-5 text-cashmere-bronze" />
              <span>Upload Event Media & Add Corporate Case Study</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Event Title *"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as PortfolioItem['category'])}
                className="bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              >
                <option value="Launch Events">Launch Events</option>
                <option value="Workshops & Trainings">Workshops & Trainings</option>
                <option value="Corporate Briefings">Corporate Briefings</option>
                <option value="Conferences">Conferences</option>
                <option value="Institutional Events">Institutional Events</option>
              </select>
              <input
                type="text"
                required
                placeholder="Client Name *"
                value={newClient}
                onChange={(e) => setNewClient(e.target.value)}
                className="bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Venue & City (e.g., Skylight Hotel, Addis Ababa)"
                value={newVenue}
                onChange={(e) => setNewVenue(e.target.value)}
                className="bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
              <input
                type="url"
                placeholder="Instagram Reel Link (Optional)"
                value={newIgUrl}
                onChange={(e) => setNewIgUrl(e.target.value)}
                className="bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
              <input
                type="url"
                placeholder="TikTok Video Link (Optional)"
                value={newTtUrl}
                onChange={(e) => setNewTtUrl(e.target.value)}
                className="bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
              />
            </div>

            <textarea
              rows={3}
              placeholder="Short corporate event overview & objectives..."
              value={newOverview}
              onChange={(e) => setNewOverview(e.target.value)}
              className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
            />

            <label className="flex items-center gap-3 border border-dashed border-cashmere-sand bg-ivory p-4 cursor-pointer text-xs">
              <Upload className="w-4 h-4 text-cashmere-bronze" />
              <span>{newMediaFile ? newMediaFile.name : 'Upload Event Cover Photo (JPG/PNG/WebP)'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setNewMediaFile(e.target.files?.[0] || null)}
              />
            </label>

            <button
              type="submit"
              className="bg-emerald-brand text-ivory px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold"
            >
              Publish to Corporate Portfolio ({portfolioItems.length} Live)
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: EDITABLE STATS & ETB PRICING */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSaveSettings}
          className="bg-ivory-card border border-cashmere-sand p-7 sm:p-9 space-y-8"
        >
          <div>
            <h3 className="font-serif text-3xl text-emerald-brand mb-4">
              Editable Trust Indicator Stats (Home Page)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Years of Experience
                </label>
                <input
                  type="text"
                  value={stats.yearsExperience}
                  onChange={(e) => setStats((s) => ({ ...s, yearsExperience: e.target.value }))}
                  className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Corporate Events Delivered
                </label>
                <input
                  type="text"
                  value={stats.eventsDelivered}
                  onChange={(e) => setStats((s) => ({ ...s, eventsDelivered: e.target.value }))}
                  className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Client Satisfaction
                </label>
                <input
                  type="text"
                  value={stats.clientSatisfaction}
                  onChange={(e) => setStats((s) => ({ ...s, clientSatisfaction: e.target.value }))}
                  className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Institutional Partners
                </label>
                <input
                  type="text"
                  value={stats.institutionalPartners}
                  onChange={(e) =>
                    setStats((s) => ({ ...s, institutionalPartners: e.target.value }))
                  }
                  className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-cashmere-sand/50 pt-7">
            <h3 className="font-serif text-3xl text-emerald-brand mb-4">
              Editable Starting Price Ranges (ETB — Services Page)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CORE_SERVICES.map((svc) => (
                <div key={svc.id}>
                  <label className="block text-xs uppercase tracking-wider text-ink-muted mb-1">
                    {svc.title}
                  </label>
                  <input
                    type="text"
                    value={servicePrices[svc.id] ?? svc.defaultPriceRange}
                    onChange={(e) =>
                      setServicePrices((prev) => ({ ...prev, [svc.id]: e.target.value }))
                    }
                    className="w-full bg-ivory border border-cashmere-sand px-3.5 py-2.5 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="bg-emerald-brand text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold"
          >
            Save All Live Settings
          </button>
        </form>
      )}

      {/* TAB 4: CONTACT MESSAGES & EMAIL OUTBOX */}
      {activeTab === 'outbox' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-emerald-brand flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cashmere-bronze" />
              <span>Contact Form Inquiries ({messages.length})</span>
            </h3>
            {messages.length === 0 ? (
              <div className="bg-ivory-card border border-cashmere-sand p-6 text-xs text-ink-muted">
                No contact messages yet.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className="bg-ivory-card border border-cashmere-sand p-5 space-y-2 text-xs"
                >
                  <div className="flex justify-between">
                    <strong className="text-sm text-emerald-brand">
                      {m.name} {m.company ? `(${m.company})` : ''}
                    </strong>
                    <span className="text-ink-muted">
                      {new Date(m.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-cashmere-bronze font-medium">
                    {m.phone} {m.email ? `· ${m.email}` : ''}
                  </p>
                  <p className="text-ink-body">{m.message}</p>
                </div>
              ))
            )}
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-emerald-brand flex items-center gap-2">
              <Mail className="w-5 h-5 text-cashmere-bronze" />
              <span>Email Confirmations & Notifications Log ({emailLogs.length})</span>
            </h3>
            {emailLogs.length === 0 ? (
              <div className="bg-ivory-card border border-cashmere-sand p-6 text-xs text-ink-muted">
                No email notifications dispatched yet.
              </div>
            ) : (
              emailLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-ivory-card border border-cashmere-sand p-5 space-y-1.5 text-xs"
                >
                  <div className="flex justify-between gap-2">
                    <span className="uppercase tracking-wider font-semibold text-cashmere-bronze">
                      {log.kind.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] text-emerald-brand font-medium">
                      {log.delivery_status}
                    </span>
                  </div>
                  <p className="font-semibold text-emerald-brand">{log.subject}</p>
                  <p className="text-ink-muted">To: {log.recipient}</p>
                  <p className="text-ink-body line-clamp-3 whitespace-pre-line pt-1">
                    {log.body_preview}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
