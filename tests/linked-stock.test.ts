import { describe, expect, it } from "vitest";
import { isLinked, linkedStock, partsOf } from "@/lib/linked-stock";

describe("linked stock (combos made of single colours)", () => {
  const stock = new Map([["white", 3], ["black", 1], ["navy", 0]]);
  it("a normal option keeps its own stock", () => {
    expect(linkedStock({ id: "x", stock: 7, parts: [] }, stock)).toBe(7);
    expect(isLinked({ parts: [] })).toBe(false);
  });
  it("a combo can be made as many times as its scarcest colour allows", () => {
    expect(linkedStock({ id: "wb", stock: 0, parts: [{ variantId: "white", qty: 1 }, { variantId: "black", qty: 1 }] }, stock)).toBe(1);
    expect(linkedStock({ id: "wn", stock: 0, parts: [{ variantId: "white", qty: 1 }, { variantId: "navy", qty: 1 }] }, stock)).toBe(0);
  });
  it("two of the same colour needs two pieces", () => {
    expect(linkedStock({ id: "ww", stock: 0, parts: [{ variantId: "white", qty: 2 }] }, stock)).toBe(1);
  });
  it("a missing or switched-off colour means none", () => {
    expect(linkedStock({ id: "wx", stock: 0, parts: [{ variantId: "white", qty: 1 }, { variantId: "gone", qty: 1 }] }, stock)).toBe(0);
  });
  it("ignores broken parts", () => {
    expect(partsOf({ parts: [{ variantId: "white", qty: 0 }, { qty: 1 }, null] })).toEqual([]);
  });
});
