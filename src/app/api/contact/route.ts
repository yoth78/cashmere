import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { createContactMessage, listContactMessages } from '@/lib/db';
import { dispatchContactNotification } from '@/lib/email';

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({ messages: listContactMessages() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const company = String(body.company || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const subject = String(body.subject || 'Corporate Event Inquiry').trim();
    const message = String(body.message || '').trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, phone number, and message are required.' },
        { status: 400 }
      );
    }

    const record = createContactMessage({
      name,
      company,
      email,
      phone,
      subject,
      message,
    });

    await dispatchContactNotification({
      name,
      company,
      email,
      phone,
      subject,
      message,
    });

    return NextResponse.json({ record }, { status: 201 });
  } catch (err) {
    console.error('Contact POST error:', err);
    return NextResponse.json({ error: 'Failed to submit contact form.' }, { status: 500 });
  }
}
