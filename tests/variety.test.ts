import { describe, expect, it } from "vitest";
import { familyOf, interleave, tilePhoto, varied } from "@/lib/variety";

const c = (id: string, name: string) => ({ id, name });
describe("home rows show a mix", () => {
  it("the ages of a night suit and Lyra colours and combos are one family each", () => {
    expect(familyOf("Kids Soft Cotton Night Suit – 1–1.5 Years")).toBe(familyOf("Kids Soft Cotton Night Suit – 8–9 Years"));
    expect(familyOf("Lux Lyra Pant Combo – White + Black")).toBe(familyOf("Lux Lyra Premium Straight Pant – White"));
    expect(familyOf("Dollar Bigboss Brief (Frenchie) – Pack of 4")).not.toBe(familyOf("Dollar Bigboss Long Trunk (H-Shape) – Pack of 2"));
  });
  it("one of each family first, then the rest", () => {
    const list = [c("1", "Night Suit – 1 Y"), c("2", "Night Suit – 2 Y"), c("3", "Thermal Warmer"), c("4", "Night Suit – 3 Y")];
    expect(varied(list, 3).map((x) => x.id)).toEqual(["1", "3", "2"]);
  });
  it("All takes turns between Men, Women and Kids", () => {
    const men = [c("m1", "Brief – Pack of 2"), c("m2", "Trunk – Pack of 2")];
    const women = [c("w1", "Lux Lyra Premium Straight Pant – White"), c("w2", "Lux Lyra Pant Combo – White + Black")];
    const kids = [c("k1", "Night Suit – 1 Y"), c("k2", "Night Suit – 2 Y"), c("k3", "Kids Thermal")];
    expect(interleave([men, women, kids], 5).map((x) => x.id)).toEqual(["m1", "w1", "k1", "m2", "k3"]);
  });
});

describe("category and brand tiles", () => {
  it("use a single item's photo, not a combo or pack cover", () => {
    const pick = { images: [{ url: "pick-any-3.jpg" }], pack: { pieces: 3, price: 1 }, readyPacks: [] };
    const combo = { images: [{ url: "combo.jpg" }], pack: null, readyPacks: [2] };
    const single = { images: [{ url: "white.jpg" }], pack: null, readyPacks: [] };
    expect(tilePhoto([pick, combo, single])).toBe("white.jpg");
    expect(tilePhoto([pick, combo])).toBe("pick-any-3.jpg");
    expect(tilePhoto([])).toBeNull();
  });
});
