/**
 * Listings that are one product split by colour, age or pack ("Lux Lyra Premium Straight Pant – White",
 * "– Red", "– Pick any 3"; "Kids Soft Cotton Night Suit – 2–3 Years"; "… – Pack of 2" / "– Pack of 4").
 * On a product page they show as a row to hop between, as options did when they were one listing.
 */
type Card = { id: string; name: string; slug: string; categoryId: string; inStock: boolean; colors: { name: string; hex: string | null }[]; pack?: unknown; readyPacks?: number[] };
export type Sibling = { label: string; href: string; hex: string | null; current: boolean; inStock: boolean };

const split = (name: string) => { const i = name.lastIndexOf(" – "); return i > 0 ? [name.slice(0, i), name.slice(i + 3)] as const : null; };

export type Siblings = { title: string; items: Sibling[]; /** The other kind (packs from a colour's page, colours from a pack's), as a quiet link line. */ others: { title: string; items: Sibling[] } | null };
export function siblingsOf(p: { id: string; name: string; categoryId: string }, cards: Card[]): Siblings | null {
  const me = split(p.name);
  if (!me) return null;
  const family = cards.filter((c) => c.categoryId === p.categoryId && split(c.name)?.[0] === me[0]);
  if (!family.some((c) => c.id === p.id)) family.unshift({ id: p.id, name: p.name, slug: "", categoryId: p.categoryId, inStock: true, colors: [] });
  // One on its own isn't a choice; dozens (45 combos) are better browsed in the category.
  if (family.length < 2 || family.length > 14) return null;
  // The row holds the current listing's kind: colours on a colour's page, packs on a pack's page. The other kind
  // is offered underneath ("Save more: Pick any 3"), so colour buttons never sit next to a pack's own colour picker.
  const mine = family.find((c) => c.id === p.id)!;
  const same = family.filter((c) => Boolean(c.pack) === Boolean(mine.pack));
  const other = family.filter((c) => Boolean(c.pack) !== Boolean(mine.pack));
  const toItem = (c: (typeof family)[number]) => {
    const label = split(c.name)![1];
    const hex = !c.pack && c.colors.length === 1 && c.colors[0].name.toLowerCase() === label.toLowerCase() ? c.colors[0].hex : null;
    return { label, href: `/p/${c.slug}`, hex, current: c.id === p.id, inStock: c.inStock };
  };
  // Packs smallest first (Pack of 3, then 4); colours and ages in the shop's order.
  const num = (c: (typeof family)[number]) => Number(split(c.name)![1].match(/^(?:pack of|pick any) (\d+)$/i)?.[1] ?? NaN);
  if (same.every((c) => !Number.isNaN(num(c)))) same.sort((a, b) => num(a) - num(b));
  if (other.every((c) => !Number.isNaN(num(c)))) other.sort((a, b) => num(a) - num(b));
  const items = same.map(toItem);
  const others = other.length ? { title: mine.pack ? "Just one?" : "Save more", items: other.map(toItem) } : null;
  if (items.length < 2) return others ? { title: "", items: [], others } : null;
  const labels = items.map((i) => i.label);
  const title = items.filter((i) => i.hex).length >= items.length / 2 ? "Colour" : labels.every((l) => /\byears?\b|\d\s*y\b/i.test(l)) ? "Age" : labels.every((l) => /^(pack of|pick any) \d+$/i.test(l)) ? "Pack" : "Also in";
  return { title, items, others };
}
