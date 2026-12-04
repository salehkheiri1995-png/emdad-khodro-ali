import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const server = path.join(standalone, "server.js");

if (!existsSync(server)) {
  console.error("standalone build not found. Run `npm run build` first.");
  process.exit(1);
}

// Fail fast if production environment variables are missing/insecure.
const envCheck = spawnSync(process.execPath, [path.join(root, "scripts", "check-env.mjs")], {
  stdio: "inherit",
  env: process.env,
});
if (envCheck.status !== 0) {
  process.exit(envCheck.status ?? 1);
}

// Next does not copy static assets into the standalone folder automatically.
const staticSource = path.join(root, ".next", "static");
const staticTarget = path.join(standalone, ".next", "static");
if (existsSync(staticSource)) {
  mkdirSync(path.dirname(staticTarget), { recursive: true });
  cpSync(staticSource, staticTarget, { recursive: true, force: true });
}

const publicSource = path.join(root, "public");
const publicTarget = path.join(standalone, "public");
if (existsSync(publicSource)) {
  cpSync(publicSource, publicTarget, { recursive: true, force: true });
}

const child = spawn(process.execPath, [server], {
  stdio: "inherit",
  env: process.env,
});

const shutdown = (signal) => {
  if (!child.killed) child.kill(signal);
};
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
