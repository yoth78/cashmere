import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export async function saveUploadedFile(
  folder: 'briefs' | 'portfolio',
  file: File
): Promise<{ url: string; fileName: string }> {
  const safeOriginal = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const uniqueName = `${Date.now()}-${safeOriginal}`;
  const buf = Buffer.from(await file.arrayBuffer());

  if (process.env.VERCEL !== '1') {
    try {
      const publicDir = path.join(process.cwd(), 'public', 'uploads', folder);
      fs.mkdirSync(publicDir, { recursive: true });
      fs.writeFileSync(path.join(publicDir, uniqueName), buf);
      return { url: `/uploads/${folder}/${uniqueName}`, fileName: file.name };
    } catch {
      // Fall back to tmpdir below
    }
  }

  try {
    const tmpDir = path.join(os.tmpdir(), 'cashmere-uploads', folder);
    fs.mkdirSync(tmpDir, { recursive: true });
    fs.writeFileSync(path.join(tmpDir, uniqueName), buf);
    return { url: `/api/uploads/${folder}/${uniqueName}`, fileName: file.name };
  } catch {
    return { url: '', fileName: file.name };
  }
}
