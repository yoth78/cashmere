'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  FileUp,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  CORE_SERVICES,
  CORPORATE_PACKAGES,
  ESTIMATOR_SERVICES,
  ETHIOPIAN_CITIES,
  PLANNING_SCOPES,
} from '@/lib/data';

interface ConfirmedBooking {
  reference_code: string;
  company_name: string;
  contact_person: string;
  event_type: string;
  preferred_date: string;
  city: string;
  guest_count: number;
  email: string;
}

export function BookingWizardClient() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  // Form state
  const [eventType, setEventType] = useState(CORE_SERVICES[0].title);
  const [planningScope, setPlanningScope] = useState(PLANNING_SCOPES[0].title);
  const [packageTier, setPackageTier] = useState('Custom / To Be Advised');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('09:00 AM');
  const [city, setCity] = useState('Addis Ababa');
  const [venue, setVenue] = useState('');
  const [guestCount, setGuestCount] = useState(80);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Event Concept & Spatial Design',
    'Venue Selection & Logistics',
  ]);
  const [estimatedBudgetEtb, setEstimatedBudgetEtb] = useState(0);
  const [briefFile, setBriefFile] = useState<File | null>(null);

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  // Pre-fill from URL query parameters
  useEffect(() => {
    const qEvent = searchParams.get('eventType');
    const qScope = searchParams.get('scope');
    const qPkg = searchParams.get('package');
    const qCity = searchParams.get('city');
    const qGuests = searchParams.get('guests');
    const qBudget = searchParams.get('budget');
    const qServices = searchParams.get('services');

    if (qEvent) setEventType(qEvent);
    if (qScope) setPlanningScope(qScope);
    if (qPkg) setPackageTier(qPkg);
    if (qCity) setCity(qCity);
    if (qGuests && Number(qGuests) > 0) setGuestCount(Number(qGuests));
    if (qBudget && Number(qBudget) > 0) setEstimatedBudgetEtb(Number(qBudget));
    if (qServices) {
      setSelectedServices(
        qServices
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      );
    }
  }, [searchParams]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const canGoNext = () => {
    setErrorMsg('');
    if (step === 2 && !preferredDate) {
      setErrorMsg('Please select a preferred event date to continue.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!companyName.trim() || !contactPerson.trim() || !phone.trim()) {
      setErrorMsg('Please provide your company/organization name, contact person, and phone.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('eventType', eventType);
      formData.append('planningScope', planningScope);
      formData.append('packageTier', packageTier);
      formData.append('preferredDate', preferredDate);
      formData.append('preferredTime', preferredTime);
      formData.append('city', city);
      formData.append('venue', venue);
      formData.append('guestCount', String(guestCount));
      formData.append('services', JSON.stringify(selectedServices));
      formData.append('estimatedBudgetEtb', String(estimatedBudgetEtb));
      formData.append('companyName', companyName);
      formData.append('contactPerson', contactPerson);
      formData.append('phone', phone);
      formData.append('email', email);
      formData.append('notes', notes);
      if (briefFile) {
        formData.append('briefFile', briefFile);
      }

      const res = await fetch('/api/bookings', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setConfirmed(data.booking);
      setStep(5);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const stepsMeta = [
    { num: 1, label: 'Event & Scope' },
    { num: 2, label: 'Date & Venue' },
    { num: 3, label: 'Services & Brief' },
    { num: 4, label: 'Company Details' },
    { num: 5, label: 'Confirmation' },
  ];

  return (
    <div className="bg-ivory-card border border-cashmere-sand/80 shadow-editorial">
      {/* Stepper Header */}
      <div className="bg-emerald-brand text-ivory px-6 sm:px-10 py-6 border-b border-emerald-border">
        <div className="grid grid-cols-5 gap-2">
          {stepsMeta.map((s) => {
            const active = step === s.num;
            const done = step > s.num;
            return (
              <div key={s.num} className="flex flex-col items-center text-center">
                <div
                  className={`w-8 h-8 flex items-center justify-center text-xs font-semibold border transition-colors ${
                    done
                      ? 'bg-cashmere-blush text-emerald-brand border-cashmere-blush'
                      : active
                        ? 'bg-ivory text-emerald-brand border-ivory'
                        : 'border-emerald-border text-ivory/60'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span
                  className={`mt-2 text-[10px] sm:text-xs uppercase tracking-[0.14em] hidden sm:block ${
                    active || done ? 'text-cashmere-blush font-semibold' : 'text-ivory/55'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8">
        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
            {errorMsg}
          </div>
        )}

        {/* STEP 1: Event Type, Planning Scope, Package */}
        {step === 1 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-serif text-3xl text-emerald-brand">
                1. Event Format & Engagement Scope
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Note: Cashmere Events serves corporate, NGO, diplomatic, and institutional events exclusively.
              </p>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-3">
                Select Corporate Event Type *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {CORE_SERVICES.map((svc) => {
                  const selected = eventType === svc.title;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setEventType(svc.title)}
                      className={`p-4 text-left border transition-colors ${
                        selected
                          ? 'bg-emerald-brand text-ivory border-emerald-brand'
                          : 'bg-ivory border-cashmere-sand/70 text-emerald-brand hover:border-emerald-brand'
                      }`}
                    >
                      <span className="block font-serif text-xl">{svc.title}</span>
                      <span
                        className={`block text-[11px] mt-1 ${
                          selected ? 'text-cashmere-blush' : 'text-ink-muted'
                        }`}
                      >
                        {svc.defaultPriceRange}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2.5">
                  Planning Scope
                </label>
                <select
                  value={planningScope}
                  onChange={(e) => setPlanningScope(e.target.value)}
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                >
                  {PLANNING_SCOPES.map((sc) => (
                    <option key={sc.id} value={sc.title}>
                      {sc.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2.5">
                  Preferred Package Tier (Optional)
                </label>
                <select
                  value={packageTier}
                  onChange={(e) => setPackageTier(e.target.value)}
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                >
                  <option value="Custom / To Be Advised">Custom / To Be Advised</option>
                  {CORPORATE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.name}>
                      {pkg.name} ({pkg.priceRangeLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Date, Time, City, Venue, Guest Count */}
        {step === 2 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-serif text-3xl text-emerald-brand">
                2. Schedule, City & Guest Scale
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Tell us when and where your organization plans to host the event.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Preferred Event Date *
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  required
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Preferred Start Time
                </label>
                <input
                  type="text"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  placeholder="e.g., 09:00 AM or Full Day"
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                >
                  {ETHIOPIAN_CITIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Other Regional City">Other Regional City</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Venue (Optional — leave blank if you need sourcing)
                </label>
                <input
                  type="text"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  placeholder="e.g., Skylight Hotel, Sheraton, Elilly, or Need Recommendations"
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand">
                  Estimated Guest Count
                </label>
                <span className="text-sm font-semibold text-cashmere-bronze">
                  {guestCount} Guests / Delegates
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={800}
                step={5}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full accent-emerald-brand"
              />
            </div>
          </div>
        )}

        {/* STEP 3: Services + Brief Upload */}
        {step === 3 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-serif text-3xl text-emerald-brand">
                3. Required Services & Event Brief
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Select production modules and optionally attach a Terms of Reference (ToR), concept note, or inspiration deck.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ESTIMATOR_SERVICES.map((svc) => {
                const checked = selectedServices.includes(svc.label);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleService(svc.label)}
                    className={`p-3.5 text-left border text-xs flex items-start gap-2.5 transition-colors ${
                      checked
                        ? 'bg-emerald-brand text-ivory border-emerald-brand'
                        : 'bg-ivory border-cashmere-sand/70 text-ink-body hover:border-emerald-brand'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 mt-0.5 shrink-0 flex items-center justify-center border ${
                        checked
                          ? 'bg-cashmere-blush text-emerald-brand border-cashmere-blush'
                          : 'border-cashmere-sand'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="font-medium">{svc.label}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                Upload Event Brief, ToR, or Inspiration (Optional — PDF, DOCX, PPTX, Images up to 10MB)
              </label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-cashmere-sand bg-ivory p-6 cursor-pointer hover:border-emerald-brand transition-colors">
                <FileUp className="w-6 h-6 text-cashmere-bronze mb-2" />
                <span className="text-sm font-medium text-emerald-brand">
                  {briefFile ? briefFile.name : 'Click to attach brief or inspiration file'}
                </span>
                <span className="text-xs text-ink-muted mt-1">
                  {briefFile
                    ? `${(briefFile.size / 1024).toFixed(1)} KB selected`
                    : 'Optional — you can also share this during your consultation'}
                </span>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => setBriefFile(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>
        )}

        {/* STEP 4: Company & Contact Details */}
        {step === 4 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-serif text-3xl text-emerald-brand">
                4. Company & Contact Details
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Provide your organizational contact information for immediate follow-up and formal confirmation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Company / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g., Ethio Telecom / USAID Partner / Dashen Bank"
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Contact Person Name & Title *
                </label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="e.g., Abebe Kebede — Communications Lead"
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+251 9..."
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                  Corporate Email (Optional — enables instant email confirmation)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.org"
                  className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2">
                Additional Objectives, Protocol Requirements, or Budget Notes
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share keynote speaker requirements, interpretation needs, branding deliverables, or target ETB budget..."
                className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
              />
            </div>

            <div className="bg-ivory-soft border border-cashmere-sand p-4 flex items-center gap-3 text-xs text-ink-body">
              <ShieldCheck className="w-4 h-4 text-emerald-brand shrink-0" />
              <span>
                By submitting, your booking is recorded directly in our executive schedule and a
                confirmation is sent to your email (if provided) and our Addis Ababa planning desk.
              </span>
            </div>
          </div>
        )}

        {/* STEP 5: Confirmation */}
        {step === 5 && confirmed && (
          <div className="py-6 text-center space-y-6 max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto flex items-center justify-center bg-emerald-brand text-cashmere-blush">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-cashmere-bronze font-semibold">
                Booking Request Received
              </p>
              <h2 className="font-serif text-4xl text-emerald-brand">
                Thank You, {confirmed.contact_person}
              </h2>
              <p className="text-sm text-ink-body">
                Reference Code:{' '}
                <strong className="text-emerald-brand bg-ivory-soft px-2.5 py-1 border border-cashmere-sand">
                  {confirmed.reference_code}
                </strong>
              </p>
            </div>

            <div className="bg-ivory border border-cashmere-sand p-6 text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-ink-muted">Organization:</span>
                <strong className="text-emerald-brand">{confirmed.company_name}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Event Format:</span>
                <strong className="text-emerald-brand">{confirmed.event_type}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Preferred Date:</span>
                <strong className="text-emerald-brand">{confirmed.preferred_date}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Location & Scale:</span>
                <strong className="text-emerald-brand">
                  {confirmed.city} · {confirmed.guest_count} Guests
                </strong>
              </div>
              {confirmed.email && (
                <p className="text-xs text-cashmere-bronze pt-2 border-t border-cashmere-sand/50">
                  A confirmation summary has been queued/dispatched to <strong>{confirmed.email}</strong>.
                </p>
              )}
            </div>

            <div className="text-left bg-emerald-brand text-ivory p-6 space-y-2 text-xs leading-relaxed">
              <p className="uppercase tracking-[0.2em] text-cashmere-blush font-semibold">
                Next Steps
              </p>
              <p>1. Christina Mishell & our planning unit review your brief within 24 business hours.</p>
              <p>2. We connect via phone/WhatsApp to align on venue options and production scope.</p>
              <p>3. You receive a tailored corporate proposal and transparent ETB budget schedule.</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Cashmere Events, we just submitted booking ${confirmed.reference_code} for ${confirmed.company_name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold"
              >
                <MessageCircle className="w-4 h-4 text-cashmere-blush" />
                <span>Fast-Track on WhatsApp</span>
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 border border-emerald-brand text-emerald-brand hover:bg-emerald-brand hover:text-ivory px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <span>Return Home</span>
              </Link>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 5 && (
          <div className="flex items-center justify-between pt-6 border-t border-cashmere-sand/50">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-2 border border-cashmere-sand text-emerald-brand hover:border-emerald-brand px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => {
                  if (canGoNext()) setStep((s) => s + 1);
                }}
                className="btn-glint inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="btn-glint inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep disabled:opacity-60 px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <CalendarCheck className="w-4 h-4 text-cashmere-blush" />
                <span>{submitting ? 'Submitting Booking...' : 'Confirm Corporate Booking'}</span>
              </button>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
