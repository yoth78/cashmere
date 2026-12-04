import nodemailer from 'nodemailer';
import { BRAND_CONTACT } from './data';
import { BookingRecord, logEmailDispatch } from './db';

async function sendOrLogEmail(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
  kind: 'customer_confirmation' | 'business_notification' | 'contact_notification';
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || '587');
  const secure = process.env.SMTP_SECURE === 'true';
  const from = process.env.SMTP_FROM || `Cashmere Events <${BRAND_CONTACT.email}>`;

  if (host && user && pass) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
      });
      await transporter.sendMail({
        from,
        to: params.to,
        subject: params.subject,
        text: params.text,
        html: params.html,
      });
      logEmailDispatch({
        recipient: params.to,
        subject: params.subject,
        kind: params.kind,
        bodyPreview: params.text.slice(0, 600),
        deliveryStatus: 'Sent via SMTP',
      });
      return { sent: true, mode: 'smtp' as const };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP error';
      logEmailDispatch({
        recipient: params.to,
        subject: params.subject,
        kind: params.kind,
        bodyPreview: params.text.slice(0, 600),
        deliveryStatus: `SMTP Failed (${msg}) — Logged`,
      });
      return { sent: false, mode: 'logged' as const };
    }
  }

  // Graceful fallback when SMTP env vars are not configured
  logEmailDispatch({
    recipient: params.to,
    subject: params.subject,
    kind: params.kind,
    bodyPreview: params.text.slice(0, 600),
    deliveryStatus: 'Queued in Outbox Log (Configure SMTP_HOST to dispatch live)',
  });
  return { sent: true, mode: 'logged' as const };
}

export async function dispatchBookingEmails(booking: BookingRecord) {
  const businessEmail = process.env.BUSINESS_NOTIFICATION_EMAIL || BRAND_CONTACT.email;
  const servicesList: string[] = (() => {
    try {
      return JSON.parse(booking.services_json || '[]');
    } catch {
      return [];
    }
  })();

  // 1. Business notification email
  const businessSubject = `[New Corporate Booking ${booking.reference_code}] ${booking.company_name} — ${booking.event_type}`;
  const businessText = [
    `New Corporate Event Booking Received`,
    `Reference: ${booking.reference_code}`,
    `Company: ${booking.company_name}`,
    `Contact Person: ${booking.contact_person}`,
    `Phone / WhatsApp: ${booking.phone}`,
    `Email: ${booking.email || 'Not provided'}`,
    `Event Type: ${booking.event_type}`,
    `Planning Scope: ${booking.planning_scope}`,
    `Package: ${booking.package_tier || 'Custom'}`,
    `Preferred Date & Time: ${booking.preferred_date} ${booking.preferred_time}`,
    `City & Venue: ${booking.city}${booking.venue ? ` — ${booking.venue}` : ''}`,
    `Guest Count: ${booking.guest_count}`,
    `Services: ${servicesList.join(', ') || 'General consultation'}`,
    `Estimated Budget: ${booking.estimated_budget_etb ? `ETB ${booking.estimated_budget_etb.toLocaleString()}` : 'To be quoted'}`,
    `Notes: ${booking.notes || 'None'}`,
  ].join('\n');

  const businessHtml = `
    <div style="font-family: Georgia, serif; background:#F6F1E9; padding:32px; color:#123F3B;">
      <div style="max-width:600px; margin:0 auto; background:#FFFFFF; border:1px solid #CDBBA4; padding:32px;">
        <p style="font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#8A5A3C; margin:0 0 8px;">Cashmere Events · Admin Notification</p>
        <h2 style="margin:0 0 16px; color:#123F3C;">New Corporate Booking: ${booking.reference_code}</h2>
        <p style="font-family:sans-serif; font-size:14px; line-height:1.6;">
          <strong>Company:</strong> ${booking.company_name}<br/>
          <strong>Contact:</strong> ${booking.contact_person} (${booking.phone})<br/>
          <strong>Email:</strong> ${booking.email || 'Not provided'}<br/>
          <strong>Event Type:</strong> ${booking.event_type} (${booking.planning_scope})<br/>
          <strong>Preferred Date:</strong> ${booking.preferred_date} ${booking.preferred_time}<br/>
          <strong>Location:</strong> ${booking.city}${booking.venue ? ` — ${booking.venue}` : ''}<br/>
          <strong>Estimated Guests:</strong> ${booking.guest_count}<br/>
          <strong>Selected Services:</strong> ${servicesList.join(', ') || 'None specified'}
        </p>
        <p style="font-family:sans-serif; font-size:13px; color:#4D5956; background:#F6F1E9; padding:12px;">
          <strong>Notes:</strong> ${booking.notes || 'No additional notes.'}
        </p>
      </div>
    </div>
  `;

  await sendOrLogEmail({
    to: businessEmail,
    subject: businessSubject,
    text: businessText,
    html: businessHtml,
    kind: 'business_notification',
  });

  // 2. Customer confirmation email (if provided)
  if (booking.email && booking.email.includes('@')) {
    const custSubject = `Consultation Request Received (${booking.reference_code}) — Cashmere Events`;
    const custText = [
      `Dear ${booking.contact_person},`,
      ``,
      `Thank you for contacting Cashmere Events regarding ${booking.company_name}'s upcoming ${booking.event_type}.`,
      `Your reference code is ${booking.reference_code}.`,
      ``,
      `Summary:`,
      `- Preferred Date: ${booking.preferred_date} ${booking.preferred_time}`,
      `- City: ${booking.city}`,
      `- Estimated Guests: ${booking.guest_count}`,
      `- Planning Scope: ${booking.planning_scope}`,
      ``,
      `Next Steps:`,
      `1. Our executive planning team reviews your brief within 24 business hours.`,
      `2. We will reach out via phone/WhatsApp (${BRAND_CONTACT.phoneDisplay}) or email to schedule a discovery consultation.`,
      `3. Following consultation, you will receive a tailored proposal and ETB budget breakdown.`,
      ``,
      `Warm regards,`,
      `Christina Mishell & The Cashmere Events Team`,
      `${BRAND_CONTACT.phoneDisplay} | ${BRAND_CONTACT.email}`,
    ].join('\n');

    const custHtml = `
      <div style="font-family: Georgia, serif; background:#123F3C; padding:32px; color:#123F3B;">
        <div style="max-width:600px; margin:0 auto; background:#F6F1E9; padding:36px; border:1px solid #E8CCB6;">
          <p style="font-size:11px; letter-spacing:2.5px; text-transform:uppercase; color:#8A5A3C; margin:0 0 8px;">Cashmere Events · Addis Ababa</p>
          <h1 style="margin:0 0 12px; color:#123F3C; font-size:28px;">Consultation Request Confirmed</h1>
          <p style="font-family:sans-serif; font-size:14px; line-height:1.7; color:#4D5956;">
            Dear ${booking.contact_person}, thank you for considering Cashmere Events for <strong>${booking.company_name}</strong>.
            Your booking reference is <strong style="color:#123F3C;">${booking.reference_code}</strong>.
          </p>
          <div style="background:#FFFFFF; border:1px solid #CDBBA4; padding:18px; margin:20px 0; font-family:sans-serif; font-size:13px; line-height:1.7;">
            <strong>Event Format:</strong> ${booking.event_type}<br/>
            <strong>Planning Scope:</strong> ${booking.planning_scope}<br/>
            <strong>Preferred Date:</strong> ${booking.preferred_date} ${booking.preferred_time}<br/>
            <strong>City:</strong> ${booking.city}<br/>
            <strong>Estimated Guest Count:</strong> ${booking.guest_count}
          </div>
          <p style="font-family:sans-serif; font-size:13px; line-height:1.6; color:#4D5956;">
            <strong>Next Steps:</strong> Christina Mishell and our corporate production team will contact you within 24 business hours to align on objectives and prepare a tailored ETB proposal.
          </p>
          <p style="font-family:sans-serif; font-size:12px; color:#8A5A3C; margin-top:24px;">
            Direct Line / WhatsApp: ${BRAND_CONTACT.phoneDisplay} · ${BRAND_CONTACT.email}
          </p>
        </div>
      </div>
    `;

    await sendOrLogEmail({
      to: booking.email,
      subject: custSubject,
      text: custText,
      html: custHtml,
      kind: 'customer_confirmation',
    });
  }
}

export async function dispatchContactNotification(params: {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const businessEmail = process.env.BUSINESS_NOTIFICATION_EMAIL || BRAND_CONTACT.email;
  const text = `New Contact Inquiry from ${params.name} (${params.company || 'Organization not specified'})\nPhone: ${params.phone}\nEmail: ${params.email}\nSubject: ${params.subject}\n\n${params.message}`;
  await sendOrLogEmail({
    to: businessEmail,
    subject: `[Website Inquiry] ${params.subject || params.name}`,
    text,
    html: `<pre style="font-family:sans-serif; white-space:pre-wrap;">${text}</pre>`,
    kind: 'contact_notification',
  });
}
