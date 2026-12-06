/**
 * Product feed for Google Merchant Center (free listings on Google Shopping, Search and Images).
 * Add this address once in Merchant Center as a scheduled fetch: https://wondervastra.in/feeds/google.xml
 * One entry per thing a shopper can buy in one tap: each piece and each set, per size. Kids' listings
 * are sold in twos, so only their sets go in the feed (a single piece can't be bought alone).
 */
import { getBuyables } from "@/lib/buyables";
import { getActiveCategories } from "@/lib/catalog";
import { getSettings } from "@/lib/settings";
import { sizeKey } from "@/lib/utils";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const inr = (paise: number) => `${(paise / 100).toFixed(2)} INR`;

export async function GET() {
  const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://wondervastra.in").replace(/\/$/, "");
  const abs = (u: string) => (u.startsWith("http") ? u : `${site}${u.startsWith("/") ? "" : "/"}${u}`);
  const [items, s, cats] = await Promise.all([getBuyables(), getSettings(), getActiveCategories()]);
  // Who it's for and what kind of clothing it is, from its category (and main category).
  const catOf = (slug: string) => cats.find((c) => c.slug === slug);
  const kindText = (slug: string) => { const c = catOf(slug); const parent = c?.parentId ? cats.find((x) => x.id === c.parentId) : null; return `${parent?.name ?? ""} ${c?.name ?? slug}`.toLowerCase(); };
  const googleCategory = (slug: string) => {
    const t = kindText(slug);
    const C = "Apparel &amp; Accessories &gt; Clothing";
    if (/thermal|warmer|long john/.test(t)) return `${C} &gt; Underwear &amp; Socks &gt; Long Johns`;
    if (/sock/.test(t)) return `${C} &gt; Underwear &amp; Socks &gt; Socks`;
    if (/night|pyjama|pajama|sleep|lounge/.test(t)) return `${C} &gt; Sleepwear &amp; Loungewear &gt; Pajamas`;
    if (/vest|undershirt|baniyan|banian/.test(t)) return `${C} &gt; Underwear &amp; Socks &gt; Undershirts`;
    if (/brief|trunk|boxer|underwear|innerwear|panty|panties|bra\b|under ?garment/.test(t)) return `${C} &gt; Underwear &amp; Socks &gt; Underwear`;
    if (/legging|jegging|pant|trouser|lower/.test(t)) return `${C} &gt; Pants`;
    return C;
  };
  const gender = (slug: string, kids: boolean) => { const a = catOf(slug)?.audience; return kids || a === "kids" ? "unisex" : a === "women" ? "female" : a === "men" ? "male" : "unisex"; };
  const entries: string[] = [];
  for (const b of items) {
    if (!b.images.length) continue; // Google rejects products without a photo
    // Make-your-own packs: one entry per size for the smallest pack, as a multipack at the pack price.
    const pack = b.packs[0];
    const packEntries = pack ? [...new Set(b.choices.map((c) => c.size))].map((size) => {
      const own = b.choices.filter((c) => c.size === size && c.pieces === 1);
      const dear = Math.max(...own.map((c) => c.price)), mrp = Math.max(...own.map((c) => c.mrp));
      return { pick: `Pack of ${pack.pieces}`, size, variantIds: [`${b.id}-pack${pack.pieces}`, sizeKey(size).replace(/\W+/g, "")], pieces: pack.pieces, price: Math.min(pack.price, pack.pieces * dear), mrp: Math.max(mrp * pack.pieces, pack.price), stock: own.reduce((a, c) => a + c.stock, 0) >= pack.pieces ? 1 : 0, sku: null, isSet: false, multipack: pack.pieces };
    }) : [];
    for (const c of [...b.choices.map((x) => ({ ...x, multipack: 0 })), ...packEntries]) {
      if (b.minPieces > 1 && c.pieces < b.minPieces) continue;
      const what = c.pick;
      const colour = c.pick.match(/\(([^()]+)\)\s*$/)?.[1];
      const title = `${b.fullName} ${what}, ${sizeKey(c.size)}`.slice(0, 150);
      const link = `${site}/p/${b.slug}?${new URLSearchParams(c.multipack ? { size: c.size } : { size: c.size, pick: c.pick })}`;
      const desc = `${b.description || b.fullName}${c.isSet ? " This set has one top and one bottom in the same size." : ""} Free delivery in Delhi NCR. Returnable within ${s.returnWindowDays} days of delivery.`;
      const sale = c.price < c.mrp;
      entries.push(`<item>
<g:id>${esc(c.variantIds.join("-"))}</g:id>
<g:item_group_id>${esc(b.id)}</g:item_group_id>
<g:title>${esc(title)}</g:title>
<g:description>${esc(desc.slice(0, 5000))}</g:description>
<g:link>${esc(link)}</g:link>
<g:image_link>${esc(abs(b.images[0]))}</g:image_link>
${b.images.slice(1, 11).map((u) => `<g:additional_image_link>${esc(abs(u))}</g:additional_image_link>`).join("\n")}
<g:availability>${c.stock > 0 ? "in_stock" : "out_of_stock"}</g:availability>
<g:price>${inr(sale ? c.mrp : c.price)}</g:price>
${sale ? `<g:sale_price>${inr(c.price)}</g:sale_price>` : ""}
<g:condition>new</g:condition>
${b.brand ? `<g:brand>${esc(b.brand)}</g:brand>` : ""}
<g:identifier_exists>no</g:identifier_exists>
${c.sku ? `<g:mpn>${esc(c.sku)}</g:mpn>` : ""}
<g:google_product_category>${googleCategory(b.categorySlug)}</g:google_product_category>
<g:product_type>${esc(b.categoryName)}</g:product_type>
<g:age_group>${b.kids ? "kids" : "adult"}</g:age_group>
<g:gender>${gender(b.categorySlug, b.kids)}</g:gender>
${colour && !/\+/.test(colour) ? `<g:color>${esc(colour)}</g:color>\n` : ""}<g:size>${esc(sizeKey(c.size))}</g:size>
<g:size_system>IN</g:size_system>
${c.isSet ? "<g:is_bundle>yes</g:is_bundle>" : ""}${c.multipack ? `<g:multipack>${c.multipack}</g:multipack>` : ""}
<g:shipping><g:country>IN</g:country><g:service>Free delivery</g:service><g:price>0.00 INR</g:price></g:shipping>
</item>`.replace(/\n{2,}/g, "\n"));
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${esc(s.storeName || "WonderVastra")}</title>
<link>${site}</link>
<description>${esc(s.tagline || "Original branded clothing, below MRP")}</description>
${entries.join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=900" } });
}
