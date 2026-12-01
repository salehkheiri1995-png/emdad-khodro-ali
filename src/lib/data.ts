import { promises as fs } from "node:fs";
import path from "node:path";
import seed from "../../data/db.json";
import type {
  Area,
  CollectionName,
  Database,
  Faq,
  Lead,
  Package,
  Post,
  Service,
  Settings,
} from "./types";

const DB_PATH = path.join(process.cwd(), "data", "db.json");
let queue: Promise<unknown> = Promise.resolve();

function withLock<T>(task: () => Promise<T>): Promise<T> {
  const result = queue.then(task, task);
  queue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function readFile(): Promise<Database> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    return JSON.parse(raw) as Database;
  } catch {
    const fallback = structuredClone(seed) as Database;
    await persist(fallback);
    return fallback;
  }
}

async function persist(db: Database): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  const temp = `${DB_PATH}.${process.pid}.tmp`;
  await fs.writeFile(temp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(temp, DB_PATH);
}

export function getDb(): Promise<Database> {
  return withLock(() => readFile());
}

function isPublishable(item: { published?: boolean }): boolean {
  return item.published !== false;
}

export async function getSettings(): Promise<Settings> {
  return (await getDb()).settings;
}

export async function getServices(includeUnpublished = false): Promise<Service[]> {
  const items = (await getDb()).services;
  return (includeUnpublished ? items : items.filter(isPublishable)).sort(
    (a, b) => a.order - b.order,
  );
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return (await getServices()).find((item) => item.slug === slug);
}

export async function getPosts(includeUnpublished = false): Promise<Post[]> {
  const items = (await getDb()).posts;
  return (includeUnpublished ? items : items.filter(isPublishable)).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((item) => item.slug === slug);
}

export async function getFaqs(): Promise<Faq[]> {
  return (await getDb()).faqs.filter(isPublishable).sort((a, b) => a.order - b.order);
}

export async function getAreas(includeUnpublished = false): Promise<Area[]> {
  const items = (await getDb()).areas;
  return (includeUnpublished ? items : items.filter(isPublishable));
}

export async function getAreaBySlug(slug: string): Promise<Area | undefined> {
  return (await getAreas()).find((item) => item.slug === slug);
}

export async function getPackages(): Promise<Package[]> {
  return (await getDb()).packages.filter(isPublishable);
}

export async function getLeads(): Promise<Lead[]> {
  return (await getDb()).leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getCollection<T>(
  name: CollectionName,
  includeUnpublished = false,
): Promise<T[]> {
  const items = (await getDb())[name] as unknown as Array<T & { published?: boolean }>;
  const visible = includeUnpublished ? items : items.filter(isPublishable);
  return visible as T[];
}

export async function insertItem<T extends { id: string }>(
  name: CollectionName,
  item: T,
): Promise<T> {
  return withLock(async () => {
    const db = await readFile();
    (db[name] as unknown as T[]).unshift(item);
    await persist(db);
    return item;
  });
}

export async function patchItem(
  name: CollectionName,
  id: string,
  patch: Record<string, unknown>,
): Promise<Record<string, unknown> | undefined> {
  return withLock(async () => {
    const db = await readFile();
    const list = db[name] as unknown as Array<Record<string, unknown>>;
    const index = list.findIndex((item) => item.id === id);
    if (index < 0) return undefined;
    list[index] = { ...list[index], ...patch, id };
    await persist(db);
    return list[index];
  });
}

export async function removeItem(name: CollectionName, id: string): Promise<boolean> {
  return withLock(async () => {
    const db = await readFile();
    const list = db[name] as unknown as Array<{ id: string }>;
    const next = list.filter((item) => item.id !== id);
    if (next.length === list.length) return false;
    (db as unknown as Record<string, unknown>)[name] = next;
    await persist(db);
    return true;
  });
}

export async function updateSettings(patch: Partial<Settings>): Promise<Settings> {
  return withLock(async () => {
    const db = await readFile();
    db.settings = { ...db.settings, ...patch };
    await persist(db);
    return db.settings;
  });
}
