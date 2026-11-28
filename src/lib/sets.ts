/** Listings sold as a top and a bottom: the price of the set, so cards, titles and the product page all agree. */
/** "Top (Black)" → { base: "Top", colour: "Black" }. Pieces can carry the colour in stock in brackets. */
export function splitPiece(name: string): { base: string; colour: string | null } {
  const m = name.match(/^(.*?)[\s,]*\(([^()]+)\)\s*$/);
  return m ? { base: m[1].trim(), colour: m[2].trim() } : { base: name.trim(), colour: null };
}
/** A trouser: "Bottom", "Trouser", "Lower", with or without a colour. */
export const isBottom = (name: string) => /^(bottom|trousers?|lower)$/i.test(splitPiece(name).base);
/** A top: "Top", "Round neck top", "Top, Round neck", with or without a colour. */
export const isTop = (name: string) => /\btop\b/i.test(splitPiece(name).base);
/** "Set (Top + Bottom)", plus the colour when both pieces share one: "Set (Top + Bottom) (Black)". */
export function setName(top: string, bottom: string) {
  const t = splitPiece(top), b = splitPiece(bottom);
  const colour = t.colour && t.colour === b.colour ? t.colour : null;
  return `Set (${colour ? t.base : top} + ${colour ? b.base : bottom})${colour ? ` (${colour})` : ""}`;
}
const BOTTOM = { test: isBottom };
const TOP = { test: isTop };
type V = { option1: string; option2: string; price: number; mrp: number; stock: number };

/** The cheapest in-stock set (a top + the bottom of its colour, same size, or a set the owner lists as its own), or the cheapest set at all when none is in stock. */
export function cheapestSet(vs: V[]): { price: number; mrp: number; piece: number } | null {
  const choices = pieceChoices([...new Set(vs.map((v) => v.option2))]) ?? [];
  const sets: { price: number; mrp: number; stock: number }[] = [];
  for (const c of choices) {
    if (c.set) {
      for (const t of vs.filter((v) => v.option2 === c.set![0])) {
        const b = vs.find((v) => v.option2 === c.set![1] && v.option1 === t.option1);
        if (b) sets.push({ price: t.price + b.price, mrp: t.mrp + b.mrp, stock: Math.min(t.stock, b.stock) });
      }
    } else if (isSetName(c.name)) sets.push(...vs.filter((v) => v.option2 === c.name));
  }
  if (!sets.length) return null;
  const pool = sets.some((s) => s.stock > 0) ? sets.filter((s) => s.stock > 0) : sets;
  const best = pool.reduce((a, s) => (s.price < a.price ? s : a));
  const pieces = vs.filter((v) => (TOP.test(v.option2) || BOTTOM.test(v.option2)) && !isSetName(v.option2) && (v.stock > 0 || !pool.some((s) => s.stock > 0)));
  return { price: best.price, mrp: best.mrp, piece: pieces.length ? Math.min(...pieces.map((v) => v.price)) : best.price };
}

/** "Set (Top + Bottom)" is a name, not a colour; "Set (Black)" is a set in black. */
export function parseChoice(name: string): { base: string; colour: string | null } {
  const sp = splitPiece(name);
  return sp.colour && sp.colour.includes("+") ? { base: name.trim(), colour: null } : sp;
}
/** A set the owner lists as its own piece ("Set", "Set (Black)"), with its own stock. */
export const isSetName = (name: string) => /^set\b/i.test(parseChoice(name).base);

export type PieceChoice = { name: string; base: string; colour: string | null; set: [string, string] | null };
/**
 * What the shopper picks from, for a listing sold as pieces: first the piece (Set, Top, Bottom), then the
 * colours that piece comes in. Each top is offered with the bottom of the same colour as an automatic set,
 * unless the owner already lists a set of their own in that colour. Not pieces: null.
 */
export function pieceChoices(options: string[]): PieceChoice[] | null {
  if (!options.some((n) => isTop(n) || isBottom(n) || isSetName(n))) return null;
  const real: PieceChoice[] = options.map((n) => ({ name: n, ...parseChoice(n), set: null }));
  const bottoms = real.filter((c) => isBottom(c.name));
  const autos: PieceChoice[] = [];
  for (const t of real.filter((c) => isTop(c.name) && !isSetName(c.name))) {
    const b = bottoms.find((x) => x.colour === t.colour) ?? (bottoms.length === 1 ? bottoms[0] : bottoms.find((x) => !x.colour));
    if (!b) continue;
    const colour = t.colour && t.colour === b.colour ? t.colour : null;
    if (real.some((r) => isSetName(r.name) && r.colour === (colour ?? t.colour))) continue;
    const name = setName(t.name, b.name);
    if (autos.some((a) => a.name === name)) continue;
    autos.push({ name, base: colour ? `Set (${t.base} + ${b.base})` : name, colour, set: [t.name, b.name] });
  }
  // An owner's own "Set (Grey)" sits under the same Set button as the automatic ones.
  const topBases = [...new Set(real.filter((c) => isTop(c.name) && !isSetName(c.name)).map((c) => c.base))];
  const setLabel = topBases.length === 1 && bottoms.length ? `Set (${topBases[0]} + ${bottoms[0].base})` : null;
  for (const r of real) if (setLabel && /^set$/i.test(r.base)) r.base = setLabel;
  const all = [...autos, ...real];
  // Sets first, then tops, then bottoms, each piece's colours kept together.
  const bases = [...new Set(all.map((c) => c.base))].sort((a, b) => Number(/^set\b/i.test(b)) - Number(/^set\b/i.test(a)));
  return bases.flatMap((b) => all.filter((c) => c.base === b));
}
