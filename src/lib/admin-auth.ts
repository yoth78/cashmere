import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

const COOKIE_NAME = 'ce_admin_session';

export function getExpectedPasscode(): string {
  return process.env.ADMIN_PASSCODE || 'cashmere2026';
}

export async function isAdminAuthenticated(req?: NextRequest): Promise<boolean> {
  const expected = getExpectedPasscode();
  if (req) {
    const headerCode = req.headers.get('x-admin-passcode');
    if (headerCode && headerCode === expected) return true;
    const cookieVal = req.cookies.get(COOKIE_NAME)?.value;
    if (cookieVal && cookieVal === expected) return true;
  }
  const cookieStore = await cookies();
  const val = cookieStore.get(COOKIE_NAME)?.value;
  return val === expected;
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
