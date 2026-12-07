import { describe, expect, it } from "vitest";
import { siblingsOf } from "@/lib/siblings";

const card = (id: string, name: string, extra: Partial<{ colors: { name: string; hex: string | null }[]; pack: unknown; inStock: boolean; categoryId: string }> = {}) =>
  ({ id, name, slug: id, categoryId: "c", inStock: true, colors: [], ...extra });
describe("listings split by colour, age or pack link to each other", () => {
  const lyra = [
    card("w", "Lux Lyra Premium Straight Pant – White", { colors: [{ name: "White", hex: "#fff" }] }),
    card("r", "Lux Lyra Premium Straight Pant – Red", { colors: [{ name: "Red", hex: "#b00" }], inStock: false }),
    card("p3", "Lux Lyra Premium Straight Pant – Pick any 3", { pack: { pieces: 3 }, colors: [{ name: "White", hex: "#fff" }] }),
    card("cb", "Lux Lyra Pant Combo – White + Red"),
  ];
  it("colours with swatches, then the packs; combos are a different family", () => {
    const s = siblingsOf({ id: "w", name: "Lux Lyra Premium Straight Pant – White", categoryId: "c" }, lyra)!;
    expect(s.title).toBe("Colour");
    expect(s.items.map((i) => [i.label, i.hex, i.current, i.inStock])).toEqual([["White", "#fff", true, true], ["Red", "#b00", false, false]]);
    expect(s.others?.title).toBe("Save more");
    expect(s.others?.items.map((i) => i.label)).toEqual(["Pick any 3"]);
    // On the pack's own page: no colour buttons (it has its own colour picker), the single colours offered quietly.
    const pk = siblingsOf({ id: "p3", name: "Lux Lyra Premium Straight Pant – Pick any 3", categoryId: "c" }, lyra)!;
    expect(pk.items).toEqual([]);
    const two = siblingsOf({ id: "p3", name: "Lux Lyra Premium Straight Pant – Pick any 3", categoryId: "c" }, [...lyra, card("p4", "Lux Lyra Premium Straight Pant – Pick any 4", { pack: { pieces: 4 } })])!;
    expect(two.title).toBe("Pack");
    expect(pk.others?.title).toBe("Just one?");
    expect(pk.others?.items.map((i) => i.label)).toEqual(["White", "Red"]);
  });
  it("ages and packs get their own title", () => {
    const ns = [card("a", "Night Suit – 1–1.5 Years"), card("b", "Night Suit – 2–3 Years")];
    expect(siblingsOf({ id: "a", name: "Night Suit – 1–1.5 Years", categoryId: "c" }, ns)!.title).toBe("Age");
    const br = [card("x", "Brief – Pack of 2"), card("y", "Brief – Pack of 4")];
    expect(siblingsOf({ id: "x", name: "Brief – Pack of 2", categoryId: "c" }, br)!.title).toBe("Pack");
  });
  it("nothing for a listing on its own, or in another category", () => {
    expect(siblingsOf({ id: "z", name: "Classic Vest", categoryId: "c" }, lyra)).toBeNull();
    expect(siblingsOf({ id: "x", name: "Brief – Pack of 2", categoryId: "c" }, [card("x", "Brief – Pack of 2"), card("y", "Brief – Pack of 4", { categoryId: "other" })])).toBeNull();
  });
});
