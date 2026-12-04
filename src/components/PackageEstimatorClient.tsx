'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, Check, Info } from 'lucide-react';
import { CORE_SERVICES, ESTIMATOR_SERVICES, ETHIOPIAN_CITIES } from '@/lib/data';

export function PackageEstimatorClient() {
  const [eventType, setEventType] = useState(CORE_SERVICES[0].title);
  const [guestCount, setGuestCount] = useState(100);
  const [cityId, setCityId] = useState('addis-ababa');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'concept-design',
    'venue-mgmt',
    'av-staging',
  ]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const baseService = CORE_SERVICES.find((s) => s.title === eventType) || CORE_SERVICES[0];
    const cityObj = ETHIOPIAN_CITIES.find((c) => c.id === cityId) || ETHIOPIAN_CITIES[0];

    const baseManagement = Math.round(baseService.startingEtb * 0.45);
    const guestScaleFee = guestCount * 1150;
    const addOnsSum = ESTIMATOR_SERVICES.filter((s) => selectedServices.includes(s.id)).reduce(
      (sum, item) => sum + item.costEtb,
      0
    );

    const rawTotal = Math.round((baseManagement + guestScaleFee + addOnsSum) * cityObj.multiplier);
    const minRange = Math.round(rawTotal * 0.92 / 1000) * 1000;
    const maxRange = Math.round(rawTotal * 1.15 / 1000) * 1000;

    return {
      cityName: cityObj.name,
      rawTotal,
      minRange,
      maxRange,
    };
  }, [eventType, guestCount, cityId, selectedServices]);

  const bookingQuery = new URLSearchParams({
    eventType,
    city: estimate.cityName,
    guests: String(guestCount),
    budget: String(estimate.rawTotal),
    services: ESTIMATOR_SERVICES.filter((s) => selectedServices.includes(s.id))
      .map((s) => s.label)
      .join(','),
  }).toString();

  return (
    <div className="bg-ivory-card border border-cashmere-sand/80 shadow-editorial overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Configuration Controls */}
      <div className="lg:col-span-7 p-8 sm:p-10 space-y-7">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-cashmere-bronze font-semibold">
            Interactive ETB Calculator
          </span>
          <h3 className="font-serif text-3xl text-emerald-brand mt-1">
            Build Your Corporate Package
          </h3>
        </div>

        {/* Event Type */}
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2.5">
            1. Corporate Event Type
          </label>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
          >
            {CORE_SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Guest Count + City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand">
                2. Expected Guests
              </label>
              <span className="text-sm font-semibold text-cashmere-bronze">{guestCount} Guests</span>
            </div>
            <input
              type="range"
              min={15}
              max={600}
              step={5}
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="w-full accent-emerald-brand"
            />
            <div className="flex justify-between text-[11px] text-ink-muted mt-1">
              <span>15</span>
              <span>250</span>
              <span>600+</span>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-2.5">
              3. City in Ethiopia
            </label>
            <select
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              className="w-full bg-ivory border border-cashmere-sand px-4 py-3 text-sm text-emerald-brand focus:outline-none focus:border-emerald-brand"
            >
              {ETHIOPIAN_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Services Required */}
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand mb-3">
            4. Services & Production Modules
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ESTIMATOR_SERVICES.map((svc) => {
              const checked = selectedServices.includes(svc.id);
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => toggleService(svc.id)}
                  className={`flex items-start gap-2.5 p-3 text-left border text-xs transition-colors ${
                    checked
                      ? 'bg-emerald-brand text-ivory border-emerald-brand'
                      : 'bg-ivory border-cashmere-sand/70 text-ink-body hover:border-emerald-brand'
                  }`}
                >
                  <span
                    className={`w-4 h-4 mt-0.5 shrink-0 flex items-center justify-center border ${
                      checked ? 'border-cashmere-blush bg-cashmere-blush text-emerald-brand' : 'border-cashmere-sand'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <span>
                    <span className="block font-medium">{svc.label}</span>
                    <span className={checked ? 'text-cashmere-blush text-[11px]' : 'text-ink-muted text-[11px]'}>
                      +ETB {svc.costEtb.toLocaleString()}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live ETB Estimate Summary */}
      <div className="lg:col-span-5 bg-emerald-brand text-ivory p-8 sm:p-10 flex flex-col justify-between">
        <div className="space-y-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-cashmere-blush font-semibold">
              Instant ETB Estimate
            </span>
            <p className="font-serif text-4xl sm:text-5xl text-ivory mt-3">
              ETB {estimate.minRange.toLocaleString()}
              <span className="block text-xl sm:text-2xl text-cashmere-blush mt-1">
                – ETB {estimate.maxRange.toLocaleString()}
              </span>
            </p>
          </div>

          <div className="border-t border-emerald-border/60 pt-5 space-y-2.5 text-xs text-ivory/85">
            <div className="flex justify-between">
              <span>Event Format:</span>
              <strong className="text-ivory">{eventType}</strong>
            </div>
            <div className="flex justify-between">
              <span>Guest Scale:</span>
              <strong className="text-ivory">{guestCount} Attendees</strong>
            </div>
            <div className="flex justify-between">
              <span>City Location:</span>
              <strong className="text-ivory">{estimate.cityName}</strong>
            </div>
            <div className="flex justify-between">
              <span>Selected Modules:</span>
              <strong className="text-ivory">{selectedServices.length} Capabilities</strong>
            </div>
          </div>

          <div className="bg-emerald-deep/70 border border-emerald-border p-4 flex items-start gap-2.5 text-xs text-ivory/80 leading-relaxed">
            <Info className="w-4 h-4 text-cashmere-blush shrink-0 mt-0.5" />
            <span>
              <strong>Disclaimer:</strong> Final pricing confirmed after consultation based on
              venue selection, technical rider, and exact hospitality specifications.
            </span>
          </div>
        </div>

        <div className="pt-8">
          <Link
            href={`/booking?${bookingQuery}`}
            className="btn-glint w-full inline-flex items-center justify-center gap-2 bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Lock This Estimate in Booking</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
