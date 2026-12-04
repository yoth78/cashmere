import { NextRequest, NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  getExpectedPasscode,
  isAdminAuthenticated,
} from '@/lib/admin-auth';
import { listEmailLogs } from '@/lib/db';

export async function GET(req: NextRequest) {
  const authed = await isAdminAuthenticated(req);
  if (!authed) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    emailLogs: listEmailLogs(),
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const passcode = String(body.passcode || '');
  if (passcode !== getExpectedPasscode()) {
    return NextResponse.json({ error: 'Invalid passcode' }, { status: 401 });
  }
  const res = NextResponse.json({ authenticated: true });
  res.cookies.set(ADMIN_COOKIE_NAME, passcode, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
