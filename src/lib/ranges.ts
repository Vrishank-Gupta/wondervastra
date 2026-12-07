/**
 * Which ranges show under Men, Women or Kids. A category shows where its own audience says (a sub-category's
 * audience falls back to its main category's); "everyone" shows under all three. A main category appears
 * under an audience when it, or any of its sub-categories, belongs there, with just those sub-categories.
 * Shared by the menu, the /men /women /kids pages and the home page tabs, so they always agree.
 */
export type Who = "men" | "women" | "kids";
const WHO_ALL: Who[] = ["men", "women", "kids"];
/**
 * The groups a category's stored audience covers. It's one group ("men"), several joined by commas
 * ("men,women" for socks), or "all" for all three. Blank means not chosen.
 */
export function whoSet(audience?: string | null): Who[] {
  if (!audience) return [];
  if (audience === "all") return WHO_ALL;
  return WHO_ALL.filter((w) => audience.split(",").includes(w));
}
/** Stores a choice of groups: all three as "all", none as null. */
export function audienceValue(who: Who[]): string | null {
  const set = WHO_ALL.filter((w) => who.includes(w));
  return set.length === 0 ? null : set.length === 3 ? "all" : set.join(",");
}
type Cat = { id: string; parentId?: string | null; audience?: string | null; comingSoon?: boolean };

export function rangesFor<T extends Cat>(cats: T[], who: Who): (T & { subs: T[] })[] {
  const fits = (c: T) => whoSet(c.audience).includes(who);
  return cats.filter((c) => !c.parentId).flatMap((m) => {
    // A type without its own group follows its main category (Ankle socks inside Socks for men and women).
    const subs = cats.filter((c) => c.parentId === m.id && (fits(c) || (!c.audience && fits(m))));
    return fits(m) || subs.length ? [{ ...m, subs }] : [];
  });
}
/** The category ids (main and sub) a page for this audience lists products from. */
export function idsFor(cats: Cat[], who: Who) {
  const fits = (c: Cat) => whoSet(c.audience).includes(who);
  return new Set(cats.filter((c) => fits(c) || (c.parentId && fits(cats.find((m) => m.id === c.parentId) ?? c) && !c.audience)).map((c) => c.id));
}

export const WHO_LABEL: Record<Who, string> = { men: "Men", women: "Women", kids: "Kids" };
/** A category's name inside its Men / Women / Kids group, without the repeated "Men's": "Men's Thermals" → "Thermals". */
export function shortRange(name: string) {
  const s = name.replace(/^(men|women|kids|boys|girls)['’]?s?['’]?\s+/i, "").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : name;
}
/** The Men / Women / Kids group a category's page sits under, or null when it's in more than one. */
export function whoOf(c: { audience?: string | null } | null | undefined): Who | null {
  const set = whoSet(c?.audience);
  return set.length === 1 ? set[0] : null;
}

/**
 * A category link from inside Men / Women / Kids. A category shared between groups (socks for men and women)
 * carries the group, so the page shows only that group's types ("?for=women": ankle socks, not long socks).
 */
export function rangeHref(slug: string, who: Who | null | undefined, audiences: (string | null | undefined)[]) {
  return who && audiences.some((a) => whoSet(a).length > 1) ? `/c/${slug}?for=${who}` : `/c/${slug}`;
}
/** The group a shared category page was opened for ("?for=women"), if the category is in that group. */
export function forWho<T extends Cat>(param: unknown, cat: T, cats: T[]): Who | null {
  const w = WHO_ALL.find((x) => x === param);
  if (!w) return null;
  return idsFor(cats, w).has(cat.id) ? w : null;
}
