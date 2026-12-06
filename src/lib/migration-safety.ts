/** Database change statements that only ADD (new tables, new columns, new indexes) are safe to apply on deploy. */
const ADDITIVE = /^(CREATE TABLE\b|CREATE (UNIQUE )?INDEX\b|ALTER TABLE\s+`?\w+`?\s+ADD\s)/i;

/** The statements in a Drizzle migration file that could alter or remove data (empty = add-only). */
export function riskyStatements(sql: string): string[] {
  return sql.split("--> statement-breakpoint").map((s) => s.replace(/--.*$/gm, "").trim()).filter(Boolean)
    .filter((st) => !ADDITIVE.test(st)).map((st) => st.split("\n")[0].slice(0, 90));
}
