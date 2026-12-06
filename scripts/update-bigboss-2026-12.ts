/**
 * The owner's notes and photos for the two Dollar Bigboss listings (6 Dec 2026): assorted colours, the
 * long-trunk name, Dollar's own feature points (from the brand's photos) and the Bigboss waist chart.
 * Only text fields change; prices, packs and stock are untouched. Safe to run twice.
 */
import "dotenv/config";
import { and, eq } from "drizzle-orm";
import { db, schema } from "../src/db";

const ASSORTED = "Assorted colours: each pack has a mix, and you may receive different colours from the photos.";

async function update(slug: string, set: Partial<typeof schema.products.$inferInsert>) {
  const [p] = await db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, slug));
  if (!p) { console.log(`${slug}: not found (already renamed?)`); return; }
  await db.update(schema.products).set({ ...set, updatedAt: Date.now() }).where(eq(schema.products.id, p.id));
  console.log(`${slug}: updated${set.slug && set.slug !== slug ? ` (now ${set.slug})` : ""}`);
}

await update("dollar-bigboss-brief-frenchie", {
  shortDescription: `Dollar Bigboss Frenchie briefs, pack of 2 or 4. ${ASSORTED}`,
  description: [
    "Dollar Bigboss Frenchie briefs, sold in packs of 2 or 4. The pack of 4 costs less per piece.",
    ASSORTED,
    "• Double pouch with an external seam for lifting support",
    "• Made of soft, breathable cotton",
    "• Signature elastic waistband with built-in wicking",
    "Sizes are waist in cm: 85 (M), 90 (L), 95 (XL), 100 (XXL).",
  ].join("\n"),
  material: "Cotton",
  sizeChart: [{ title: "Dollar Bigboss size chart", columns: ["Size", "Brand size", "Waist (cm)"], rows: [["85 cm", "M", "85"], ["90 cm", "L", "90"], ["95 cm", "XL", "95"], ["100 cm", "XXL", "100"]] }],
});

await update("dollar-bigboss-trunk-h-shape", {
  name: "Dollar Bigboss Long Trunk (H-Shape)", slug: "dollar-bigboss-long-trunk-h-shape",
  shortDescription: `Dollar Bigboss H-shape long trunks, pack of 2 or 4. ${ASSORTED}`,
  description: [
    "Dollar Bigboss H-shape long trunks, sold in packs of 2 or 4. The pack of 4 costs less per piece.",
    ASSORTED,
    "• 100% super soft combed cotton",
    "• Antibacterial fabric",
    "• Signature Dollar waistband",
    "• Functional fly front",
    "Sizes are waist in cm.",
  ].join("\n"),
  material: "100% combed cotton",
});
// The owner calls the Lyra pant "Premium Straight Pants" (6 Dec 2026).
await update("lux-lyra-premium-pant", { name: "Lux Lyra Premium Straight Pant", slug: "lux-lyra-premium-straight-pant" });
const [lyra] = await db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, "lux-lyra-premium-straight-pant"));
// Swatches matched to the owner's Lyra photos (its Navy is brighter, Butter a pale cream, Skin a light peach, Biscuit a golden tan).
const LYRA_HEX: Record<string, string> = { Navy: "#2A3486", Butter: "#EFE7D2", Skin: "#EBC594", Biscuit: "#D3A565" };
if (lyra) for (const [colour, hex] of Object.entries(LYRA_HEX)) await db.update(schema.variants).set({ colorHex: hex }).where(and(eq(schema.variants.productId, lyra.id), eq(schema.variants.option2, colour)));
// Handkerchiefs: the owner's own shop photos show light blue and cream colour hankies, and white ones with grey stripes.
await update("colour-cotton-hanky-pack-of-6", {
  shortDescription: "Cotton handkerchiefs in light colours, pack of 6. Assorted: you may receive different colours from the photos.",
  description: "Coloured cotton handkerchiefs with woven border stripes, sold in a pack of 6.\nAssorted light colours (such as blue and cream): each pack has a mix, and you may receive different colours from the photos.",
});
await update("white-cotton-hanky-pack-of-6", {
  shortDescription: "White cotton handkerchiefs with woven border stripes, pack of 6.",
  description: "White cotton handkerchiefs with woven border stripes, sold in a pack of 6.\nStripe colours vary from pack to pack.",
});
// The owner's Dollar long socks are Bigboss Gents Full Socks; the brand's sticker says spandex cotton.
await update("dollar-long-cotton-socks", {
  name: "Dollar Bigboss Gents Full Socks", slug: "dollar-bigboss-gents-full-socks", material: "Spandex cotton",
  shortDescription: "Dollar Bigboss gents full-length socks, pack of 4. Assorted colours and designs: you may receive different ones from the photos.",
  description: ["Dollar Bigboss gents full-length socks in spandex cotton, sold in a pack of 4.", "Assorted colours (such as black, navy, brown and grey) and designs (patterned or plain with a small motif): each pack has a mix, and you may receive different colours and designs from the photos."].join("\n"),
});
// Lux Nitro ankle socks come in two designs (the "Neo" dotted and the textured "Active") and several colours.
await update("lux-nitro-ankle-seamless-cotton-socks", {
  shortDescription: "Lux Nitro seamless cotton ankle socks, pack of 3 or 4. Assorted colours and designs: you may receive different ones from the photos.",
  description: ["Lux Nitro seamless cotton ankle socks, sold in packs of 3 or 4. The pack of 4 costs less per pair.", "Assorted colours (such as black, navy, brown and grey) and designs (dotted and textured): each pack has a mix, and you may receive different colours and designs from the photos."].join("\n"),
});
// Kids night suit: the owner's photos are the 2-year size (tag "3"); prints differ between sizes and batches.
await update("kids-soft-cotton-night-suit", {
  shortDescription: "Soft cotton printed night suit for kids, shirt with collar and full pants. Prints vary: you may receive a different print from the photos.",
  description: ["Soft cotton night suit for kids: a full-sleeve shirt with collar and buttons, and full-length pants with an elastic waist.", "Sizes 1 to 9 go by age (size 1 is 1–1.5 years, size 9 is 8–9 years).", "Prints vary by size and batch: you may receive a different print from the photos."].join("\n"),
});
process.exit(0);
