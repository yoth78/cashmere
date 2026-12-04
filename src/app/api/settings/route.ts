import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  getServicePrices,
  getSiteStats,
  getSocialLinks,
  setSiteSetting,
} from '@/lib/db';

export async function GET() {
  return NextResponse.json({
    stats: getSiteStats(),
    servicePrices: getServicePrices(),
    socialLinks: getSocialLinks(),
  });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  if (body.stats) setSiteSetting('stats', body.stats);
  if (body.servicePrices) setSiteSetting('servicePrices', body.servicePrices);
  if (body.socialLinks) setSiteSetting('socialLinks', body.socialLinks);

  return NextResponse.json({
    stats: getSiteStats(),
    servicePrices: getServicePrices(),
    socialLinks: getSocialLinks(),
  });
}
