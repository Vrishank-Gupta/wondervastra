/**
 * Listing addresses that changed after they were shared. An old /p/… link sends people to the new one
 * (a permanent redirect) instead of a "not found" page. Add a line here whenever a live listing is renamed.
 */
export const PRODUCT_REDIRECTS: Record<string, string> = {
  // 6 Dec 2026: renamed to the owner's wording.
  "lux-lyra-premium-pant": "lux-lyra-premium-straight-pant",
  "dollar-bigboss-trunk-h-shape": "dollar-bigboss-long-trunk-h-shape",
  "dollar-long-cotton-socks": "dollar-bigboss-gents-full-socks",
};
