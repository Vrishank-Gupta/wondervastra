import { describe, expect, it } from "vitest";
import { searchMatch } from "@/lib/search";

const m = (q: string, text: string, name = text) => searchMatch(q, text, name).matches;
describe("shop search", () => {
  const womensThermal = "Dollar Dollar Ultra Women Thermal Women's Thermals women";
  const mensThermal = "Lux Lux Inferno Men's Thermal Warmer Men's Thermals men";
  it("whole words: men doesn't find women", () => {
    expect(m("men thermal", womensThermal)).toBe(false);
    expect(m("men thermal", mensThermal)).toBe(true);
    expect(m("women", womensThermal)).toBe(true);
  });
  it("the store's own words and common Indian terms", () => {
    expect(m("innerwear", "Dollar Bigboss Brief (Frenchie) – Pack of 2 Briefs Men's Innerwear men")).toBe(true);
    expect(m("lycra", "Lux Lyra Premium Straight Pant – White")).toBe(true);
    expect(m("nightsuit", "Kids Soft Cotton Night Suit – 2–3 Years")).toBe(true);
    expect(m("pyjama", "Kids Soft Cotton Night Suit – 2–3 Years")).toBe(true);
    expect(m("baniyan", "Dollar Leher Vest, White Plain")).toBe(true);
    expect(m("hanky", "White Cotton Hanky Handkerchiefs")).toBe(true);
    expect(m("women socks", "Lux Nitro Ankle Seamless Cotton Socks Ankle socks Socks men women")).toBe(true);
  });
  it("one-letter typos in longer words, plurals and prefixes", () => {
    expect(m("termal", mensThermal)).toBe(true);
    expect(m("thermel", mensThermal)).toBe(true);
    expect(m("thermals", mensThermal)).toBe(true);
    expect(m("therm", mensThermal)).toBe(true);
    expect(m("zzzz", mensThermal)).toBe(false);
  });
  it("a name match ranks above a description match", () => {
    expect(searchMatch("thermal", mensThermal, "Lux Inferno Men's Thermal Warmer").score).toBeGreaterThan(searchMatch("thermal", "Socks for thermal weather", "Socks").score);
  });
});
