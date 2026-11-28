import { describe, expect, it } from "vitest";
import { cheapestSet, pieceChoices } from "@/lib/sets";

describe("pieceChoices", () => {
  it("is null for a listing sold by colour", () => {
    expect(pieceChoices(["Black", "Navy"])).toBeNull();
  });
  it("groups each piece with its colours, a set per colour first", () => {
    const c = pieceChoices(["Top (Black)", "Bottom (Black)", "Top (Navy)", "Bottom (Navy)"])!;
    expect([...new Set(c.map((x) => x.base))]).toEqual(["Set (Top + Bottom)", "Top", "Bottom"]);
    expect(c.filter((x) => x.base === "Top").map((x) => x.colour)).toEqual(["Black", "Navy"]);
    expect(c.find((x) => x.name === "Set (Top + Bottom) (Navy)")?.set).toEqual(["Top (Navy)", "Bottom (Navy)"]);
  });
  it("uses the owner's own set instead of an automatic one in that colour", () => {
    const c = pieceChoices(["Round Neck Top (Grey Melange)", "Bottom (Grey Melange)", "Set (Grey Melange)"])!;
    expect(c.filter((x) => x.set)).toEqual([]);
    expect([...new Set(c.map((x) => x.base))]).toEqual(["Set (Round Neck Top + Bottom)", "Round Neck Top", "Bottom"]);
  });
  it("keeps sets for pieces without colours", () => {
    const c = pieceChoices(["Round neck top", "Bottom"])!;
    expect(c[0]).toMatchObject({ name: "Set (Round neck top + Bottom)", colour: null });
  });
});

describe("cheapestSet", () => {
  it("pairs a top only with the bottom of its colour", () => {
    const v = (option2: string, price: number) => ({ option1: "M", option2, price, mrp: price * 2, stock: 3 });
    expect(cheapestSet([v("Top (Black)", 100), v("Bottom (Black)", 300), v("Top (Navy)", 250), v("Bottom (Navy)", 50)])?.price).toBe(300);
  });
});
