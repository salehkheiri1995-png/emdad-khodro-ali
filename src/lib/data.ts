import seed from "../../data/db.json";
import { getSqlite } from "./db";
import type {
  Area,
  CollectionName,
  Database,
  Faq,
  GalleryPhoto,
  Lead,
  Package,
  Post,
  Service,
  Settings,
} from "./types";

type Row = {
  collection: CollectionName;
  id: string;
  data: string;
  published: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

function parseRow<T>(row: Row): T {
  return JSON.parse(row.data) as T;
}

function isPublishable(item: { published?: boolean }): boolean {
  return item.published !== false;
}

function rowsFor(collection: CollectionName): Row[] {
  return getSqlite()
    .prepare("SELECT * FROM items WHERE collection = ? ORDER BY sort_order ASC, rowid ASC")
    .all(collection) as Row[];
}

function readSettings(): { settings: Settings; updatedAt: string } {
  const row = getSqlite()
    .prepare("SELECT data, updated_at FROM settings WHERE id = 1")
    .get() as { data: string; updated_at: string } | undefined;

  if (!row) {
    const fallback = structuredClone(seed.settings) as Settings;
    const now = new Date().toISOString();
    getSqlite()
      .prepare("INSERT INTO settings (id, data, updated_at) VALUES (1, ?, ?)")
      .run(JSON.stringify(fallback), now);
    return { settings: fallback, updatedAt: now };
  }

  return {
    settings: { ...(seed.settings as Settings), ...(JSON.parse(row.data) as Settings) },
    updatedAt: row.updated_at,
  };
}

export function getSettingsSync(): Settings {
  return readSettings().settings;
}

export async function getSettings(): Promise<Settings> {
  return getSettingsSync();
}

function getAllItems(): Database {
  const { settings } = readSettings();
  const all = getSqlite()
    .prepare("SELECT * FROM items ORDER BY sort_order ASC, rowid ASC")
    .all() as Row[];
  const grouped = new Map<CollectionName, Row[]>();
  for (const row of all) {
    const list = grouped.get(row.collection) ?? [];
    list.push(row);
    grouped.set(row.collection, list);
  }

  const read = <T>(name: CollectionName): T[] =>
    (grouped.get(name) ?? []).map((row) => parseRow<T>(row));

  return {
    settings,
    services: read<Service>("services"),
    posts: read<Post>("posts"),
    faqs: read<Faq>("faqs"),
    areas: read<Area>("areas"),
    packages: read<Package>("packages"),
    gallery: read<GalleryPhoto>("gallery"),
    leads: read<Lead>("leads"),
    payments: read<Database["payments"][number]>("payments"),
  };
}

export async function getDb(): Promise<Database> {
  return getAllItems();
}

export async function getServices(includeUnpublished = false): Promise<Service[]> {
  const items = rowsFor("services").map((row) => parseRow<Service>(row));
  return (includeUnpublished ? items : items.filter(isPublishable)).sort(
    (a, b) => a.order - b.order,
  );
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((item) => item.slug === slug);
}

export async function getPosts(includeUnpublished = false): Promise<Post[]> {
  const items = rowsFor("posts").map((row) => parseRow<Post>(row));
  const today = new Date().toISOString().slice(0, 10);
  const visible = includeUnpublished
    ? items
    : items.filter((item) => isPublishable(item) && item.date <= today);
  return visible.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((item) => item.slug === slug);
}

export async function getFaqs(): Promise<Faq[]> {
  return rowsFor("faqs")
    .map((row) => parseRow<Faq>(row))
    .filter(isPublishable)
    .sort((a, b) => a.order - b.order);
}

export async function getAreas(includeUnpublished = false): Promise<Area[]> {
  return getAreasSync(includeUnpublished);
}

export function getAreasSync(includeUnpublished = false): Area[] {
  const items = rowsFor("areas").map((row) => parseRow<Area>(row));
  return includeUnpublished ? items : items.filter(isPublishable);
}

export async function getAreaBySlug(slug: string): Promise<Area | undefined> {
  return (await getAreas()).find((item) => item.slug === slug);
}

export async function getPackages(): Promise<Package[]> {
  return rowsFor("packages").map((row) => parseRow<Package>(row)).filter(isPublishable);
}

export async function getGallery(includeUnpublished = false): Promise<GalleryPhoto[]> {
  const items = rowsFor("gallery").map((row) => parseRow<GalleryPhoto>(row));
  return (includeUnpublished ? items : items.filter(isPublishable)).sort(
    (a, b) => a.order - b.order,
  );
}

export async function getLeads(): Promise<Lead[]> {
  return rowsFor("leads")
    .map((row) => parseRow<Lead>(row))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getCollection<T>(
  name: CollectionName,
  includeUnpublished = false,
): Promise<T[]> {
  const items = rowsFor(name).map((row) => parseRow<T>(row));
  const visible = includeUnpublished
    ? items
    : (items as Array<T & { published?: boolean }>).filter(isPublishable);
  return visible as T[];
}

export async function insertItem<T extends { id: string }>(
  name: CollectionName,
  item: T,
): Promise<T> {
  const now = new Date().toISOString();
  const record = { ...item, updatedAt: now } as T & { updatedAt: string };
  const data = record as unknown as Record<string, unknown>;

  getSqlite()
    .prepare(
      `INSERT INTO items (collection, id, data, published, sort_order, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      name,
      item.id,
      JSON.stringify(record),
      data.published === false ? 0 : 1,
      Number(data.order ?? 0),
      String(data.createdAt ?? data.date ?? now),
      now,
    );

  return record;
}

export async function patchItem(
  name: CollectionName,
  id: string,
  patch: Record<string, unknown>,
): Promise<Record<string, unknown> | undefined> {
  const db = getSqlite();
  const row = db
    .prepare("SELECT * FROM items WHERE collection = ? AND id = ?")
    .get(name, id) as Row | undefined;
  if (!row) return undefined;

  const current = parseRow<Record<string, unknown>>(row);
  const next: Record<string, unknown> = {
    ...current,
    ...patch,
    id,
    updatedAt: new Date().toISOString(),
  };

  db.prepare(
    `UPDATE items
     SET data = ?, published = ?, sort_order = ?, created_at = ?, updated_at = ?
     WHERE collection = ? AND id = ?`,
  ).run(
    JSON.stringify(next),
    next.published === false ? 0 : 1,
    Number(next.order ?? 0),
    String(next.createdAt ?? next.date ?? row.created_at),
    String(next.updatedAt),
    name,
    id,
  );

  return next;
}

export async function removeItem(name: CollectionName, id: string): Promise<boolean> {
  const result = getSqlite()
    .prepare("DELETE FROM items WHERE collection = ? AND id = ?")
    .run(name, id);
  return result.changes > 0;
}

export async function updateSettings(patch: Partial<Settings>): Promise<Settings> {
  const current = getSettingsSync();
  const next: Settings = { ...current, ...patch };
  const now = new Date().toISOString();

  getSqlite()
    .prepare(
      `INSERT INTO settings (id, data, updated_at) VALUES (1, ?, ?)
       ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
    )
    .run(JSON.stringify(next), now);

  return next;
}

export { seed };
