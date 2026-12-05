import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import {
  BRAND_CONTACT,
  CORE_SERVICES,
  DEFAULT_STATS,
  PortfolioItem,
  SEED_PORTFOLIO,
  SiteStats,
} from './data';

export type BookingStatus = 'New' | 'Contacted' | 'Confirmed' | 'Completed';

export interface BookingRecord {
  id: number;
  reference_code: string;
  event_type: string;
  planning_scope: string;
  package_tier: string;
  preferred_date: string;
  preferred_time: string;
  city: string;
  venue: string;
  guest_count: number;
  services_json: string;
  estimated_budget_etb: number;
  brief_file_url: string;
  brief_file_name: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  notes: string;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
}

export interface BookingNoteRecord {
  id: number;
  booking_id: number;
  author: string;
  note: string;
  created_at: string;
}

export interface ContactMessageRecord {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export interface EmailLogRecord {
  id: number;
  recipient: string;
  subject: string;
  kind: string;
  body_preview: string;
  delivery_status: string;
  created_at: string;
}

export interface SocialLinksSettings {
  instagram: string;
  tiktok: string;
  linkedin: string;
  featuredInstagramPostUrl: string;
  featuredTikTokPostUrl: string;
}

interface SqliteStatement {
  run: (...args: unknown[]) => { lastInsertRowid?: number | bigint };
  get: (...args: unknown[]) => Record<string, unknown> | undefined;
  all: (...args: unknown[]) => Array<Record<string, unknown>>;
}

interface SqliteDatabaseLike {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

interface JsonStoreState {
  nextBookingId: number;
  nextNoteId: number;
  nextContactId: number;
  nextEmailId: number;
  bookings: BookingRecord[];
  bookingNotes: BookingNoteRecord[];
  contactMessages: ContactMessageRecord[];
  emailLogs: EmailLogRecord[];
  portfolioItems: PortfolioItem[];
  siteSettings: Record<string, unknown>;
}

let sqliteDb: SqliteDatabaseLike | null = null;
let jsonStoreCache: JsonStoreState | null = null;
let storageMode: 'uninitialized' | 'sqlite' | 'json' = 'uninitialized';

function getWritableDataDir(): string {
  const localDir = path.join(process.cwd(), 'data');
  if (process.env.VERCEL !== '1') {
    try {
      fs.mkdirSync(localDir, { recursive: true });
      fs.accessSync(localDir, fs.constants.W_OK);
      return localDir;
    } catch {
      // Fall through to tmpdir if read-only
    }
  }
  const tmpDir = path.join(os.tmpdir(), 'cashmere-data');
  try {
    fs.mkdirSync(tmpDir, { recursive: true });
  } catch {
    // Best-effort
  }
  return tmpDir;
}

function defaultServicePrices(): Record<string, string> {
  const prices: Record<string, string> = {};
  CORE_SERVICES.forEach((s) => {
    prices[s.id] = s.defaultPriceRange;
  });
  return prices;
}

function defaultSocialLinks(): SocialLinksSettings {
  return {
    instagram: BRAND_CONTACT.instagram,
    tiktok: BRAND_CONTACT.tiktok,
    linkedin: BRAND_CONTACT.linkedin,
    featuredInstagramPostUrl: '',
    featuredTikTokPostUrl: '',
  };
}

function loadSqliteConstructor(): (new (dbPath: string) => SqliteDatabaseLike) | null {
  try {
    const getBuiltin = (process as unknown as { getBuiltinModule?: (id: string) => unknown })
      .getBuiltinModule;
    if (typeof getBuiltin === 'function') {
      const mod = getBuiltin('node:sqlite') as { DatabaseSync?: new (p: string) => SqliteDatabaseLike } | undefined;
      if (mod?.DatabaseSync) return mod.DatabaseSync;
    }
  } catch {
    // ignore
  }
  try {
    const req = createRequire(import.meta.url);
    const mod = req('node:sqlite') as { DatabaseSync?: new (p: string) => SqliteDatabaseLike };
    if (mod?.DatabaseSync) return mod.DatabaseSync;
  } catch {
    // node:sqlite unavailable in this runtime (e.g., Vercel Node 20/22)
  }
  return null;
}

function createInitialJsonState(): JsonStoreState {
  return {
    nextBookingId: 1,
    nextNoteId: 1,
    nextContactId: 1,
    nextEmailId: 1,
    bookings: [],
    bookingNotes: [],
    contactMessages: [],
    emailLogs: [],
    portfolioItems: [...SEED_PORTFOLIO],
    siteSettings: {
      stats: DEFAULT_STATS,
      servicePrices: defaultServicePrices(),
      socialLinks: defaultSocialLinks(),
    },
  };
}

function getJsonStorePath(): string {
  return path.join(getWritableDataDir(), 'store.json');
}

function readJsonStore(): JsonStoreState {
  if (jsonStoreCache) return jsonStoreCache;
  const storePath = getJsonStorePath();
  try {
    if (fs.existsSync(storePath)) {
      const parsed = JSON.parse(fs.readFileSync(storePath, 'utf-8')) as JsonStoreState;
      jsonStoreCache = parsed;
      return jsonStoreCache;
    }
  } catch {
    // Fall back to fresh seeded state
  }
  jsonStoreCache = createInitialJsonState();
  writeJsonStore(jsonStoreCache);
  return jsonStoreCache;
}

function writeJsonStore(state: JsonStoreState) {
  jsonStoreCache = state;
  try {
    fs.writeFileSync(getJsonStorePath(), JSON.stringify(state, null, 2), 'utf-8');
  } catch {
    // In-memory cache remains active if filesystem is unavailable
  }
}

function ensureInitialized(): 'sqlite' | 'json' {
  if (storageMode !== 'uninitialized') return storageMode;

  const DatabaseSync = loadSqliteConstructor();
  if (DatabaseSync) {
    try {
      const dataDir = getWritableDataDir();
      const dbPath = path.join(dataDir, 'cashmere.db');
      const db = new DatabaseSync(dbPath);
      db.exec('PRAGMA journal_mode = WAL;');
      db.exec('PRAGMA foreign_keys = ON;');

      db.exec(`
        CREATE TABLE IF NOT EXISTS bookings (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          reference_code TEXT NOT NULL UNIQUE,
          event_type TEXT NOT NULL,
          planning_scope TEXT NOT NULL,
          package_tier TEXT NOT NULL DEFAULT '',
          preferred_date TEXT NOT NULL,
          preferred_time TEXT NOT NULL DEFAULT '',
          city TEXT NOT NULL DEFAULT 'Addis Ababa',
          venue TEXT NOT NULL DEFAULT '',
          guest_count INTEGER NOT NULL DEFAULT 50,
          services_json TEXT NOT NULL DEFAULT '[]',
          estimated_budget_etb INTEGER NOT NULL DEFAULT 0,
          brief_file_url TEXT NOT NULL DEFAULT '',
          brief_file_name TEXT NOT NULL DEFAULT '',
          company_name TEXT NOT NULL,
          contact_person TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL DEFAULT '',
          notes TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'New',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS booking_notes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          booking_id INTEGER NOT NULL,
          author TEXT NOT NULL DEFAULT 'Admin',
          note TEXT NOT NULL,
          created_at TEXT NOT NULL,
          FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS contact_messages (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          company TEXT NOT NULL DEFAULT '',
          email TEXT NOT NULL DEFAULT '',
          phone TEXT NOT NULL,
          subject TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'New',
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS email_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipient TEXT NOT NULL,
          subject TEXT NOT NULL,
          kind TEXT NOT NULL,
          body_preview TEXT NOT NULL,
          delivery_status TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS portfolio_items (
          id TEXT PRIMARY KEY,
          slug TEXT NOT NULL UNIQUE,
          title TEXT NOT NULL,
          category TEXT NOT NULL,
          client TEXT NOT NULL,
          venue TEXT NOT NULL,
          city TEXT NOT NULL,
          date_label TEXT NOT NULL,
          cover_image TEXT NOT NULL,
          gallery_json TEXT NOT NULL,
          overview TEXT NOT NULL,
          objectives_json TEXT NOT NULL,
          outcomes_json TEXT NOT NULL,
          instagram_url TEXT NOT NULL DEFAULT '',
          tiktok_url TEXT NOT NULL DEFAULT '',
          video_label TEXT NOT NULL DEFAULT '',
          sort_order INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS site_settings (
          key TEXT PRIMARY KEY,
          value_json TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );
      `);

      const countRow = db.prepare('SELECT COUNT(*) as cnt FROM portfolio_items').get() as {
        cnt: number;
      };
      if (countRow.cnt === 0) {
        const insertPort = db.prepare(`
          INSERT INTO portfolio_items (
            id, slug, title, category, client, venue, city, date_label,
            cover_image, gallery_json, overview, objectives_json, outcomes_json,
            instagram_url, tiktok_url, video_label, sort_order, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        const now = new Date().toISOString();
        SEED_PORTFOLIO.forEach((item, idx) => {
          insertPort.run(
            item.id,
            item.slug,
            item.title,
            item.category,
            item.client,
            item.venue,
            item.city,
            item.dateLabel,
            item.coverImage,
            JSON.stringify(item.gallery),
            item.overview,
            JSON.stringify(item.objectives),
            JSON.stringify(item.outcomes),
            item.instagramUrl || '',
            item.tiktokUrl || '',
            item.videoLabel || '',
            idx + 1,
            now
          );
        });
      }

      seedSqliteSettingIfMissing(db, 'stats', DEFAULT_STATS);
      seedSqliteSettingIfMissing(db, 'servicePrices', defaultServicePrices());
      seedSqliteSettingIfMissing(db, 'socialLinks', defaultSocialLinks());

      sqliteDb = db;
      storageMode = 'sqlite';
      return 'sqlite';
    } catch {
      // Fall back to JSON store
    }
  }

  readJsonStore();
  storageMode = 'json';
  return 'json';
}

function seedSqliteSettingIfMissing(db: SqliteDatabaseLike, key: string, value: unknown) {
  const row = db.prepare('SELECT key FROM site_settings WHERE key = ?').get(key);
  if (!row) {
    db.prepare('INSERT INTO site_settings (key, value_json, updated_at) VALUES (?, ?, ?)').run(
      key,
      JSON.stringify(value),
      new Date().toISOString()
    );
  }
}

export function getSiteSetting<T>(key: string, fallback: T): T {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    const row = sqliteDb.prepare('SELECT value_json FROM site_settings WHERE key = ?').get(key) as
      | { value_json: string }
      | undefined;
    if (!row) return fallback;
    try {
      return JSON.parse(row.value_json) as T;
    } catch {
      return fallback;
    }
  }
  const store = readJsonStore();
  return (key in store.siteSettings ? store.siteSettings[key] : fallback) as T;
}

export function setSiteSetting(key: string, value: unknown) {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    sqliteDb
      .prepare(
        `INSERT INTO site_settings (key, value_json, updated_at)
         VALUES (?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
      )
      .run(key, JSON.stringify(value), new Date().toISOString());
    return;
  }
  const store = readJsonStore();
  store.siteSettings[key] = value;
  writeJsonStore(store);
}

export function getSiteStats(): SiteStats {
  return getSiteSetting<SiteStats>('stats', DEFAULT_STATS);
}

export function getServicePrices(): Record<string, string> {
  return getSiteSetting<Record<string, string>>('servicePrices', defaultServicePrices());
}

export function getSocialLinks(): SocialLinksSettings {
  return getSiteSetting<SocialLinksSettings>('socialLinks', defaultSocialLinks());
}

export function listPortfolioItems(): PortfolioItem[] {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    const rows = sqliteDb
      .prepare('SELECT * FROM portfolio_items ORDER BY sort_order ASC, created_at DESC')
      .all();

    return rows.map((r) => ({
      id: String(r.id),
      slug: String(r.slug),
      title: String(r.title),
      category: String(r.category) as PortfolioItem['category'],
      client: String(r.client),
      venue: String(r.venue),
      city: String(r.city),
      dateLabel: String(r.date_label),
      coverImage: String(r.cover_image),
      gallery: JSON.parse(String(r.gallery_json || '[]')),
      overview: String(r.overview),
      objectives: JSON.parse(String(r.objectives_json || '[]')),
      outcomes: JSON.parse(String(r.outcomes_json || '[]')),
      instagramUrl: String(r.instagram_url || ''),
      tiktokUrl: String(r.tiktok_url || ''),
      videoLabel: String(r.video_label || ''),
    }));
  }
  return readJsonStore().portfolioItems;
}

export function getPortfolioBySlug(slug: string): PortfolioItem | null {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    const r = sqliteDb.prepare('SELECT * FROM portfolio_items WHERE slug = ?').get(slug);
    if (!r) return null;
    return {
      id: String(r.id),
      slug: String(r.slug),
      title: String(r.title),
      category: String(r.category) as PortfolioItem['category'],
      client: String(r.client),
      venue: String(r.venue),
      city: String(r.city),
      dateLabel: String(r.date_label),
      coverImage: String(r.cover_image),
      gallery: JSON.parse(String(r.gallery_json || '[]')),
      overview: String(r.overview),
      objectives: JSON.parse(String(r.objectives_json || '[]')),
      outcomes: JSON.parse(String(r.outcomes_json || '[]')),
      instagramUrl: String(r.instagram_url || ''),
      tiktokUrl: String(r.tiktok_url || ''),
      videoLabel: String(r.video_label || ''),
    };
  }
  return readJsonStore().portfolioItems.find((item) => item.slug === slug) || null;
}

export function upsertPortfolioItem(item: PortfolioItem) {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    const now = new Date().toISOString();
    sqliteDb
      .prepare(
        `INSERT INTO portfolio_items (
          id, slug, title, category, client, venue, city, date_label,
          cover_image, gallery_json, overview, objectives_json, outcomes_json,
          instagram_url, tiktok_url, video_label, sort_order, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          title = excluded.title,
          category = excluded.category,
          client = excluded.client,
          venue = excluded.venue,
          city = excluded.city,
          date_label = excluded.date_label,
          cover_image = excluded.cover_image,
          gallery_json = excluded.gallery_json,
          overview = excluded.overview,
          objectives_json = excluded.objectives_json,
          outcomes_json = excluded.outcomes_json,
          instagram_url = excluded.instagram_url,
          tiktok_url = excluded.tiktok_url,
          video_label = excluded.video_label`
      )
      .run(
        item.id,
        item.slug,
        item.title,
        item.category,
        item.client,
        item.venue,
        item.city,
        item.dateLabel,
        item.coverImage,
        JSON.stringify(item.gallery),
        item.overview,
        JSON.stringify(item.objectives),
        JSON.stringify(item.outcomes),
        item.instagramUrl || '',
        item.tiktokUrl || '',
        item.videoLabel || '',
        0,
        now
      );
    return;
  }

  const store = readJsonStore();
  const idx = store.portfolioItems.findIndex((p) => p.id === item.id);
  if (idx >= 0) {
    store.portfolioItems[idx] = item;
  } else {
    store.portfolioItems.unshift(item);
  }
  writeJsonStore(store);
}

export function createBooking(input: {
  eventType: string;
  planningScope: string;
  packageTier?: string;
  preferredDate: string;
  preferredTime?: string;
  city: string;
  venue?: string;
  guestCount: number;
  services: string[];
  estimatedBudgetEtb?: number;
  briefFileUrl?: string;
  briefFileName?: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email?: string;
  notes?: string;
}): BookingRecord {
  const mode = ensureInitialized();
  const now = new Date().toISOString();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  const datePart = now.slice(2, 10).replace(/-/g, '');
  const referenceCode = `CE-${datePart}-${rand}`;

  if (mode === 'sqlite' && sqliteDb) {
    const result = sqliteDb
      .prepare(
        `INSERT INTO bookings (
          reference_code, event_type, planning_scope, package_tier,
          preferred_date, preferred_time, city, venue, guest_count,
          services_json, estimated_budget_etb, brief_file_url, brief_file_name,
          company_name, contact_person, phone, email, notes, status,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`
      )
      .run(
        referenceCode,
        input.eventType,
        input.planningScope,
        input.packageTier || '',
        input.preferredDate,
        input.preferredTime || '',
        input.city || 'Addis Ababa',
        input.venue || '',
        input.guestCount || 50,
        JSON.stringify(input.services || []),
        input.estimatedBudgetEtb || 0,
        input.briefFileUrl || '',
        input.briefFileName || '',
        input.companyName,
        input.contactPerson,
        input.phone,
        input.email || '',
        input.notes || '',
        now,
        now
      );

    return sqliteDb
      .prepare('SELECT * FROM bookings WHERE id = ?')
      .get(Number(result.lastInsertRowid)) as unknown as BookingRecord;
  }

  const store = readJsonStore();
  const record: BookingRecord = {
    id: store.nextBookingId++,
    reference_code: referenceCode,
    event_type: input.eventType,
    planning_scope: input.planningScope,
    package_tier: input.packageTier || '',
    preferred_date: input.preferredDate,
    preferred_time: input.preferredTime || '',
    city: input.city || 'Addis Ababa',
    venue: input.venue || '',
    guest_count: input.guestCount || 50,
    services_json: JSON.stringify(input.services || []),
    estimated_budget_etb: input.estimatedBudgetEtb || 0,
    brief_file_url: input.briefFileUrl || '',
    brief_file_name: input.briefFileName || '',
    company_name: input.companyName,
    contact_person: input.contactPerson,
    phone: input.phone,
    email: input.email || '',
    notes: input.notes || '',
    status: 'New',
    created_at: now,
    updated_at: now,
  };
  store.bookings.unshift(record);
  writeJsonStore(store);
  return record;
}

export function listBookingsWithNotes(): Array<BookingRecord & { internalNotes: BookingNoteRecord[] }> {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    const bookings = sqliteDb
      .prepare('SELECT * FROM bookings ORDER BY created_at DESC')
      .all() as unknown as BookingRecord[];
    const notes = sqliteDb
      .prepare('SELECT * FROM booking_notes ORDER BY created_at DESC')
      .all() as unknown as BookingNoteRecord[];

    const notesByBooking = new Map<number, BookingNoteRecord[]>();
    for (const n of notes) {
      const arr = notesByBooking.get(n.booking_id) || [];
      arr.push(n);
      notesByBooking.set(n.booking_id, arr);
    }

    return bookings.map((b) => ({
      ...b,
      internalNotes: notesByBooking.get(b.id) || [],
    }));
  }

  const store = readJsonStore();
  return store.bookings.map((b) => ({
    ...b,
    internalNotes: store.bookingNotes.filter((n) => n.booking_id === b.id),
  }));
}

export function updateBookingStatus(id: number, status: BookingStatus): BookingRecord | null {
  const mode = ensureInitialized();
  const now = new Date().toISOString();
  if (mode === 'sqlite' && sqliteDb) {
    sqliteDb.prepare('UPDATE bookings SET status = ?, updated_at = ? WHERE id = ?').run(status, now, id);
    const row = sqliteDb.prepare('SELECT * FROM bookings WHERE id = ?').get(id) as
      | BookingRecord
      | undefined;
    return row || null;
  }

  const store = readJsonStore();
  const booking = store.bookings.find((b) => b.id === id);
  if (!booking) return null;
  booking.status = status;
  booking.updated_at = now;
  writeJsonStore(store);
  return booking;
}

export function addBookingInternalNote(
  bookingId: number,
  note: string,
  author = 'Christina Mishell (Admin)'
): BookingNoteRecord {
  const mode = ensureInitialized();
  const now = new Date().toISOString();
  if (mode === 'sqlite' && sqliteDb) {
    const res = sqliteDb
      .prepare('INSERT INTO booking_notes (booking_id, author, note, created_at) VALUES (?, ?, ?, ?)')
      .run(bookingId, author, note, now);
    return sqliteDb
      .prepare('SELECT * FROM booking_notes WHERE id = ?')
      .get(Number(res.lastInsertRowid)) as unknown as BookingNoteRecord;
  }

  const store = readJsonStore();
  const record: BookingNoteRecord = {
    id: store.nextNoteId++,
    booking_id: bookingId,
    author,
    note,
    created_at: now,
  };
  store.bookingNotes.unshift(record);
  writeJsonStore(store);
  return record;
}

export function createContactMessage(input: {
  name: string;
  company?: string;
  email?: string;
  phone: string;
  subject?: string;
  message: string;
}): ContactMessageRecord {
  const mode = ensureInitialized();
  const now = new Date().toISOString();
  if (mode === 'sqlite' && sqliteDb) {
    const res = sqliteDb
      .prepare(
        `INSERT INTO contact_messages (name, company, email, phone, subject, message, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, 'New', ?)`
      )
      .run(
        input.name,
        input.company || '',
        input.email || '',
        input.phone,
        input.subject || 'Corporate Inquiry',
        input.message,
        now
      );
    return sqliteDb
      .prepare('SELECT * FROM contact_messages WHERE id = ?')
      .get(Number(res.lastInsertRowid)) as unknown as ContactMessageRecord;
  }

  const store = readJsonStore();
  const record: ContactMessageRecord = {
    id: store.nextContactId++,
    name: input.name,
    company: input.company || '',
    email: input.email || '',
    phone: input.phone,
    subject: input.subject || 'Corporate Inquiry',
    message: input.message,
    status: 'New',
    created_at: now,
  };
  store.contactMessages.unshift(record);
  writeJsonStore(store);
  return record;
}

export function listContactMessages(): ContactMessageRecord[] {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    return sqliteDb
      .prepare('SELECT * FROM contact_messages ORDER BY created_at DESC')
      .all() as unknown as ContactMessageRecord[];
  }
  return readJsonStore().contactMessages;
}

export function logEmailDispatch(input: {
  recipient: string;
  subject: string;
  kind: string;
  bodyPreview: string;
  deliveryStatus: string;
}) {
  const mode = ensureInitialized();
  const now = new Date().toISOString();
  if (mode === 'sqlite' && sqliteDb) {
    sqliteDb
      .prepare(
        `INSERT INTO email_logs (recipient, subject, kind, body_preview, delivery_status, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(input.recipient, input.subject, input.kind, input.bodyPreview, input.deliveryStatus, now);
    return;
  }

  const store = readJsonStore();
  store.emailLogs.unshift({
    id: store.nextEmailId++,
    recipient: input.recipient,
    subject: input.subject,
    kind: input.kind,
    body_preview: input.bodyPreview,
    delivery_status: input.deliveryStatus,
    created_at: now,
  });
  store.emailLogs = store.emailLogs.slice(0, 50);
  writeJsonStore(store);
}

export function listEmailLogs(): EmailLogRecord[] {
  const mode = ensureInitialized();
  if (mode === 'sqlite' && sqliteDb) {
    return sqliteDb
      .prepare('SELECT * FROM email_logs ORDER BY created_at DESC LIMIT 50')
      .all() as unknown as EmailLogRecord[];
  }
  return readJsonStore().emailLogs;
}
