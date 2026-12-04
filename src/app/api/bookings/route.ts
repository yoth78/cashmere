import fs from 'node:fs';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { createBooking, listBookingsWithNotes } from '@/lib/db';
import { dispatchBookingEmails } from '@/lib/email';

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const bookings = listBookingsWithNotes();
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';

    let eventType = '';
    let planningScope = 'Full Event Planning & Management';
    let packageTier = '';
    let preferredDate = '';
    let preferredTime = '';
    let city = 'Addis Ababa';
    let venue = '';
    let guestCount = 50;
    let services: string[] = [];
    let estimatedBudgetEtb = 0;
    let companyName = '';
    let contactPerson = '';
    let phone = '';
    let email = '';
    let notes = '';
    let briefFileUrl = '';
    let briefFileName = '';

    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      eventType = String(form.get('eventType') || '').trim();
      planningScope = String(form.get('planningScope') || planningScope).trim();
      packageTier = String(form.get('packageTier') || '').trim();
      preferredDate = String(form.get('preferredDate') || '').trim();
      preferredTime = String(form.get('preferredTime') || '').trim();
      city = String(form.get('city') || 'Addis Ababa').trim();
      venue = String(form.get('venue') || '').trim();
      guestCount = Number(form.get('guestCount') || 50) || 50;
      estimatedBudgetEtb = Number(form.get('estimatedBudgetEtb') || 0) || 0;
      companyName = String(form.get('companyName') || '').trim();
      contactPerson = String(form.get('contactPerson') || '').trim();
      phone = String(form.get('phone') || '').trim();
      email = String(form.get('email') || '').trim();
      notes = String(form.get('notes') || '').trim();

      const rawServices = String(form.get('services') || '[]');
      try {
        services = JSON.parse(rawServices);
      } catch {
        services = rawServices ? rawServices.split(',').map((s) => s.trim()) : [];
      }

      const file = form.get('briefFile');
      if (file && file instanceof File && file.size > 0) {
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: 'Uploaded brief must be 10 MB or smaller.' },
            { status: 400 }
          );
        }
        const safeOriginal = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'briefs');
        fs.mkdirSync(uploadDir, { recursive: true });
        const uniqueName = `${Date.now()}-${safeOriginal}`;
        const buf = Buffer.from(await file.arrayBuffer());
        fs.writeFileSync(path.join(uploadDir, uniqueName), buf);
        briefFileUrl = `/uploads/briefs/${uniqueName}`;
        briefFileName = file.name;
      }
    } else {
      const body = await req.json();
      eventType = String(body.eventType || '').trim();
      planningScope = String(body.planningScope || planningScope).trim();
      packageTier = String(body.packageTier || '').trim();
      preferredDate = String(body.preferredDate || '').trim();
      preferredTime = String(body.preferredTime || '').trim();
      city = String(body.city || 'Addis Ababa').trim();
      venue = String(body.venue || '').trim();
      guestCount = Number(body.guestCount || 50) || 50;
      services = Array.isArray(body.services) ? body.services : [];
      estimatedBudgetEtb = Number(body.estimatedBudgetEtb || 0) || 0;
      companyName = String(body.companyName || '').trim();
      contactPerson = String(body.contactPerson || '').trim();
      phone = String(body.phone || '').trim();
      email = String(body.email || '').trim();
      notes = String(body.notes || '').trim();
    }

    if (!eventType || !preferredDate || !companyName || !contactPerson || !phone) {
      return NextResponse.json(
        {
          error:
            'Please provide event type, preferred date, company name, contact person, and phone number.',
        },
        { status: 400 }
      );
    }

    const booking = createBooking({
      eventType,
      planningScope,
      packageTier,
      preferredDate,
      preferredTime,
      city,
      venue,
      guestCount,
      services,
      estimatedBudgetEtb,
      briefFileUrl,
      briefFileName,
      companyName,
      contactPerson,
      phone,
      email,
      notes,
    });

    await dispatchBookingEmails(booking);

    return NextResponse.json(
      {
        booking,
        message: 'Corporate consultation request recorded successfully.',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Booking POST error:', err);
    return NextResponse.json(
      { error: 'Unable to save booking request. Please try again.' },
      { status: 500 }
    );
  }
}
