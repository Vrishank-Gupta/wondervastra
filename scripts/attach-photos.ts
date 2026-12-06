/**
 * Adds photos to a listing, in the order given (the first becomes the cover), the same way the admin
 * upload does (Cloudinary when it's configured). Existing photos are kept; the new ones go after them.
 *
 *   npx tsx scripts/attach-photos.ts <listing-slug> photo1.jpg photo2.jpg …
 *   npx tsx scripts/attach-photos.ts <listing-slug> --for Black b1.jpg b2.jpg --for White w1.jpg …
 * `--for <option>` shows the photos after it only when a customer picks that colour (or piece).
 */
import "dotenv/config";
import fs from "node:fs/promises";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "../src/db";
import { saveImage } from "../src/lib/storage";
import { newId } from "../src/lib/utils";

const [slug, ...files] = process.argv.slice(2);
if (!slug || !files.length) throw new Error("Usage: attach-photos.ts <listing-slug> <photo> [photo…]");
const [p] = await db.select().from(schema.products).where(eq(schema.products.slug, slug));
if (!p) throw new Error(`No listing with the address ${slug}`);
const have = await db.select().from(schema.productImages).where(eq(schema.productImages.productId, p.id)).orderBy(asc(schema.productImages.sortOrder));
let order = have.length ? Math.max(...have.map((i) => i.sortOrder)) + 1 : 0;
const options = new Set((await db.select({ o: schema.variants.option2 }).from(schema.variants).where(eq(schema.variants.productId, p.id))).map((v) => v.o));
let forOption: string | null = null, added = 0;
for (let i = 0; i < files.length; i++) {
  if (files[i] === "--for") {
    forOption = files[++i] ?? null;
    if (!forOption || !options.has(forOption)) throw new Error(`${p.name} has no option called "${forOption}". It has: ${[...options].join(", ")}`);
    continue;
  }
  const url = await saveImage(await fs.readFile(files[i]));
  await db.insert(schema.productImages).values({ id: newId(), productId: p.id, url, alt: forOption ? `${p.name}, ${forOption}` : p.name, sortOrder: order++, forOption });
  added++;
  console.log(`added ${files[i].split("/").pop()}${forOption ? ` (${forOption})` : ""} → ${url}`);
}
console.log(`${p.name}: ${have.length + added} photos`);
process.exit(0);
