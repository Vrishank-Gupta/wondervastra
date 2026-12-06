/**
 * Live database updates, for the deploy pipeline (.github/workflows).
 *
 *   npx tsx scripts/migrate-live.ts           # applies new changes only if they just ADD things (tables, columns, indexes)
 *   npx tsx scripts/migrate-live.ts --all     # applies any change; only from the manual, confirmed workflow
 *
 * Reads DATABASE_URL and DATABASE_AUTH_TOKEN from the environment (GitHub secrets). Prints no data, only
 * which change files are pending. A change that could alter or remove data (DROP, RENAME, UPDATE, DELETE,
 * table rebuilds) stops the deploy, so the site never runs new code against a half-updated database.
 */
import { readFileSync } from "node:fs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { riskyStatements } from "../src/lib/migration-safety";

const url = process.env.DATABASE_URL;
if (!url || url.startsWith("file:")) { console.error("DATABASE_URL must be the live (libsql://) database."); process.exit(1); }
const all = process.argv.includes("--all");
const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN || undefined });

const journal = JSON.parse(readFileSync("drizzle/meta/_journal.json", "utf8")) as { entries: { when: number; tag: string }[] };
const done = await client.execute("SELECT max(created_at) AS last FROM __drizzle_migrations").catch(() => ({ rows: [{ last: 0 }] }));
const last = Number(done.rows[0]?.last ?? 0);
const pending = journal.entries.filter((e) => e.when > last);
if (!pending.length) { console.log("✓ Live database is up to date."); process.exit(0); }

const risky = pending.flatMap((e) => riskyStatements(readFileSync(`drizzle/${e.tag}.sql`, "utf8")).map((st) => `${e.tag}: ${st}`));
console.log(`Pending database changes: ${pending.map((e) => e.tag).join(", ")}`);
if (risky.length && !all) {
  console.error("✗ These changes could alter or remove data, so they need the owner's go-ahead:");
  for (const r of risky) console.error(`  - ${r}`);
  console.error('Run the "Live database update" workflow on GitHub (Actions tab) and type APPLY, then deploy again.');
  process.exit(1);
}
await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
console.log(`✓ Applied ${pending.length} change(s).`);
process.exit(0);
