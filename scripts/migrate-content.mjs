#!/usr/bin/env node
/**
 * One-time/idempotent content migration for areas and services.
 *
 * Usage:
 *   node scripts/migrate-content.mjs                # update the SQLite DB
 *   node scripts/migrate-content.mjs --write-seed   # also update data/db.json
 *
 * Why this exists: the site reads content from SQLite (data/app.db), not from
 * the React source. Bumping SEED_VERSION only inserts missing rows
 * (ON CONFLICT DO NOTHING), so existing rows need an explicit update.
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const writeSeed = process.argv.includes("--write-seed");
const dbPath = process.env.DB_PATH
  ? path.resolve(root, process.env.DB_PATH)
  : path.join(root, "data", "app.db");

const contentDir = path.join(root, "data", "content");
const seedPath = path.join(root, "data", "db.json");

const wordCount = (value) => String(value ?? "").trim().split(/\s+/).filter(Boolean).length;

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

if (!fs.existsSync(contentDir)) {
  console.error(`content folder not found: ${contentDir}`);
  process.exit(1);
}

const areaContent = readJson(path.join(contentDir, "areas.json"));
const serviceContent = readJson(path.join(contentDir, "services.json"));

if (!fs.existsSync(dbPath)) {
  console.error(`database not found: ${dbPath}`);
  console.error("Run the app (or `npm run build`) once so the schema is created, then retry.");
  process.exit(1);
}

const db = new DatabaseSync(dbPath);
const now = new Date().toISOString();

function migrate(collection, content) {
  const rows = db
    .prepare("SELECT id, data FROM items WHERE collection = ? ORDER BY sort_order ASC")
    .all(collection);
  const bySlug = new Map();
  for (const row of rows) {
    const item = JSON.parse(row.data);
    if (item?.slug) bySlug.set(item.slug, { row, item });
  }

  let updated = 0;
  const missing = [];
  for (const [slug, patch] of Object.entries(content)) {
    const found = bySlug.get(slug);
    if (!found) {
      missing.push(slug);
      continue;
    }
    const next = { ...found.item, ...patch, updatedAt: now };
    db.prepare(
      "UPDATE items SET data = ?, updated_at = ? WHERE collection = ? AND id = ?",
    ).run(JSON.stringify(next), now, collection, found.row.id);
    updated += 1;
    const words =
      collection === "areas" ? wordCount(patch.content) : wordCount(patch.details);
    console.log(`  ✓ ${collection}/${slug} (${words} words)`);
  }

  if (missing.length) {
    console.warn(`  ! not found in DB: ${missing.join(", ")}`);
  }
  return { updated, missing };
}

console.log(`Database: ${dbPath}`);
const areas = migrate("areas", areaContent);
const services = migrate("services", serviceContent);

db.close();

if (writeSeed) {
  const seed = readJson(seedPath);
  const applySeed = (collection, content) => {
    for (const item of seed[collection] ?? []) {
      if (content[item.slug]) Object.assign(item, content[item.slug]);
    }
  };
  applySeed("areas", areaContent);
  applySeed("services", serviceContent);
  fs.writeFileSync(seedPath, JSON.stringify(seed, null, 2) + "\n");
  console.log(`Seed updated: ${seedPath}`);
}

console.log(`Done: ${areas.updated} areas, ${services.updated} services.`);
if (areas.missing.length || services.missing.length) process.exitCode = 2;
