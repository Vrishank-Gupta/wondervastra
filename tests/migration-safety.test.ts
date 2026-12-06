import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { riskyStatements } from "@/lib/migration-safety";

describe("which database changes deploy by themselves", () => {
  it("lets add-only changes through (this week's are)", () => {
    for (const f of ["0016_customer_stories.sql", "0017_ranges_and_packs.sql", "0018_pack_share_per_line.sql"]) {
      expect(riskyStatements(readFileSync(`drizzle/${f}`, "utf8")), f).toEqual([]);
    }
  });
  it("stops anything that could alter or remove data", () => {
    const sql = "ALTER TABLE `products` DROP COLUMN `packs`;--> statement-breakpoint\nUPDATE products SET price = 0;--> statement-breakpoint\nALTER TABLE `a` RENAME TO `b`;--> statement-breakpoint\nDROP TABLE `x`;--> statement-breakpoint\nPRAGMA foreign_keys=OFF;--> statement-breakpoint\nCREATE TABLE `__new_products` (id text);--> statement-breakpoint\nINSERT INTO `__new_products` SELECT * FROM products;";
    expect(riskyStatements(sql)).toHaveLength(6); // the CREATE TABLE alone is fine; the rest of a rebuild is not
  });
  it("every change file in the repo parses", () => {
    for (const f of readdirSync("drizzle").filter((n) => n.endsWith(".sql"))) expect(Array.isArray(riskyStatements(readFileSync(`drizzle/${f}`, "utf8")))).toBe(true);
  });
});
