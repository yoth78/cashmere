import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

const MIME_MAP: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ folder: string; filename: string }> }
) {
  const { folder, filename } = await context.params;
  if (folder !== 'briefs' && folder !== 'portfolio') {
    return NextResponse.json({ error: 'Invalid folder' }, { status: 400 });
  }
  const safeFile = path.basename(filename);
  const filePath = path.join(os.tmpdir(), 'cashmere-uploads', folder, safeFile);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }

  const ext = path.extname(safeFile).toLowerCase();
  const contentType = MIME_MAP[ext] || 'application/octet-stream';
  const data = fs.readFileSync(filePath);

  return new NextResponse(data, {
    headers: {
      'Content-Type': contentType,
      'Content-Disposition': `inline; filename="${safeFile}"`,
    },
  });
}
