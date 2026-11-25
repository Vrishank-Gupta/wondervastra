module.exports = [
"[project]/src/lib/daily-summary.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "WALLET_LOW",
    ()=>WALLET_LOW,
    "buildDailySummary",
    ()=>buildDailySummary,
    "dailySummaryHtml",
    ()=>dailySummaryHtml,
    "sendDailySummary",
    ()=>sendDailySummary
]);
/**
 * The 9 am email to the shop owner: what to pack today, parcels waiting for Delhivery, returns to decide,
 * the Delhivery wallet, stock left per size, and yesterday's visitors and sales.
 * Sent once a day by the cron trigger (see cf-worker.ts and /api/cron?job=daily).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orderItems>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .notifications>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notifications.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/email-kit.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2d$wallet$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delhivery-wallet.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
const IST = 5.5 * 3600_000;
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
/** Midnight IST at the start of the day containing `t`. */ const istMidnight = (t)=>Math.floor((t + IST) / 86_400_000) * 86_400_000 - IST;
const esc = (s)=>s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const site = ()=>(("TURBOPACK compile-time value", "http://localhost:3000") || "https://wondervastra.in").replace(/\/$/, "");
const ago = (t, now)=>{
    const h = Math.round((now - t) / 3600_000);
    return h < 1 ? "just now" : h < 48 ? `${h}h ago` : `${Math.round(h / 24)} days ago`;
};
const a = (text, url)=>`<a href="${url}" style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon};font-weight:600">${text}</a>`;
const WALLET_LOW = 30000;
/** A size with this many or fewer left is "almost gone" (amber) in the summary. */ const LOW = 2;
/** Four numbers across the top: what needs doing today. */ function tiles(t) {
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed"><tr>${t.map((x, i)=>`<td width="${100 / t.length}%" valign="top" style="padding:0 ${i < t.length - 1 ? 6 : 0}px 0 0">
<div style="border:1px solid ${x.alert ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].clay : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};background:${x.alert ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].claySoft : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].sand};border-radius:3px;padding:10px 8px;text-align:center;font-family:${FONT}">
<div style="font-size:22px;font-weight:700;color:${x.alert ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].clay : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].deep};line-height:1.1">${x.value}</div>
<div style="font-size:11px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft};margin-top:4px;line-height:1.25">${x.label}</div></div></td>`).join("")}</tr></table>`;
}
/** A section title with an optional count. */ const section = (t)=>`<p style="margin:6px 0 0;padding-top:16px;border-top:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};font-family:Georgia,serif;font-size:19px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].deep}">${t}</p>`;
/**
 * Stock left for one listing, as a grid: sizes down the side, Top / Bottom across.
 * Red = sold out, amber = 1 or 2 left, plain = fine.
 */ function stockGrid(rows) {
    const sizes = [
        ...new Set(rows.map((r)=>r.size))
    ];
    const pieces = [
        ...new Set(rows.map((r)=>r.piece))
    ];
    const cell = (r)=>{
        if (!r) return `<td align="center" style="padding:6px 4px;border-bottom:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].faint};font-family:${FONT};font-size:13px">–</td>`;
        const out = r.stock <= 0, low = !out && r.stock <= LOW;
        const [bg, fg] = out ? [
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].claySoft,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].clay
        ] : low ? [
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].amberSoft,
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].amber
        ] : [
            "#FFFFFF",
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].ink
        ];
        return `<td align="center" style="padding:6px 4px;border-bottom:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};background:${bg};color:${fg};font-family:${FONT};font-size:14px;font-weight:${out || low ? 700 : 500}">${out ? "Sold out" : r.stock}</td>`;
    };
    const first = rows[0];
    return `<div style="margin-top:12px">
<p style="margin:0 0 6px;font-family:${FONT};font-size:14px;font-weight:700;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].ink}">${esc((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withBrand"])(first.product, first.brand))}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};border-collapse:collapse">
<tr style="background:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].sand}"><td style="padding:6px 8px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">Size</td>${pieces.map((p)=>`<td align="center" style="padding:6px 4px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">${esc(p)}</td>`).join("")}</tr>
${sizes.map((s)=>`<tr><td style="padding:6px 8px;border-bottom:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};font-family:${FONT};font-size:13px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].ink};white-space:nowrap">${esc((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sizeKey"])(s))}</td>${pieces.map((p)=>cell(rows.find((r)=>r.size === s && r.piece === p))).join("")}</tr>`).join("")}
</table></div>`;
}
async function buildDailySummary(now = Date.now()) {
    const { orders, returnRequests, products, variants, brands, pageViews, siteEvents } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__["schema"];
    const today = istMidnight(now), yesterday = today - 86_400_000;
    const [toPack, waiting, returns, stock, ySales, yVisits, yAdds, wallet] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: orders.id,
            number: orders.number,
            name: orders.name,
            city: orders.city,
            total: orders.total,
            placedAt: orders.placedAt,
            createdAt: orders.createdAt
        }).from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(orders.status, [
            "confirmed",
            "packed"
        ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isNull"])(orders.awb))).orderBy(orders.createdAt),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: orders.id,
            number: orders.number,
            name: orders.name,
            awb: orders.awb
        }).from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(orders.status, [
            "confirmed",
            "packed"
        ]), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isNotNull"])(orders.awb))).orderBy(orders.createdAt),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            orderId: returnRequests.orderId,
            status: returnRequests.status,
            reason: returnRequests.reason,
            createdAt: returnRequests.createdAt,
            number: orders.number,
            name: orders.name
        }).from(returnRequests).innerJoin(orders, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, returnRequests.orderId)).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(returnRequests.status, [
            "requested",
            "received"
        ])).orderBy(returnRequests.createdAt),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            productId: products.id,
            product: products.name,
            brand: brands.name,
            threshold: products.lowStockThreshold,
            size: variants.option1,
            piece: variants.option2,
            stock: variants.stock
        }).from(variants).innerJoin(products, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.id, variants.productId)).leftJoin(brands, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(brands.id, products.brandId)).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.status, "active"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.active, true))).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(products.name), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(variants.sortOrder)),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`,
            sum: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`coalesce(sum(${orders.total}),0)`
        }).from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(orders.placedAt, yesterday), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lt"])(orders.placedAt, today), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${orders.status} not in ('pending_payment','cancelled')`)),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            visitors: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(distinct ${pageViews.sessionId})`,
            views: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
        }).from(pageViews).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(pageViews.createdAt, yesterday), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lt"])(pageViews.createdAt, today))),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
        }).from(siteEvents).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(siteEvents.type, "add_to_cart"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(siteEvents.createdAt, yesterday), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lt"])(siteEvents.createdAt, today))),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2d$wallet$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["walletConfigured"])() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2d$wallet$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["walletBalance"])({
            fresh: true
        }) : Promise.resolve(null)
    ]);
    const topViewed = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        name: products.name,
        brand: brands.name,
        n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(distinct ${pageViews.sessionId})`
    }).from(pageViews).innerJoin(products, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.id, pageViews.productId)).leftJoin(brands, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(brands.id, products.brandId)).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(pageViews.createdAt, yesterday), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lt"])(pageViews.createdAt, today))).groupBy(products.id).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`3`)).limit(3);
    const pcsRows = toPack.length ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId,
        n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`sum(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.qty})`
    }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId, toPack.map((o)=>o.id))).groupBy(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId) : [];
    const pcsOf = (id)=>Number(pcsRows.find((r)=>r.id === id)?.n ?? 0);
    const walletLow = Boolean(wallet && wallet.balance < WALLET_LOW);
    const out = stock.filter((v)=>v.stock <= 0), low = stock.filter((v)=>v.stock > 0 && v.stock <= LOW);
    const ys = ySales[0], yv = yVisits[0];
    const yOrders = Number(ys?.n ?? 0);
    const lines = [];
    lines.push(tiles([
        {
            label: "Orders to pack",
            value: String(toPack.length),
            alert: toPack.length > 0
        },
        {
            label: "Waiting for pickup",
            value: String(waiting.length)
        },
        {
            label: "Returns to handle",
            value: String(returns.length),
            alert: returns.length > 0
        },
        ...wallet ? [
            {
                label: "Delhivery wallet",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(wallet.balance).replace(/\.00$/, ""),
                alert: walletLow
            }
        ] : []
    ]));
    if (walletLow) lines.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])(`<b>Delhivery wallet is low (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(wallet.balance)}).</b> Bookings fail when it runs out. Add money in ${a("Delhivery One", "https://one.delhivery.com/")} → Wallet. Each parcel costs about ₹40–60.`, "bad"));
    // To pack
    lines.push(section(toPack.length ? `Pack and ship today (${toPack.length})` : "Nothing to pack"));
    lines.push(toPack.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])(toPack.map((o)=>[
            `${o.number} · ${ago(o.placedAt ?? o.createdAt, now)}`,
            `<b>${esc(o.name)}</b>, ${esc(o.city)} · ${pcsOf(o.id)} ${pcsOf(o.id) === 1 ? "piece" : "pieces"} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}<br>${a("Open and ship →", `${site()}/admin/orders/${o.id}#delhivery`)}`
        ])) : `<span style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">No new orders waiting. All caught up.</span>`);
    if (waiting.length) {
        lines.push(section(`Booked, waiting for Delhivery (${waiting.length})`));
        lines.push(`Keep these labelled and ready for the courier: ${waiting.map((o)=>`${a(esc(o.number), `${site()}/admin/orders/${o.id}`)} <span style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">(AWB ${esc(o.awb ?? "")})</span>`).join(", ")}.`);
    }
    if (returns.length) {
        lines.push(section(`Returns needing you (${returns.length})`));
        lines.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])(returns.map((r)=>[
                `${r.number} · ${r.status === "requested" ? `asked ${ago(r.createdAt, now)}` : "received back"}`,
                r.status === "requested" ? `<b>${esc(r.name)}</b>: “${esc(r.reason.slice(0, 90))}”<br>${a("Approve or reject →", `${site()}/admin/orders/${r.orderId}#return`)}` : `<b>${esc(r.name)}</b>: items are back. ${a("Send the refund →", `${site()}/admin/orders/${r.orderId}#return`)}`
            ])));
    }
    // Stock
    lines.push(section("Stock left"));
    lines.push(out.length || low.length ? `${out.length ? `<b style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].clay}">${out.length} ${out.length === 1 ? "size is" : "sizes are"} sold out</b>` : "Nothing sold out"}${low.length ? ` · <b style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].amber}">${low.length} almost gone (1–2 left)</b>` : ""}. Restock in ${a("Products", `${site()}/admin/products`)}.` : "Every size is well stocked.");
    lines.push(`<span style="font-family:${FONT};font-size:12px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}"><span style="display:inline-block;width:10px;height:10px;background:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].claySoft};border:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].clay};vertical-align:middle"></span> Sold out &nbsp; <span style="display:inline-block;width:10px;height:10px;background:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].amberSoft};border:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].amber};vertical-align:middle"></span> Only 1–2 left &nbsp; Numbers = pieces left</span>`);
    const byProduct = [
        ...new Set(stock.map((v)=>v.productId))
    ].map((id)=>stock.filter((v)=>v.productId === id));
    // Listings with a problem first, then the rest.
    byProduct.sort((x, y)=>Number(y.some((v)=>v.stock <= 0)) - Number(x.some((v)=>v.stock <= 0)) || Number(y.some((v)=>v.stock <= LOW)) - Number(x.some((v)=>v.stock <= LOW)));
    lines.push(`<div>${byProduct.map((rows)=>stockGrid(rows)).join("")}</div>`);
    // Yesterday
    lines.push(section("Yesterday"));
    lines.push(tiles([
        {
            label: yOrders === 1 ? "order" : "orders",
            value: String(yOrders)
        },
        {
            label: "sales",
            value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(Number(ys?.sum ?? 0)).replace(/\.00$/, "")
        },
        {
            label: "visitors",
            value: String(Number(yv?.visitors ?? 0))
        },
        {
            label: "added to cart",
            value: String(Number(yAdds[0]?.n ?? 0))
        }
    ]));
    if (topViewed.length) lines.push(`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["label"])("Most viewed")}${topViewed.map((t, i)=>`${i + 1}. ${esc((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withBrand"])(t.name, t.brand))} <span style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">(${t.n} ${Number(t.n) === 1 ? "visitor" : "visitors"})</span>`).join("<br>")}`);
    lines.push(`<span style="font-size:13px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">More in ${a("Visitors", `${site()}/admin/analytics`)}.</span>`);
    const todo = [
        walletLow && "wallet low",
        toPack.length && `${toPack.length} to pack`,
        waiting.length && `${waiting.length} awaiting pickup`,
        returns.length && `${returns.length} ${returns.length === 1 ? "return" : "returns"}`,
        out.length && `${out.length} sold out`
    ].filter(Boolean);
    const date = new Date(now + IST).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "UTC"
    });
    const subject = `${date}: ${todo.length ? todo.join(", ") : "nothing waiting"} · yesterday ${yOrders} ${yOrders === 1 ? "order" : "orders"}`;
    return {
        subject,
        lines,
        preheader: todo.length ? `Today: ${todo.join(", ")}.` : "All caught up.",
        counts: {
            toPack: toPack.length,
            waiting: waiting.length,
            returns: returns.length,
            walletLow
        }
    };
}
function dailySummaryHtml(m, now = Date.now()) {
    const hour = new Date(now + IST).getUTCHours();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["renderEmail"])({
        eyebrow: "Store alert · Daily summary",
        preheader: m.preheader,
        heading: hour < 12 ? "Good morning. Here's today." : "Here's your store today.",
        lines: m.lines,
        cta: {
            label: "Open orders",
            url: `${site()}/admin/orders`
        }
    }, "Your daily store summary. Turn it off in Admin → Settings.", {
        audience: "admin"
    });
}
async function sendDailySummary(now = Date.now(), { force = false } = {}) {
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])();
    if (!s.dailySummary || !s.adminAlertEmail) return {
        skipped: "off or no alert email"
    };
    const today = istMidnight(now);
    if (!force) {
        const [sent] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications.id
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications.event, "admin_daily_summary"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications.createdAt, today))).limit(1);
        if (sent) return {
            skipped: "already sent today"
        };
    }
    const m = await buildDailySummary(now);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dispatch"])({
        event: "admin_daily_summary",
        email: {
            to: s.adminAlertEmail,
            subject: m.subject,
            html: dailySummaryHtml(m, now)
        }
    });
    return {
        sent: true,
        ...m.counts
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/delhivery-wallet.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WALLET_RECHARGE_URL",
    ()=>WALLET_RECHARGE_URL,
    "walletBalance",
    ()=>walletBalance,
    "walletConfigured",
    ()=>walletConfigured
]);
/**
 * The Delhivery One prepaid wallet balance. Delhivery's shipping API (the token) can't see the wallet,
 * so this signs in to the Delhivery One account with its service login and asks the same service the
 * Delhivery One dashboard uses. Server-only; the login secret never reaches the browser.
 */ const AUTH = "https://ucp-auth.delhivery.com/holyknight/realms";
const SERVICE = ()=>process.env.DELHIVERY_ONE_URL || "https://mcp-client.delhivery.com/mcp";
function walletConfigured() {
    return Boolean(process.env.DELHIVERY_ONE_CLIENT_SECRET && process.env.DELHIVERY_ONE_REALM);
}
let token = null;
async function signIn() {
    if (token && Date.now() < token.until) return token.value;
    const res = await fetch(`${AUTH}/${process.env.DELHIVERY_ONE_REALM}/protocol/openid-connect/token`, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
            grant_type: "client_credentials",
            client_id: process.env.DELHIVERY_ONE_CLIENT_ID || "ucp-service-cli",
            client_secret: process.env.DELHIVERY_ONE_CLIENT_SECRET ?? ""
        }),
        signal: AbortSignal.timeout(10_000)
    });
    const json = await res.json().catch(()=>null);
    if (!res.ok || !json?.access_token) throw new Error("Couldn't sign in to Delhivery One.");
    token = {
        value: json.access_token,
        until: Date.now() + Math.max(60, (json.expires_in ?? 300) - 60) * 1000
    };
    return token.value;
}
/** Calls one Delhivery One service tool and returns its JSON answer. */ async function tool(name, headers = {}) {
    const res = await fetch(SERVICE(), {
        method: "POST",
        headers: {
            Authorization: `Bearer ${await signIn()}`,
            "Content-Type": "application/json",
            Accept: "application/json, text/event-stream",
            ...headers
        },
        body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: {
                name,
                arguments: {}
            }
        }),
        signal: AbortSignal.timeout(15_000)
    });
    const text = await res.text();
    // The answer comes either as plain JSON or as a one-message event stream ("data: {...}").
    const raw = text.trim().startsWith("{") ? text : text.split("\n").filter((l)=>l.startsWith("data:")).map((l)=>l.slice(5)).pop() ?? "";
    const msg = JSON.parse(raw);
    const out = msg.result?.content?.[0]?.text ?? "";
    if (msg.result?.isError) throw new Error(out || `Delhivery One ${name} failed`);
    return JSON.parse(out);
}
let account = null;
async function accountId() {
    if (process.env.DELHIVERY_ONE_HQ_CLIENT_ID) return process.env.DELHIVERY_ONE_HQ_CLIENT_ID;
    if (account) return account;
    const r = await tool("list-client-mappings");
    const row = r.results?.find((x)=>x.service_type === "DOMESTIC" && x.hq_client_id) ?? r.results?.find((x)=>x.hq_client_id);
    if (!row?.hq_client_id) throw new Error("No Delhivery One account found.");
    return account = row.hq_client_id;
}
let cached = null;
async function walletBalance({ fresh = false } = {}) {
    if (!walletConfigured()) return null;
    if (!fresh && cached && Date.now() - cached.at < 60_000) return cached;
    try {
        const w = await tool("get-wallet-details", {
            "x-hq-client-id": await accountId()
        });
        if (typeof w.current_balance !== "number") return null;
        return cached = {
            balance: Math.round(w.current_balance * 100),
            active: w.is_active !== false,
            at: Date.now()
        };
    } catch (e) {
        console.error("[delhivery-wallet]", e instanceof Error ? e.message : e);
        return null;
    }
}
const WALLET_RECHARGE_URL = "https://one.delhivery.com/";
}),
];

//# sourceMappingURL=src_lib_1dgm_58swwoy3._.js.map