import { mkdirSync, promises as fs } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import seed from "../../data/db.json";
import type { CollectionName, Database as DatabaseShape } from "./types";

const DEFAULT_DB_PATH = path.join(process.cwd(), "data", "app.db");
const SEED_VERSION = "1";

let client: Database.Database | null = null;

export function getDbPath(): string {
  const configured = process.env.DB_PATH?.trim();
  if (!configured) return DEFAULT_DB_PATH;
  return path.isAbsolute(configured) ? configured : path.join(process.cwd(), configured);
}

export function getUploadDir(): string {
  const configured = process.env.UPLOAD_DIR?.trim();
  if (configured) {
    return path.isAbsolute(configured) ? configured : path.join(process.cwd(), configured);
  }
  return path.join(path.dirname(getDbPath()), "uploads");
}

function createSchema(db: Database.Database) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS items (
      collection TEXT NOT NULL,
      id TEXT NOT NULL,
      data TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order REAL NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT '',
      PRIMARY KEY (collection, id)
    );

    CREATE INDEX IF NOT EXISTS idx_items_collection_order
      ON items (collection, sort_order, created_at);

    CREATE TABLE IF NOT EXISTS rate_limits (
      key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}

function seedIfNeeded(db: Database.Database) {
  const seeded = db.prepare("SELECT value FROM meta WHERE key = ?").get("seed_version") as
    | { value: string }
    | undefined;
  if (seeded?.value === SEED_VERSION) return;

  const seedData = seed as unknown as DatabaseShape;
  const now = new Date().toISOString();

  const insertSettings = db.prepare(
    "INSERT INTO settings (id, data, updated_at) VALUES (1, ?, ?) ON CONFLICT(id) DO NOTHING",
  );
  const insertItem = db.prepare(
    `INSERT INTO items (collection, id, data, published, sort_order, created_at, updated_at)
     VALUES (@collection, @id, @data, @published, @sort_order, @created_at, @updated_at)
     ON CONFLICT(collection, id) DO NOTHING`,
  );

  const seedAll = db.transaction(() => {
    insertSettings.run(JSON.stringify(seedData.settings), now);

    const collections: CollectionName[] = [
      "services",
      "posts",
      "faqs",
      "areas",
      "packages",
      "leads",
      "payments",
    ];

    for (const collection of collections) {
      const list = (seedData[collection] ?? []) as unknown as Array<Record<string, unknown>>;
      for (const item of list) {
        if (!item || typeof item.id !== "string") continue;
        insertItem.run({
          collection,
          id: item.id,
          data: JSON.stringify(item),
          published: item.published === false ? 0 : 1,
          sort_order: Number(item.order ?? 0),
          created_at: String(item.createdAt ?? item.date ?? ""),
          updated_at: String(item.updatedAt ?? now),
        });
      }
    }

    db.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)").run(
      "seed_version",
      SEED_VERSION,
    );
  });

  seedAll();
}

export function getSqlite(): Database.Database {
  if (client) return client;

  const dbPath = getDbPath();
  // better-sqlite3 needs the directory to exist before opening the file.
  mkdirSync(path.dirname(dbPath), { recursive: true });
  mkdirSync(getUploadDir(), { recursive: true });

  const db = new Database(dbPath);
  createSchema(db);
  seedIfNeeded(db);
  client = db;
  return db;
}

export async function backupDatabase(destination?: string): Promise<string> {
  const db = getSqlite();
  const target =
    destination ||
    path.join(
      path.dirname(getDbPath()),
      "backups",
      `app-${new Date().toISOString().replace(/[:.]/g, "-")}.db`,
    );
  await fs.mkdir(path.dirname(target), { recursive: true });
  await db.backup(target);
  return target;
}

export function closeDatabase(): void {
  if (client) {
    client.close();
    client = null;
  }
}
