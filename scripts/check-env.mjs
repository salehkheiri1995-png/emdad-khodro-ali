const problems = [];
const warnings = [];

const production = process.env.NODE_ENV === "production";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const authSecret = process.env.AUTH_SECRET?.trim();
const hasPassword = Boolean(
  process.env.ADMIN_PASSWORD_HASH?.trim() || process.env.ADMIN_PASSWORD?.trim(),
);

if (!siteUrl || !/^https:\/\//.test(siteUrl) || siteUrl.includes("localhost")) {
  problems.push("NEXT_PUBLIC_SITE_URL must be the real https domain (not localhost).");
}

if (!authSecret || authSecret.length < 32) {
  problems.push("AUTH_SECRET must be at least 32 random characters.");
}

if (!hasPassword) {
  problems.push("Set ADMIN_PASSWORD_HASH (recommended) or ADMIN_PASSWORD.");
}

if (process.env.ADMIN_PASSWORD === "admin123") {
  problems.push("ADMIN_PASSWORD is still the insecure default.");
}

const notifyChannels = [
  "TELEGRAM_BOT_TOKEN",
  "RESEND_API_KEY",
  "LEAD_WEBHOOK_URL",
].filter((key) => Boolean(process.env[key]?.trim()));

if (notifyChannels.length === 0) {
  warnings.push("No lead notification channel is configured (Telegram/Resend/Webhook).");
}

if (!process.env.DB_PATH) {
  warnings.push("DB_PATH is not set; default ./data/app.db will be used.");
}

if (!process.env.UPLOAD_DIR) {
  warnings.push("UPLOAD_DIR is not set; default ./data/uploads will be used.");
}

if (warnings.length) {
  console.warn("\nWarnings:");
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (problems.length) {
  console.error("\nEnvironment check failed:");
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log(`Environment check passed${production ? " (production)" : ""}.`);
