/**
 * The owner, 7 Dec 2026: no listing combines options. Kids' night suits get one listing per age (the sheet's sizes
 * 1–9), and Lux Lyra's "Pick any 3" and "Pick any 4" become two listings. Options are moved, never deleted, so
 * stock, codes and history stay. Safe to run twice.
 *   npx tsx scripts/split-ages-2026-12.ts
 */
import "dotenv/config";
import { and, asc, eq, like } from "drizzle-orm";
import { db, schema } from "../src/db";
import { newId } from "../src/lib/utils";

const P = schema.products, V = schema.variants, I = schema.productImages;
type Product = typeof P.$inferSelect;
const now = Date.now();
const bySlug = async (slug: string) => (await db.select().from(P).where(eq(P.slug, slug)))[0] as Product | undefined;
const images = (id: string) => db.select().from(I).where(eq(I.productId, id)).orderBy(asc(I.sortOrder));
async function setImages(productId: string, list: { url: string; alt: string }[]) {
  await db.delete(I).where(eq(I.productId, productId));
  if (list.length) await db.insert(I).values(list.map((im, i) => ({ id: newId(), productId, url: im.url, alt: im.alt, sortOrder: i, forOption: null })));
}

/* ---------- Kids' night suit: one listing per age ---------- */
const NS = "kids-soft-cotton-night-suit";
const NS_NAME = "Kids Soft Cotton Night Suit";
// The sheet's sizes, in order.
const AGES = ["1–1.5 Y", "1.5–2 Y", "2–3 Y", "3–4 Y", "4–5 Y", "5–6 Y", "6–7 Y", "7–8 Y", "8–9 Y"];
// The owner's photos, by the age they were sent for (positions in the old listing): the green print was the
// 1-year size, the cream print the 2-year (tag "3"), and the photos of a child wearing them the 3-year.
const OWN: Record<string, [number, number]> = { "1–1.5 Y": [6, 8], "2–3 Y": [0, 5], "3–4 Y": [9, 13] };

async function nightSuits() {
  const main = await bySlug(NS);
  if (!main) { console.log(`${NS}: not found`); return; }
  const marker = `${NS_NAME} – `;
  // The photos as first uploaded (kept on the first run, read back from the 1–1.5 years listing after).
  const all = await images(main.id);
  if (!main.name.startsWith(marker) && all.length < 14) console.log(`  note: ${all.length} photos on the night suit, expected 14`);
  const photosFor = (age: string) => {
    const own = OWN[age] ? all.filter((im) => im.sortOrder >= OWN[age][0] && im.sortOrder <= OWN[age][1]) : [];
    const child = all.filter((im) => im.sortOrder >= 9);
    const rest = all.filter((im) => !own.includes(im) && !child.includes(im));
    // Each age: its own photos first; ages without their own lead with a child wearing one. Prints vary.
    return [...own, ...child.filter((im) => !own.includes(im)), ...rest].map((im) => ({ url: im.url, alt: `${NS_NAME}, ${age.replace(" Y", " years")}` }));
  };
  if (main.name.startsWith(marker)) { console.log(`= night suits already split`); return; }

  for (const [i, age] of AGES.entries()) {
    const years = age.replace(" Y", " years");
    const text = {
      name: `${NS_NAME} – ${years.replace("years", "Years")}`,
      shortDescription: `Soft cotton printed night suit for kids aged ${years}: shirt with collar and full pants. Prints vary: you may receive a different print from the photos.`,
      description: [
        `Soft cotton night suit for kids aged ${years} (size ${i + 1}): a full-sleeve shirt with collar and buttons, and full-length pants with an elastic waist.`,
        "Other ages from 1 to 9 years have their own listings.",
        "Prints vary by size and batch: you may receive a different print from the photos.",
      ].join("\n"),
      createdAt: now - i * 1000, updatedAt: now,
    };
    const [v] = await db.select().from(V).where(and(eq(V.productId, main.id), eq(V.option1, age)));
    if (!v) throw new Error(`Night suit has no ${age} option`);
    const price = v.price ?? main.price, mrp = v.mrp ?? main.compareAtPrice;
    if (i === 0) {
      // The first age keeps the old listing and its address.
      await db.update(P).set({ ...text, price, compareAtPrice: mrp }).where(eq(P.id, main.id));
      await db.update(V).set({ price: null, mrp: null, sortOrder: 0 }).where(eq(V.id, v.id));
      console.log(`= ${text.name} (${NS})`);
      continue;
    }
    const slug = `${NS}-${age.replace(" Y", "").replace("–", "-").replace(".", "-")}-years`;
    let p = await bySlug(slug);
    if (!p) {
      const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = main;
      await db.insert(P).values({ ...rest, ...text, id: newId(), slug, price, compareAtPrice: mrp, featured: false, seoTitle: null, seoDescription: null });
      p = (await bySlug(slug))!;
    }
    await db.update(V).set({ productId: p.id, price: null, mrp: null, sortOrder: 0 }).where(eq(V.id, v.id));
    await setImages(p.id, photosFor(age));
    console.log(`+ ${text.name} (stock ${v.stock})`);
  }
  // Images last: the old listing (now 1–1.5 years) takes its own order too.
  await setImages(main.id, photosFor(AGES[0]));
}

/* ---------- Lux Lyra: "Pick any 3" and "Pick any 4" apart ---------- */
const LYRA = "lux-lyra-premium-straight-pant";
async function lyraPicks() {
  const three = await bySlug(LYRA);
  if (!three) { console.log(`${LYRA}: not found`); return; }
  const fourSlug = `${LYRA}-pick-any-4`;
  const text = (n: number, each: number, total: string) => ({
    name: `Lux Lyra Premium Straight Pant – Pick any ${n}`,
    shortDescription: `Pick any ${n} Lux Lyra premium pants for ${total} (₹${each} each), in any colours. Free size.`,
    description: [
      `Make your own pack of ${n} Lux Lyra premium straight pants, free size, for ${total} (₹${each} each).`,
      "Choose from White, Off White, Black, Red, Maroon, Biscuit, Navy, Butter and Skin, in any mix (two of the same is fine).",
      `Each colour, each combo of 2, and the pack of ${n === 3 ? 4 : 3} have their own listings.`,
    ].join("\n"),
    updatedAt: now,
  });
  let four = await bySlug(fourSlug);
  if (!four) {
    const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = three;
    const id = newId();
    await db.insert(P).values({ ...rest, ...text(4, 500, "₹2,000"), id, slug: fourSlug, packs: [{ pieces: 4, price: 200000 }], minPieces: 4, createdAt: three.createdAt - 1 });
    const vars = await db.select().from(V).where(eq(V.productId, three.id));
    // The same 9 colours, taking stock from the same single-colour listings.
    await db.insert(V).values(vars.map((v) => ({ ...v, id: newId(), productId: id, sku: v.sku?.replace(/-PICK$/, "-PICK4") ?? null })));
    const ims = await images(three.id);
    await db.insert(I).values(ims.map((im) => ({ ...im, id: newId(), productId: id })));
    four = (await bySlug(fourSlug))!;
    console.log(`+ ${four.name}`);
  }
  await db.update(P).set({ ...text(3, 525, "₹1,575"), packs: [{ pieces: 3, price: 157500 }], minPieces: 3 }).where(eq(P.id, three.id));
  for (const v of await db.select().from(V).where(eq(V.productId, three.id))) if (v.sku && !v.sku.endsWith("-PICK3")) await db.update(V).set({ sku: v.sku.replace(/-PICK$/, "-PICK3") }).where(eq(V.id, v.id));
  console.log(`= Lux Lyra Premium Straight Pant – Pick any 3 (${LYRA})`);
  // The single colours point to both.
  for (const p of await db.select().from(P).where(like(P.slug, `${LYRA}-%`))) {
    if (!p.description?.includes("“Pick any 3 or 4” listing")) continue;
    await db.update(P).set({ description: p.description.replace("on the “Pick any 3 or 4” listing", "on the “Pick any 3” and “Pick any 4” listings"), shortDescription: p.shortDescription }).where(eq(P.id, p.id));
  }
}

await nightSuits();
await lyraPicks();
process.exit(0);
