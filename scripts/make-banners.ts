/**
 * Home banners that show several products, not one model: the listing photos side by side, beside (wide) or
 * below (tall) the text, over the old banner's background. Reads the live listings' cover photos.
 *   npx tsx scripts/make-banners.ts      (writes public/seed/px-<name>-wide.jpg and -tall.jpg)
 */
import "dotenv/config";
import sharp from "sharp";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "../src/db";

const SETS: { name: string; from: string; slugs: string[]; whole?: string[] }[] = [
  { name: "wvmen2", from: "wvmen1", slugs: ["lux-inferno-mens-thermal-warmer", "white-cotton-hanky-pack-of-6", "dollar-bigboss-gents-full-socks"] },
  { name: "wvwomen2", from: "wvwomen1", slugs: ["lux-lyra-premium-straight-pant-black", "thermal-top", "lux-lyra-premium-straight-pant-red"] },
  { name: "wvkids2", from: "wvkids1", slugs: ["kids-soft-cotton-night-suit-3-4-years", "dollar-ultra-kids-thermal-warmer", "amul-comfy-kids-thermal-warmer-v-neck"], whole: ["amul-comfy-kids-thermal-warmer-v-neck", "dollar-ultra-kids-thermal-warmer"] },
];

async function cover(slug: string) {
  const [p] = await db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, slug));
  if (!p) throw new Error(`No listing ${slug}`);
  const [im] = await db.select().from(schema.productImages).where(eq(schema.productImages.productId, p.id)).orderBy(asc(schema.productImages.sortOrder)).limit(1);
  const r = await fetch(im.url.replace("/upload/", "/upload/w_1000,q_90/"));
  return Buffer.from(await r.arrayBuffer());
}
/** Photos in a row of panels, each cropped from the top (faces and garments), with thin white gaps. */
async function panels(photos: Buffer[], w: number, h: number, whole: boolean[] = []) {
  const gap = 8, pw = Math.floor((w - gap * (photos.length - 1)) / photos.length);
  // Garments laid flat show whole on white; people are cropped to fill, keeping the top (face and garment).
  const tiles = await Promise.all(photos.map((p, i) => sharp(p).resize(pw, h, whole[i] ? { fit: "contain", background: "#ffffff" } : { fit: "cover", position: "top" }).toBuffer()));
  return sharp({ create: { width: w, height: h, channels: 3, background: "#ffffff" } })
    .composite(tiles.map((t, i) => ({ input: t, left: i * (pw + gap), top: 0 }))).jpeg().toBuffer();
}

for (const s of SETS) {
  const photos = await Promise.all(s.slugs.map(cover));
  // Wide (1600×733): text on the left, products on the right 60%.
  const whole = s.slugs.map((x) => s.whole?.includes(x) ?? false);
  // Behind the text, the old banner's main colour (no half-cut person peeking out).
  const { dominant: d } = await sharp(`public/seed/px-${s.from}-wide.jpg`).stats();
  const fill = (width: number, height: number) => sharp({ create: { width, height, channels: 3, background: d } }).jpeg().toBuffer();
  const wideBg = await fill(1600, 733);
  const wRow = await panels(photos, 960, 733, whole);
  await sharp(wideBg).composite([{ input: wRow, left: 640, top: 0 }]).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/seed/px-${s.name}-wide.jpg`);
  // Tall (900×1125): text at the top, products along the bottom half.
  const tallBg = await fill(900, 1125);
  // Below the words and the Shop button (they take the top half on a phone).
  const tRow = await panels(photos, 900, 545, whole);
  await sharp(tallBg).composite([{ input: tRow, left: 0, top: 580 }]).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/seed/px-${s.name}-tall.jpg`);
  console.log(`✓ ${s.name}`);
}
process.exit(0);
