import type { Metadata } from "next";
import { asc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { CategoryManager } from "@/components/admin/category-manager";
import { PageHead } from "@/components/admin/ui";
import { audienceOf } from "@/lib/catalog";

export const metadata: Metadata = { title: "Categories" };

export default async function Categories() {
  const [cats, counts, drafts] = await Promise.all([
    db.select().from(schema.categories).orderBy(asc(schema.categories.sortOrder)),
    db.select({ id: schema.products.categoryId, n: sql<number>`count(*)` }).from(schema.products).where(eq(schema.products.status, "active")).groupBy(schema.products.categoryId),
    db.select({ id: schema.products.categoryId, n: sql<number>`count(*)` }).from(schema.products).where(eq(schema.products.status, "draft")).groupBy(schema.products.categoryId),
  ]);
  return (
    <>
      <PageHead title="Categories" sub="Customers shop by Men, Women and Kids first, then a category such as Men's Thermals or Men's Underwear. A category can also have types inside it (Socks → Ankle socks). A category with no live listings stays hidden until you tick “Show as Coming soon”." />
      <CategoryManager categories={cats.map((c) => ({ id: c.id, name: c.name, tagline: c.tagline ?? "", image: c.image ?? "", accent: c.accent, sortOrder: c.sortOrder, active: c.active, comingSoon: c.comingSoon, slug: c.slug, count: Number(counts.find((x) => x.id === c.id)?.n ?? 0), drafts: Number(drafts.find((x) => x.id === c.id)?.n ?? 0),
        parentId: c.parentId, audience: c.audience, sizes: c.sizes ?? [], guessed: audienceOf({ ...c, audience: null }, cats) }))} />
    </>
  );
}
