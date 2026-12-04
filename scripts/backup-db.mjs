import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync, backup } from "node:sqlite";

const dbPath = process.env.DB_PATH || path.join(process.cwd(), "data", "app.db");
const target =
  process.env.BACKUP_PATH ||
  path.join(
    path.dirname(dbPath),
    "backups",
    `app-${new Date().toISOString().replace(/[:.]/g, "-")}.db`,
  );

mkdirSync(path.dirname(target), { recursive: true });

const db = new DatabaseSync(dbPath, { readOnly: true });
await backup(db, target);
db.close();

console.log(`backup created: ${target}`);
