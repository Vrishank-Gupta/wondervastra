import { describe, expect, it } from "vitest";
import { audienceValue, idsFor, rangesFor, whoOf, whoSet } from "@/lib/ranges";

const cats = [
  { id: "mt", name: "Men's Thermals", audience: "men", parentId: null },
  { id: "socks", name: "Socks", audience: "men,women", parentId: null },
  { id: "ankle", name: "Ankle socks", audience: null, parentId: "socks" },
  { id: "kt", name: "Kids' Thermals", audience: "kids", parentId: null },
  { id: "bag", name: "Bags", audience: "all", parentId: null },
];

describe("a category in more than one group (socks for men and women)", () => {
  it("reads and writes the stored choice", () => {
    expect(whoSet("men,women")).toEqual(["men", "women"]);
    expect(whoSet("all")).toEqual(["men", "women", "kids"]);
    expect(whoSet(null)).toEqual([]);
    expect(audienceValue(["women", "men"])).toBe("men,women");
    expect(audienceValue(["men", "women", "kids"])).toBe("all");
    expect(audienceValue([])).toBeNull();
  });
  it("shows under each group it's ticked for, and not the others", () => {
    expect(rangesFor(cats, "men").map((c) => c.id)).toEqual(["mt", "socks", "bag"]);
    expect(rangesFor(cats, "women").map((c) => c.id)).toEqual(["socks", "bag"]);
    expect(rangesFor(cats, "kids").map((c) => c.id)).toEqual(["kt", "bag"]);
    // Its types (Ankle socks) come with it.
    expect([...idsFor(cats, "women")]).toEqual(expect.arrayContaining(["socks", "ankle"]));
    expect(idsFor(cats, "kids").has("ankle")).toBe(false);
  });
  it("breadcrumbs name a group only when there's exactly one", () => {
    expect(whoOf({ audience: "men" })).toBe("men");
    expect(whoOf({ audience: "men,women" })).toBeNull();
  });
});

import { readyPackPieces } from "@/lib/combos";
describe("ready-made pack options", () => {
  it("reads how many pieces a pack option holds, and nothing else", () => {
    expect(readyPackPieces("Pack of 4")).toBe(4);
    expect(readyPackPieces("pack of 2: White + Black")).toBe(2);
    expect(readyPackPieces("Pack of 10")).toBe(10);
    expect(readyPackPieces("Black")).toBeNull();
    expect(readyPackPieces("Top (Pack of 2)")).toBeNull();
    expect(readyPackPieces("Package")).toBeNull();
  });
});
