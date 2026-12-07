import { withBrand } from "@/lib/utils";
import { NextResponse } from "next/server";
import { applyFilters, getActiveCategories, getAllCards } from "@/lib/catalog";
import { searchMatch } from "@/lib/search";
import { whoSet } from "@/lib/ranges";

/** Search-as-you-type: matching ranges ("Men's Thermals →"), the top products, and how many there are in all. */
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim().slice(0, 80);
  if (!q) return NextResponse.json({ items: [], total: 0, categories: [] });
  const [cards, cats] = await Promise.all([getAllCards(), getActiveCategories()]);
  const all = applyFilters(cards, { q });
  const categories = cats.filter((c) => !c.comingSoon && c.productCount > 0).map((c) => {
    const parent = c.parentId ? cats.find((x) => x.id === c.parentId) : null;
    const who = whoSet(c.audience ?? parent?.audience).join(" ");
    return { c, ...searchMatch(q, `${c.name} ${parent?.name ?? ""} ${who}`, c.name) };
  }).filter((x) => x.matches).sort((a, b) => b.score - a.score).slice(0, 2).map(({ c }) => ({ name: c.name, href: `/c/${c.slug}` }));
  return NextResponse.json({
    total: all.length, categories,
    items: all.slice(0, 6).map((r) => ({ name: withBrand(r.name, r.brandName), slug: r.slug, image: r.images[0]?.url ?? null, price: r.price, category: r.categoryName })),
  });
}
