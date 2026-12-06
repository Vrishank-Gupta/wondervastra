import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import { db, schema } from "@/db";
import { ProductForm } from "@/components/admin/product-form";
import { PageHead } from "@/components/admin/ui";
import { getSettings } from "@/lib/settings";
import { formCategories } from "@/lib/catalog";

export const metadata: Metadata = { title: "New listing" };

export default async function NewProduct({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category: startId } = await searchParams;
  const [cats, brands, s] = await Promise.all([db.select().from(schema.categories).orderBy(asc(schema.categories.sortOrder)), db.select().from(schema.brands).orderBy(asc(schema.brands.sortOrder), asc(schema.brands.name)), getSettings()]);
  // Opened from a category's "Add a listing": a range marked Coming soon starts its listings as Coming soon too.
  const start = cats.find((c) => c.id === startId && c.active);
  return (
    <>
      <PageHead title="New listing" />
      <ProductForm startCategory={start?.id} categories={formCategories(cats)} brands={brands.filter((b) => b.active).map((b) => ({ id: b.id, name: b.name, isHouse: b.isHouse }))} initial={{
        name: "", slug: "", shortDescription: "", description: "", categoryId: cats.filter((c) => c.active).length === 1 ? cats.find((c) => c.active)!.id : "", brandId: "", status: "draft", price: "", compareAtPrice: "", tags: "", featured: false,
        material: "", care: "", sizeGuide: "", sizeChart: [], option1Label: "Size", option2Label: "Colour", deliveryMode: "free", deliveryCharge: String(s.defaultDeliveryCharge / 100),
        codAllowed: true, returnable: true, forceOutOfStock: false, comingSoon: Boolean(start?.comingSoon), launchNote: "", showStockCount: true, maxPerOrder: "", maxPerCustomer: "", lowStockThreshold: "5", hsnCode: "", seoTitle: "", seoDescription: "", sizeHeights: {},
        images: [], variants: [{ sku: "", option1: "Free size", option2: "Default", colorHex: "", price: "", stock: "0", active: true }], packs: [],
      }} />
    </>
  );
}
