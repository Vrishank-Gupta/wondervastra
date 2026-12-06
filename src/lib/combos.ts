import { colourHex } from "./listing-presets";

/**
 * Ready-made combos are options named "Pack of 2: White + Black": one option with its own price and stock,
 * whose colours can still be shown (a split swatch) and read by people and search.
 */
export function comboName(colours: string[]) {
  return `Pack of ${colours.length}: ${colours.map((c) => c.trim()).join(" + ")}`;
}
export function parseCombo(name: string): { pieces: number; colours: string[] } | null {
  const m = name.match(/^pack of (\d{1,2})\s*:\s*(.+)$/i);
  if (!m) return null;
  const colours = m[2].split("+").map((c) => c.trim()).filter(Boolean);
  return colours.length ? { pieces: Number(m[1]), colours } : null;
}
/** How many pieces a ready-made pack option holds: "Pack of 4" or "Pack of 2: White + Black" → 4 / 2; anything else → null. */
export function readyPackPieces(name: string): number | null {
  const m = name.trim().match(/^pack of (\d{1,2})\b/i);
  return m ? Number(m[1]) : null;
}
/** An order line bought at a combo price: a make-your-own pack piece, or a ready-made "Pack of 4". No cart discount is shared onto it. */
export function isComboItem(i: { packDiscount?: number | null; variantLabel?: string | null }) {
  return (i.packDiscount ?? 0) > 0 || /\bpack of \d{1,2}\b/i.test(i.variantLabel ?? "");
}
/** A swatch for an option: plain colour, or equal stripes for a combo's colours. */
export function swatchFor(name: string, hex?: string | null) {
  const c = parseCombo(name);
  if (!c || c.colours.length < 2) return hex || colourHex(name);
  const step = 100 / c.colours.length;
  return `linear-gradient(135deg, ${c.colours.map((x, i) => `${colourHex(x)} ${i * step}% ${(i + 1) * step}%`).join(", ")})`;
}
