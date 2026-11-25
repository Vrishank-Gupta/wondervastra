/**
 * The store's service promises, worded once and switched by Settings, so a promise only appears while it's
 * true: "Ships within 24 hours" needs "You pack and send within" at 1 day (or 0), and "Cash on delivery"
 * needs the cash-on-delivery tick-box. Used by the top strip, home, listings, product cards, the product
 * page, checkout and the FAQ.
 */
import type { StoreSettings } from "./settings";

export function perks(s: Pick<StoreSettings, "dispatchDays" | "codEnabled" | "codFee" | "codMaxOrder">) {
  const fast = s.dispatchDays <= 1;
  return {
    /** Packed and handed to the courier within a day. */
    fastShipping: fast,
    shipping: s.dispatchDays === 0 ? "Ships today" : fast ? "Ships within 24 hours" : `Ships within ${s.dispatchDays} days`,
    shippingShort: s.dispatchDays === 0 ? "Ships today" : fast ? "Ships in 24 hrs" : null,
    cod: s.codEnabled,
    codLine: s.codEnabled ? `Cash on delivery available${s.codFee > 0 ? ` (₹${Math.round(s.codFee / 100)} extra)` : ""}` : null,
  };
}
export type Perks = ReturnType<typeof perks>;
