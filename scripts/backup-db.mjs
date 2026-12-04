import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

const dbPath = process.env.DB_PATH || path.join(process.cwd(), "data", "app.db");
const target =
  process.env.BACKUP_PATH ||
  path.join(
    path.dirname(dbPath),
    "backups",
    `app-${new Date().toISOString().replace(/[:.]/g, "-")}.db`,
  );

mkdirSync(path.dirname(target), { recursive: true });

const db = new Database(dbPath, { readonly: true });
await db.backup(target);
db.close();

console.log(`backup created: ${target}`);
