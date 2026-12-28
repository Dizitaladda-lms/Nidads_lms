import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "prisma/config";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(__dirname, ".env.local"), override: true });

// Prefer DIRECT_URL for Prisma CLI (db push / migrate) so Supabase Session Pooler (5432) works without P1017
const rawUrl = process.env.DIRECT_URL || process.env.DATABASE_URL || "";
let dbUrl = rawUrl;
try {
  const u = new URL(rawUrl);
  if (u.hostname.includes("pooler.supabase.com") && u.port === "6543") {
    u.searchParams.set("pgbouncer", "true");
    u.searchParams.set("statement_cache_size", "0");
    u.searchParams.set("connection_limit", "1");
    dbUrl = u.toString();
  }
} catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: dbUrl,
  },
});
