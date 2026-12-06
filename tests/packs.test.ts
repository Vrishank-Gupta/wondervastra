import { describe, expect, it } from "vitest";
import { packTotal, priceCart, type OfferRule, type PriceLine } from "@/lib/pricing";

const PACKS = [{ pieces: 3, price: 49900 }, { pieces: 5, price: 74900 }];
const line = (o: Partial<PriceLine> = {}): PriceLine => ({ key: "v1", productId: "socks", categoryId: "c", basePrice: 19900, compareAt: 25000, qty: 1, deliveryMode: "free", deliveryCharge: 0, packs: PACKS, ...o });
const cart = (lines: PriceLine[], offers: OfferRule[] = []) => priceCart({ lines, sales: [], offers, shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });

describe("make-your-own packs", () => {
  it("charges the pack price for a full pack, mixing colours and sizes", () => {
    const q = cart([line({ qty: 2 }), line({ key: "v2", qty: 1 })]);
    expect(q.subtotal).toBe(3 * 19900);
    expect(q.packSaving).toBe(3 * 19900 - 49900);
    expect(q.total).toBe(49900);
    expect(q.totalSavings).toBe(3 * 25000 - 49900);
  });
  it("uses the cheapest mix of packs, with leftovers at the single price", () => {
    expect(packTotal(Array(4).fill(19900), PACKS)).toBe(49900 + 19900);
    expect(packTotal(Array(5).fill(19900), PACKS)).toBe(74900);
    expect(packTotal(Array(6).fill(19900), PACKS)).toBe(74900 + 19900); // a 5 + 1 single (₹948) beats two 3s (₹998)
    expect(packTotal(Array(8).fill(19900), PACKS)).toBe(74900 + 49900);
    expect(packTotal(Array(2).fill(19900), PACKS)).toBe(2 * 19900);
  });
  it("puts the dearer pieces into the pack", () => {
    // XXL costs more: the pack covers the XXL pieces, the cheap one is left single.
    expect(packTotal([25900, 25900, 25900, 19900], PACKS)).toBe(49900 + 19900);
  });
  it("never charges more than single prices (a pack dearer than its pieces is ignored)", () => {
    expect(packTotal(Array(3).fill(9900), PACKS)).toBe(3 * 9900);
    expect(cart([line({ basePrice: 9900, qty: 3 })]).packSaving).toBe(0);
  });
  it("ignores broken pack rows", () => {
    expect(packTotal(Array(3).fill(19900), [{ pieces: 0, price: 100 }, { pieces: 3, price: 0 }, { pieces: 2.5, price: 1 }])).toBe(3 * 19900);
  });
  it("keeps other listings at their own price", () => {
    const q = cart([line({ qty: 3 }), line({ key: "t1", productId: "thermal", basePrice: 50000, packs: null })]);
    expect(q.packSaving).toBe(3 * 19900 - 49900);
    expect(q.total).toBe(49900 + 50000);
  });
  it("cart offers leave combos out: no further discount on a pack, and it doesn't count towards one", () => {
    const offer: OfferRule = { id: "o", name: "₹600+ 10% off", type: "percent", value: 10, minSubtotal: 60000, combinesWithCoupons: true, active: true };
    expect(cart([line({ qty: 3 })], [offer]).offer).toBeNull();
    // ₹499 pack + ₹200 thermal: only the ₹200 counts, so the ₹600 offer isn't reached.
    expect(cart([line({ qty: 3 }), line({ key: "t1", productId: "thermal", basePrice: 20000, packs: null })], [offer]).offer).toBeNull();
    // ₹499 pack + ₹700 thermal: 10% of the thermal only.
    const q = cart([line({ qty: 3 }), line({ key: "t1", productId: "thermal", basePrice: 70000, packs: null })], [offer]);
    expect(q.offerBase).toBe(70000);
    expect(q.offer?.discount).toBe(7000);
    expect(q.total).toBe(49900 + 70000 - 7000);
  });
  it("a single piece of a pack listing (no pack price) still gets offers", () => {
    const offer: OfferRule = { id: "o", name: "10% off", type: "percent", value: 10, minSubtotal: 0, combinesWithCoupons: true, active: true };
    expect(cart([line({ qty: 1 })], [offer]).offer?.discount).toBe(Math.round(19900 / 1000) * 100);
  });
  it("ready-made combos ('Pack of 4') take no offer and don't count towards one; free delivery still counts them", () => {
    const pct: OfferRule = { id: "p", name: "₹500+ 10% off", type: "percent", value: 10, minSubtotal: 50000, combinesWithCoupons: true, active: true };
    const ship: OfferRule = { id: "s", name: "Free delivery over ₹500", type: "free_shipping", value: 0, minSubtotal: 50000, combinesWithCoupons: true, active: true };
    const q = priceCart({ lines: [line({ key: "c", productId: "briefs", basePrice: 60000, packs: null, combo: true, deliveryMode: "flat", deliveryCharge: 4900 })], sales: [], offers: [pct, ship], shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });
    expect(q.offer).toBeNull();
    expect(q.offerBase).toBe(0);
    expect(q.offerPieces).toBe(0);
    expect(q.shipping).toBe(0);
    expect(q.total).toBe(60000);
    const pieceOffer: OfferRule = { id: "n", name: "Any 3: 10% off", type: "percent", value: 10, minSubtotal: 0, minPieces: 3, combinesWithCoupons: true, active: true };
    const mixed = priceCart({ lines: [line({ key: "c", productId: "briefs", basePrice: 60000, qty: 2, packs: null, combo: true }), line({ key: "t", productId: "tee", basePrice: 30000, packs: null })], sales: [], offers: [pieceOffer], shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });
    expect(mixed.offer).toBeNull(); // 2 combos + 1 tee is 1 piece towards "any 3"
    expect(mixed.nextOffer?.piecesLeft).toBe(2);
  });
});

import { rangeShort } from "@/lib/seo";
describe("store wording across ranges", () => {
  it("keeps who thermals are for, then names other ranges by kind", () => {
    expect(rangeShort(["Kids' Thermals", "Men's Thermals"])).toBe("kids' & men's thermals");
    expect(rangeShort(["Kids' Thermals", "Men's Thermals", "Women's Thermals", "Women's Leggings", "Kids' Night Suits", "Men's Socks", "Men's Innerwear"]))
      .toBe("kids', men's & women's thermals, leggings, night suits, socks & innerwear");
    expect(rangeShort(["Women's Leggings"])).toBe("leggings");
    expect(rangeShort(["Men's Socks", "Kids' Socks"])).toBe("socks");
  });
});

import { returnValue } from "@/lib/returns";
import { gstBreakup } from "@/lib/gst";
describe("pack savings stay with the pack's pieces", () => {
  // 3 socks at ₹500 (pack of 3 = ₹1200) + a ₹1500 jacket, then a ₹270 cart offer (10% of ₹2700).
  const q = priceCart({
    lines: [line({ key: "s1", basePrice: 50000, qty: 2, packs: [{ pieces: 3, price: 120000 }] }), line({ key: "s2", basePrice: 50000, qty: 1, packs: [{ pieces: 3, price: 120000 }] }), line({ key: "j", productId: "jacket", basePrice: 150000, packs: null })],
    sales: [], offers: [{ id: "o", name: "10% off", type: "percent", value: 10, minSubtotal: 0, combinesWithCoupons: true, active: true }], shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5,
  });
  it("splits the saving over the pack's lines only, adding up exactly; the offer is on the jacket only", () => {
    expect(q.packSaving).toBe(30000);
    expect(q.packShares).toEqual({ s1: 20000, s2: 10000 });
    expect(q.offer?.discount).toBe(15000);
    expect(q.total).toBe(120000 + 150000 - 15000);
  });
  const order = { subtotal: q.subtotal, total: q.total, refundedTotal: 0 };
  const items = [
    { id: "s1", unitPrice: 50000, qty: 2, packDiscount: q.packShares.s1, variantLabel: "Black" },
    { id: "s2", unitPrice: 50000, qty: 1, packDiscount: q.packShares.s2, variantLabel: "Navy" },
    { id: "j", unitPrice: 150000, qty: 1, packDiscount: 0, variantLabel: "M" },
  ];
  it("refunds the jacket at its own price less its share of the offer", () => {
    expect(returnValue({ items: [{ itemId: "j", qty: 1 }] } as never, order, items)).toBe(135000); // ₹1500 − 10%
  });
  it("refunds the pack at what it cost, not at single prices", () => {
    expect(returnValue({ items: [{ itemId: "s1", qty: 2 }, { itemId: "s2", qty: 1 }] } as never, order, items)).toBe(120000); // the pack price, no offer on it
  });
  it("the whole order refunds to exactly what was paid", () => {
    expect(returnValue({ items: [{ itemId: "s1", qty: 2 }, { itemId: "s2", qty: 1 }, { itemId: "j", qty: 1 }] } as never, order, items)).toBe(q.total);
  });
  it("GST: the pack saving lowers only the pack lines' value", () => {
    const g = gstBreakup({ items: items.map((i) => ({ name: i.id, hsnCode: null, ...i, combo: isComboItem(i) })), discount: 15000, charges: 0, sellerState: "Delhi", buyerState: "Delhi" });
    const gross = Object.fromEntries(g.lines.map((l) => [l.name, l.gross]));
    expect(gross.j).toBe(135000);
    expect(gross.s1 + gross.s2).toBe(120000);
  });
});

import { idsFor, rangesFor } from "@/lib/ranges";
describe("Men / Women / Kids grouping", () => {
  const cats = [
    { id: "socks", parentId: null, audience: "men" }, { id: "ankle", parentId: "socks", audience: "men" }, { id: "kidsocks", parentId: "socks", audience: "kids" },
    { id: "leg", parentId: null, audience: "women" }, { id: "hand", parentId: null, audience: "all" },
  ];
  it("puts a sub-category under its own audience, with its main category", () => {
    expect(rangesFor(cats, "kids").map((r) => [r.id, r.subs.map((s) => s.id)])).toEqual([["socks", ["kidsocks"]], ["hand", []]]);
    expect(rangesFor(cats, "men").map((r) => [r.id, r.subs.map((s) => s.id)])).toEqual([["socks", ["ankle"]], ["hand", []]]);
    expect(rangesFor(cats, "women").map((r) => r.id)).toEqual(["leg", "hand"]);
  });
  it("lists products from exactly the matching categories", () => {
    expect([...idsFor(cats, "kids")].sort()).toEqual(["hand", "kidsocks"]);
    expect([...idsFor(cats, "men")].sort()).toEqual(["ankle", "hand", "socks"]);
  });
});

describe("coupons and packs", () => {
  it("a 'not for sale items' coupon skips pieces bought at a pack price", () => {
    const coupon = { code: "NOSALE", type: "percent" as const, value: 10, minSubtotal: 0, excludeSaleItems: true, active: true };
    const q = priceCart({ lines: [line({ qty: 3 }), line({ key: "t", productId: "tee", basePrice: 50000, packs: null })], sales: [], offers: [], coupon, shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });
    expect(q.coupon?.discount).toBe(5000);
    const only = priceCart({ lines: [line({ qty: 3 })], sales: [], offers: [], coupon, shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });
    expect(only.couponError).toMatch(/combo/);
  });
});

import { isComboItem } from "@/lib/combos";
describe("ready-made combos in coupons and refunds", () => {
  it("a coupon skips combo lines and applies to the rest", () => {
    const coupon = { code: "TEN", type: "percent" as const, value: 10, minSubtotal: 0, excludeSaleItems: false, active: true };
    const q = priceCart({ lines: [line({ key: "c", productId: "vests", basePrice: 52000, packs: null, combo: true }), line({ key: "t", productId: "tee", basePrice: 40000, packs: null })], sales: [], offers: [], coupon, shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });
    expect(q.coupon?.discount).toBe(4000);
    expect(q.total).toBe(52000 + 40000 - 4000);
    const only = priceCart({ lines: [line({ key: "c", productId: "vests", basePrice: 52000, packs: null, combo: true })], sales: [], offers: [], coupon, shippingCombine: "highest", codFee: 0, paymentMethod: "razorpay", now: 5 });
    expect(only.coupon).toBeNull();
    expect(only.couponError).toMatch(/combo/);
  });
  it("knows a combo order line by its pack saving or its 'Pack of N' label", () => {
    expect(isComboItem({ packDiscount: 0, variantLabel: "Pack of 4 · Size 95 cm" })).toBe(true);
    expect(isComboItem({ packDiscount: 4900, variantLabel: "Black" })).toBe(true);
    expect(isComboItem({ packDiscount: 0, variantLabel: "Black · M" })).toBe(false);
  });
  it("refunds a returned combo at what it cost and the rest at its discounted value", () => {
    // ₹520 pack of 4 vests (combo) + ₹400 tee with a 10% coupon (₹40 off the tee only): paid ₹880.
    const order = { subtotal: 92000, total: 88000, refundedTotal: 0 };
    const items = [{ id: "c", unitPrice: 52000, qty: 1, packDiscount: 0, variantLabel: "Pack of 4 · Size 90 cm" }, { id: "t", unitPrice: 40000, qty: 1, packDiscount: 0, variantLabel: "M" }];
    expect(returnValue({ items: [{ itemId: "c", qty: 1 }] } as never, order, items)).toBe(52000);
    expect(returnValue({ items: [{ itemId: "t", qty: 1 }] } as never, order, items)).toBe(36000);
    expect(returnValue({ items: [{ itemId: "c", qty: 1 }, { itemId: "t", qty: 1 }] } as never, order, items)).toBe(88000);
  });
});
