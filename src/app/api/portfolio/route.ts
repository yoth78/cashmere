import fs from 'node:fs';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { listPortfolioItems, upsertPortfolioItem } from '@/lib/db';
import { PortfolioItem } from '@/lib/data';

export async function GET() {
  return NextResponse.json({ items: listPortfolioItems() });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      const id = String(form.get('id') || `case-${Date.now()}`).trim();
      const title = String(form.get('title') || '').trim();
      const slug =
        String(form.get('slug') || '').trim() ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
      const category = String(form.get('category') || 'Launch Events') as PortfolioItem['category'];
      const client = String(form.get('client') || '').trim();
      const venue = String(form.get('venue') || '').trim();
      const city = String(form.get('city') || 'Addis Ababa').trim();
      const dateLabel = String(form.get('dateLabel') || 'Corporate Event').trim();
      const overview = String(form.get('overview') || '').trim();
      const instagramUrl = String(form.get('instagramUrl') || '').trim();
      const tiktokUrl = String(form.get('tiktokUrl') || '').trim();
      const videoLabel = String(form.get('videoLabel') || '').trim();
      let coverImage = String(
        form.get('coverImage') || '/images/brand/events/jetour-vehicle-unveil.jpg'
      ).trim();

      const file = form.get('mediaFile');
      if (file && file instanceof File && file.size > 0) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'portfolio');
        fs.mkdirSync(uploadDir, { recursive: true });
        const unique = `${Date.now()}-${safeName}`;
        fs.writeFileSync(path.join(uploadDir, unique), Buffer.from(await file.arrayBuffer()));
        coverImage = `/uploads/portfolio/${unique}`;
      }

      const item: PortfolioItem = {
        id,
        slug,
        title,
        category,
        client,
        venue,
        city,
        dateLabel,
        coverImage,
        gallery: [coverImage],
        overview,
        objectives: String(form.get('objectives') || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        outcomes: String(form.get('outcomes') || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        instagramUrl,
        tiktokUrl,
        videoLabel,
      };
      upsertPortfolioItem(item);
      return NextResponse.json({ item }, { status: 201 });
    }

    const body = await req.json();
    upsertPortfolioItem(body as PortfolioItem);
    return NextResponse.json({ item: body }, { status: 201 });
  } catch (err) {
    console.error('Portfolio POST error:', err);
    return NextResponse.json({ error: 'Unable to save portfolio item.' }, { status: 500 });
  }
}
