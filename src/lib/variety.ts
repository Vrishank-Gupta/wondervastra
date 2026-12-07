/**
 * Home-page rows: one card per product family first (all the night-suit ages, or all the Lyra colours and combos,
 * count as one), so a range with many listings doesn't fill the row. Then the rest, in the order given.
 */
export const familyOf = (name: string) => name.split(/\s+[–-]\s+/)[0].replace(/\bcombo\b/i, "").replace(/\b(premium|straight)\b/gi, "").replace(/\s+/g, " ").trim().toLowerCase();

export function varied<T extends { id: string; name: string }>(list: T[], n: number): T[] {
  const seen = new Set<string>(), first: T[] = [], rest: T[] = [];
  for (const c of list) { const f = familyOf(c.name); if (seen.has(f)) rest.push(c); else { seen.add(f); first.push(c); } }
  return [...first, ...rest].slice(0, n);
}

/** Takes turns between lists (Men, Women, Kids), each already varied, skipping repeats and repeated families. */
export function interleave<T extends { id: string; name: string }>(lists: T[][], n: number): T[] {
  const out: T[] = [], ids = new Set<string>(), fams = new Set<string>();
  const pass = (newFamilyOnly: boolean) => {
    for (let i = 0; out.length < n && lists.some((l) => i < l.length); i++) {
      for (const l of lists) {
        const c = l[i];
        if (!c || ids.has(c.id) || out.length >= n) continue;
        if (newFamilyOnly && fams.has(familyOf(c.name))) continue;
        ids.add(c.id); fams.add(familyOf(c.name)); out.push(c);
      }
    }
  };
  pass(true); pass(false);
  return out;
}

/** The photo for a category or brand tile: from a single item, not a combo or pack (their covers are collages). */
export function tilePhoto<T extends { images: { url: string }[]; pack?: unknown; readyPacks?: number[] }>(list: T[]): string | null {
  const single = list.find((c) => c.images[0] && !c.pack && !c.readyPacks?.length);
  return (single ?? list.find((c) => c.images[0]))?.images[0]?.url ?? null;
}
