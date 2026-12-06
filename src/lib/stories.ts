import { and, desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";

export type Story = {
  id: string; name: string; city: string | null; rating: number; title: string | null; body: string;
  product: string | null; productSlug: string | null; photo: string | null; boughtAt: "shop" | "online" | "order";
};

/** The stories the owner ticked "Show on home page", in the owner's order, newest first after that. */
export async function homeStories(limit = 12): Promise<Story[]> {
  const s = schema.stories;
  const rows = await db.select({
    id: s.id, name: s.name, city: s.city, rating: s.rating, title: s.title, body: s.body, product: s.product,
    productSlug: schema.products.slug, photo: s.photo, boughtAt: s.boughtAt,
  }).from(s).leftJoin(schema.products, and(eq(schema.products.id, s.productId), eq(schema.products.status, "active")))
    .where(and(eq(s.status, "approved"), eq(s.featured, true))).orderBy(desc(s.sort), desc(s.createdAt)).limit(limit);
  return rows;
}

/** Average stars and how many people, over every published story and published order review. */
export async function storyStats(): Promise<{ avg: number; n: number }> {
  const [a] = await db.select({ sum: sql<number>`coalesce(sum(${schema.stories.rating}),0)`, n: sql<number>`count(*)` }).from(schema.stories)
    .where(and(eq(schema.stories.status, "approved"), sql`${schema.stories.source} != 'review'`));
  const [b] = await db.select({ sum: sql<number>`coalesce(sum(${schema.reviews.rating}),0)`, n: sql<number>`count(*)` }).from(schema.reviews).where(eq(schema.reviews.status, "approved"));
  const n = Number(a.n) + Number(b.n);
  return { n, avg: n ? (Number(a.sum) + Number(b.sum)) / n : 0 };
}

/** A photo from this store's own uploads: its Cloudinary account, or /media on the store itself. */
function ownPhoto(u: unknown) {
  if (typeof u !== "string" || u.includes("..") || !/^[\w:/.-]+$/.test(u)) return false;
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  return u.startsWith("/media/") || (Boolean(cloud) && u.startsWith(`https://res.cloudinary.com/${cloud}/`));
}
/** Trims and checks what someone typed into the story form (public or admin). */
export function cleanStory(input: Record<string, unknown>) {
  const str = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "");
  const body = typeof input.body === "string" ? input.body.replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, 1200) : "";
  const f = {
    name: str(input.name, 60), city: str(input.city, 40) || null, phone: str(input.phone, 20).replace(/[^\d+]/g, "") || null,
    rating: Math.round(Number(input.rating)), title: str(input.title, 80) || null, body,
    product: str(input.product, 80) || null, productId: str(input.productId, 40) || null,
    // Only photos from our own uploads (Cloudinary or /media), never a link to another site.
    photo: ownPhoto(input.photo) ? (input.photo as string).slice(0, 500) : null,
    boughtAt: input.boughtAt === "online" ? "online" as const : "shop" as const,
  };
  const errors: string[] = [];
  if (f.name.length < 2) errors.push("Your name");
  if (!(f.rating >= 1 && f.rating <= 5)) errors.push("Stars (tap 1 to 5)");
  if (f.body.length < 10) errors.push("A few words about your experience");
  if (f.phone && f.phone.replace(/\D/g, "").length < 10) errors.push("Mobile number (10 digits, or leave it empty)");
  return { f, errors };
}
