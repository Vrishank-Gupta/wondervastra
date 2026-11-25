module.exports = [
"[project]/src/lib/delhivery.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Delhivery One (Delhivery's B2C API): delivery estimates, shipping cost, booking shipments, labels,
 * pickups, cancellations and tracking. The API token is a server secret and never reaches the browser.
 */ __turbopack_context__.s([
    "bookingError",
    ()=>bookingError,
    "cancelShipment",
    ()=>cancelShipment,
    "createReturnPickup",
    ()=>createReturnPickup,
    "createShipment",
    ()=>createShipment,
    "delhiveryConfigured",
    ()=>delhiveryConfigured,
    "etaDate",
    ()=>etaDate,
    "labelLink",
    ()=>labelLink,
    "nextPickupSlot",
    ()=>nextPickupSlot,
    "orderStatusFor",
    ()=>orderStatusFor,
    "pincodeInfo",
    ()=>pincodeInfo,
    "registerPickup",
    ()=>registerPickup,
    "requestPickup",
    ()=>requestPickup,
    "shippingCost",
    ()=>shippingCost,
    "track",
    ()=>track,
    "trackingLink",
    ()=>trackingLink,
    "transitDays",
    ()=>transitDays
]);
const base = ()=>(process.env.DELHIVERY_BASE_URL || "https://track.delhivery.com").replace(/\/$/, "");
function delhiveryConfigured() {
    return Boolean(process.env.DELHIVERY_TOKEN);
}
async function call(path, init = {}) {
    const headers = {
        Authorization: `Token ${process.env.DELHIVERY_TOKEN}`,
        Accept: "application/json"
    };
    let body = init.body;
    if (init.form) {
        headers["Content-Type"] = "application/x-www-form-urlencoded";
        body = new URLSearchParams(init.form).toString();
    } else if (body) headers["Content-Type"] = "application/json";
    const res = await fetch(`${base()}${path}`, {
        ...init,
        body,
        headers: {
            ...headers,
            ...init.headers
        },
        signal: AbortSignal.timeout(15_000)
    });
    const text = await res.text();
    let json = null;
    try {
        json = JSON.parse(text);
    } catch  {}
    if (!res.ok || json == null) throw new Error(`Delhivery didn't respond properly (${res.status}). Please try again in a minute.`);
    return json;
}
async function pincodeInfo(pin) {
    const json = await call(`/c/api/pin-codes/json/?filter_codes=${encodeURIComponent(pin)}`);
    const pc = json.delivery_codes?.[0]?.postal_code;
    if (!pc) return {
        serviceable: false,
        prepaid: false,
        cod: false,
        remote: false,
        district: null,
        state: null
    };
    return {
        serviceable: pc.pre_paid === "Y" || pc.cod === "Y",
        prepaid: pc.pre_paid === "Y",
        cod: pc.cod === "Y",
        remote: pc.is_oda === "Y",
        district: pc.district || null,
        state: pc.state_code || null
    };
}
const tatCache = new Map();
async function transitDays(fromPin, toPin) {
    const key = `${fromPin}-${toPin}`;
    const hit = tatCache.get(key);
    if (hit && Date.now() - hit.at < 12 * 3600_000) return hit.days;
    let days = null;
    try {
        const json = await call(`/api/dc/expected_tat?origin_pin=${fromPin}&destination_pin=${toPin}&mot=S&pdt=B2C`);
        if (json.success && typeof json.data?.tat === "number") days = Math.max(0, Math.round(json.data.tat));
    } catch  {
        days = null;
    }
    tatCache.set(key, {
        at: Date.now(),
        days
    });
    return days;
}
async function shippingCost(fromPin, toPin, grams, cod) {
    const json = await call(`/api/kinko/v1/invoice/charges/.json?md=S&ss=Delivered&d_pin=${toPin}&o_pin=${fromPin}&cgm=${Math.max(1, Math.round(grams))}&pt=${cod ? "COD" : "Pre-paid"}`);
    const row = json[0];
    return typeof row?.total_amount === "number" ? Math.round(row.total_amount * 100) : null;
}
function etaDate(now, dispatchDays, transit) {
    const d = new Date(now);
    let left = dispatchDays;
    while(left > 0){
        d.setDate(d.getDate() + 1);
        if (d.getDay() !== 0) left--;
    }
    d.setDate(d.getDate() + transit);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1); // No Sunday deliveries promised.
    return d;
}
async function registerPickup(w) {
    const body = {
        name: w.name,
        registered_name: w.name,
        address: w.address,
        city: w.city,
        pin: w.pin,
        country: "India",
        phone: w.phone.replace(/\D/g, "").slice(-10),
        email: w.email,
        return_address: w.address,
        return_city: w.city,
        return_state: w.state,
        return_pin: w.pin,
        return_country: "India"
    };
    let json;
    try {
        json = await call("/api/backend/clientwarehouse/create/", {
            method: "POST",
            body: JSON.stringify(body)
        });
    } catch (e) {
        throw new Error(`Delhivery didn't save the pickup address. ${e.message}`);
    }
    const text = JSON.stringify(json).toLowerCase();
    if (json.success === true || /already exist/.test(text)) return;
    const why = typeof json.error === "string" ? json.error : Array.isArray(json.error) ? json.error.join(" ") : typeof json.message === "string" ? json.message : "";
    throw new Error(`Delhivery didn't save the pickup address${why ? `: ${why}` : "."}`);
}
function nextPickupSlot(now = new Date()) {
    const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60_000);
    const d = new Date(ist);
    let time = "14:00";
    if (ist.getHours() >= 13) {
        d.setDate(d.getDate() + 1);
        time = "11:00";
    }
    if (d.getDay() === 0) {
        d.setDate(d.getDate() + 1);
        time = "11:00";
    }
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
        date,
        time
    };
}
async function createShipment(s) {
    const shipment = {
        name: s.name,
        add: s.address,
        pin: s.pincode,
        city: s.city,
        state: s.state,
        country: "India",
        phone: s.phone.replace(/\D/g, "").slice(-10),
        order: s.orderNumber,
        payment_mode: s.cod ? "COD" : "Prepaid",
        cod_amount: s.cod ? (s.total / 100).toFixed(2) : "0",
        total_amount: (s.total / 100).toFixed(2),
        products_desc: s.products.slice(0, 200),
        quantity: String(s.quantity),
        weight: String(Math.round(s.grams)),
        shipment_length: String(s.box.l),
        shipment_width: String(s.box.w),
        shipment_height: String(s.box.h),
        shipping_mode: "Surface",
        address_type: "home",
        seller_name: s.seller.name,
        seller_add: s.seller.address,
        seller_gst_tin: s.seller.gstin,
        hsn_code: s.hsn ?? ""
    };
    const json = await call("/api/cmu/create.json", {
        method: "POST",
        form: {
            format: "json",
            data: JSON.stringify({
                shipments: [
                    shipment
                ],
                pickup_location: {
                    name: s.pickupName
                }
            })
        }
    });
    const pkg = json.packages?.[0];
    if (pkg?.waybill && pkg.status !== "Fail") return pkg.waybill;
    const why = [
        pkg?.remarks,
        json.rmk
    ].flat().filter(Boolean).join(" ");
    throw new Error(bookingError(why));
}
function bookingError(why) {
    if (/insufficient balance|wallet/i.test(why)) return "Your Delhivery wallet doesn't have enough money for this shipment. Add money in Delhivery One (Wallet, at the top of the page), then tap Ship with Delhivery again. Nothing was booked.";
    return `Delhivery didn't book this shipment${why ? `: ${why}` : "."}`;
}
async function createReturnPickup(s) {
    const shipment = {
        name: s.name,
        add: s.address,
        pin: s.pincode,
        city: s.city,
        state: s.state,
        country: "India",
        phone: s.phone.replace(/\D/g, "").slice(-10),
        order: `${s.orderNumber}-R`,
        payment_mode: "Pickup",
        total_amount: (s.value / 100).toFixed(2),
        cod_amount: "0",
        products_desc: s.products.slice(0, 200),
        quantity: String(s.quantity),
        weight: String(Math.round(s.grams)),
        shipment_length: String(s.box.l),
        shipment_width: String(s.box.w),
        shipment_height: String(s.box.h),
        shipping_mode: "Surface",
        address_type: "home",
        return_name: s.seller.name,
        return_add: s.seller.address
    };
    const json = await call("/api/cmu/create.json", {
        method: "POST",
        form: {
            format: "json",
            data: JSON.stringify({
                shipments: [
                    shipment
                ],
                pickup_location: {
                    name: s.pickupName
                }
            })
        }
    });
    const pkg = json.packages?.[0];
    if (pkg?.waybill && pkg.status !== "Fail") return pkg.waybill;
    const why = [
        pkg?.remarks,
        json.rmk
    ].flat().filter(Boolean).join(" ");
    throw new Error(/insufficient balance|wallet/i.test(why) ? "Your Delhivery wallet doesn't have enough money for the return pickup. Add money in Delhivery One (Wallet, at the top of the page), then approve again. Nothing was booked." : `Delhivery didn't book the return pickup${why ? `: ${why}` : "."}`);
}
async function labelLink(awb) {
    const json = await call(`/api/p/packing_slip?wbns=${encodeURIComponent(awb)}&pdf=true`);
    const link = json.packages?.[0]?.pdf_download_link;
    if (!link) throw new Error("Delhivery hasn't made the label yet. Try again in a minute.");
    return link;
}
async function cancelShipment(awb) {
    const json = await call("/api/p/edit", {
        method: "POST",
        body: JSON.stringify({
            waybill: awb,
            cancellation: "true"
        })
    });
    if (json.status === false) throw new Error(`Delhivery couldn't cancel this shipment${json.remark || json.error ? `: ${json.remark || json.error}` : "."}`);
}
async function requestPickup(pickupName, date, time, count) {
    const json = await call("/fm/request/new/", {
        method: "POST",
        body: JSON.stringify({
            pickup_location: pickupName,
            pickup_date: date,
            pickup_time: `${time}:00`,
            expected_package_count: count
        })
    });
    if (json.pickup_id) return String(json.pickup_id);
    if (json.pr_exist) throw new Error("A pickup is already booked for that date. Delhivery will collect all parcels in one visit.");
    throw new Error(`Delhivery didn't book the pickup${typeof json.error === "string" ? `: ${json.error}` : json.data?.message ? `: ${json.data.message}` : "."}`);
}
async function track(awbs) {
    if (!awbs.length) return [];
    const json = await call(`/api/v1/packages/json/?waybill=${awbs.map(encodeURIComponent).join(",")}`);
    const when = (v)=>{
        const t = typeof v === "string" ? Date.parse(v) : NaN;
        return Number.isFinite(t) ? t : null;
    };
    return (json.ShipmentData ?? []).map(({ Shipment: s })=>{
        const st = s.Status ?? {};
        return {
            awb: String(s.AWB ?? ""),
            status: st.Status ?? "",
            type: st.StatusType ?? "",
            at: when(st.StatusDateTime),
            where: st.StatusLocation || null,
            note: st.Instructions || null,
            expected: when(s.ExpectedDeliveryDate) ?? when(s.PromisedDeliveryDate)
        };
    });
}
function orderStatusFor(t, current) {
    const s = t.status.toLowerCase(), type = t.type.toUpperCase();
    if (type === "RT" || type === "CN" || s.includes("rto") || s.includes("cancel")) return null;
    if (type === "DL" && s === "delivered") return current === "delivered" ? null : "delivered";
    if (s === "dispatched") return [
        "confirmed",
        "packed",
        "shipped"
    ].includes(current) ? "out_for_delivery" : null;
    if ([
        "in transit",
        "pending",
        "picked up"
    ].includes(s)) return [
        "confirmed",
        "packed"
    ].includes(current) ? "shipped" : null;
    return null;
}
function trackingLink(awb) {
    return `https://www.delhivery.com/track-v2/package/${encodeURIComponent(awb)}`;
}
}),
"[project]/src/lib/returns.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "approveReturn",
    ()=>approveReturn,
    "completeReturn",
    ()=>completeReturn,
    "receiveReturn",
    ()=>receiveReturn,
    "rejectReturn",
    ()=>rejectReturn,
    "returnValue",
    ()=>returnValue,
    "syncReturnPickups",
    ()=>syncReturnPickups
]);
/** Return requests: approve (book a Delhivery pickup), reject, mark received and restock, finish after refund. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .returnRequests>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orders>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orderItems>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .variants>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockMovements$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .stockMovements>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notifications.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/orders.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shipping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/shipping.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shipping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shipping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
async function load(returnId) {
    const [r] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.id, returnId));
    if (!r) throw new Error("Return request not found.");
    const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, r.orderId));
    const items = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId, r.orderId));
    return {
        r,
        o,
        items
    };
}
function returnValue(r, o, items) {
    const value = r.items.reduce((a, x)=>a + (items.find((i)=>i.id === x.itemId)?.unitPrice ?? 0) * x.qty, 0);
    const share = o.subtotal > 0 ? Math.min(1, o.total / o.subtotal) : 1;
    return Math.min(o.total - o.refundedTotal, Math.round(value * share / 100) * 100);
}
async function approveReturn(returnId, note, actor) {
    const { r, o, items } = await load(returnId);
    if (r.status !== "requested") throw new Error("This return has already been decided.");
    let awb = null;
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettingsFresh"])();
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shipping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["shippingReady"])(s)) {
        const pieces = r.items.reduce((a, x)=>a + x.qty, 0);
        const box = s.delhiveryBox.split(/\s*[x×]\s*/i).map(Number);
        awb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createReturnPickup"]({
            orderNumber: o.number,
            name: o.name,
            phone: o.phone,
            address: [
                o.line1,
                o.line2
            ].filter(Boolean).join(", "),
            city: o.city,
            state: o.state,
            pincode: o.pincode,
            products: r.items.map((x)=>{
                const i = items.find((it)=>it.id === x.itemId);
                return `${i?.name ?? "Item"}${i?.variantLabel ? ` (${i.variantLabel})` : ""} x${x.qty}`;
            }).join(", "),
            quantity: pieces,
            grams: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$shipping$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parcelGrams"])(s, pieces),
            box: {
                l: box[0] || 30,
                w: box[1] || 25,
                h: box[2] || 5
            },
            pickupName: s.delhiveryPickupName.trim(),
            seller: {
                name: s.legalName || s.storeName,
                address: s.businessAddress,
                gstin: s.gstin
            },
            hsn: items[0]?.hsnCode ?? null,
            value: returnValue(r, o, items)
        });
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).set({
        status: "approved",
        adminNote: note.trim() || null,
        pickupAwb: awb,
        pickupStatus: awb ? "Pickup booked" : null,
        decidedAt: Date.now(),
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.id, returnId));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], o.id, "return", awb ? `Return approved. Delhivery pickup booked, AWB ${awb}` : "Return approved. We'll arrange the pickup.", {
        actor,
        public: true,
        meta: {
            awb
        }
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(o.id, "return_update");
    return {
        awb
    };
}
async function rejectReturn(returnId, reason, actor) {
    const { r, o } = await load(returnId);
    if (r.status !== "requested") throw new Error("This return has already been decided.");
    if (reason.trim().length < 5) throw new Error("Tell the customer why, in a few words. They'll see this.");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).set({
        status: "rejected",
        adminNote: reason.trim().slice(0, 300),
        decidedAt: Date.now(),
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.id, returnId));
    if (o.status === "return_requested") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(o.id, "delivered", {
        actor,
        note: "return not accepted",
        silent: true
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], o.id, "return", `Return not accepted: ${reason.trim()}`, {
        actor,
        public: true
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(o.id, "return_update");
}
async function receiveReturn(returnId, restock, actor) {
    const { r, o, items } = await load(returnId);
    if (![
        "approved",
        "picked_up"
    ].includes(r.status)) throw new Error("Mark a return received after it's approved.");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).set({
        status: "received",
        receivedAt: Date.now(),
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.id, returnId));
    if (restock) {
        for (const x of r.items){
            const i = items.find((it)=>it.id === x.itemId);
            if (!i) continue;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).set({
                stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.stock} + ${x.qty}`
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.id, i.variantId));
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockMovements$3e$__["schema"].stockMovements).values({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                variantId: i.variantId,
                productId: i.productId,
                delta: x.qty,
                reason: "return_received",
                orderId: o.id,
                actor
            });
        }
        const { alertRestocked } = await __turbopack_context__.A("[project]/src/lib/orders.ts [app-rsc] (ecmascript, async loader)");
        await alertRestocked([
            o.id
        ]).catch(()=>{});
    }
    if (o.status === "return_requested") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(o.id, "returned", {
        actor,
        silent: true
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], o.id, "return", `Return received${restock ? " and put back in stock" : ""}`, {
        actor,
        public: true
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(o.id, "return_update");
}
async function completeReturn(orderId) {
    const [r] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.orderId, orderId)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.createdAt)).limit(1);
    if (r && r.status === "received") await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).set({
        status: "completed",
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.id, r.id));
}
async function syncReturnPickups() {
    const open = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.status, [
        "approved",
        "picked_up"
    ])));
    const withAwb = open.filter((r)=>r.pickupAwb);
    if (!withAwb.length || !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["delhiveryConfigured"]()) return 0;
    let n = 0;
    for(let i = 0; i < withAwb.length; i += 50){
        const batch = withAwb.slice(i, i + 50);
        for (const t of (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["track"](batch.map((r)=>r.pickupAwb)))){
            const r = batch.find((x)=>x.pickupAwb === t.awb);
            if (!r || !t.status) continue;
            const line = [
                t.status,
                t.where && `at ${t.where}`
            ].filter(Boolean).join(" ");
            if (line === r.pickupStatus) continue;
            n++;
            const s = t.status.toLowerCase();
            const pickedUp = r.status === "approved" && !/scheduled|pending|not picked|manifest|open/.test(s);
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).set({
                pickupStatus: line,
                status: pickedUp ? "picked_up" : r.status,
                updatedAt: Date.now()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.id, r.id));
            if (pickedUp) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], r.orderId, "return", "Return picked up by Delhivery", {
                    public: true
                });
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(r.orderId, "return_update");
            }
            if (t.type.toUpperCase() === "DL" || s.includes("delivered")) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], r.orderId, "attention", "⚠ Return parcel delivered to you. Check the items and mark it received.");
        }
    }
    return n;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/shipping.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "DELHIVERY",
    ()=>DELHIVERY,
    "bookDelhivery",
    ()=>bookDelhivery,
    "cancelDelhivery",
    ()=>cancelDelhivery,
    "estimateDelivery",
    ()=>estimateDelivery,
    "parcelGrams",
    ()=>parcelGrams,
    "quoteShipment",
    ()=>quoteShipment,
    "shippingReady",
    ()=>shippingReady,
    "syncDelhivery",
    ()=>syncDelhivery
]);
/** Delhivery for orders: book, label, cancel, pickups, and the tracking sync the cron job runs. */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orders>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orderItems>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/orders.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const DELHIVERY = "Delhivery";
function shippingReady(s) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["delhiveryConfigured"]() && Boolean(s.delhiveryPickupName.trim() && s.delhiveryPickupPin.trim());
}
function parcelGrams(s, pieces) {
    return Math.max(100, s.delhiveryPieceGrams * Math.max(1, pieces));
}
function box(s) {
    const [l, w, h] = s.delhiveryBox.split(/\s*[x×]\s*/i).map(Number);
    return {
        l: l || 30,
        w: w || 25,
        h: h || 5
    };
}
async function estimateDelivery(s, toPin, now = new Date()) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["delhiveryConfigured"]() || !/^[1-9]\d{5}$/.test(s.delhiveryPickupPin)) return null;
    const transit = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["transitDays"](s.delhiveryPickupPin, toPin);
    return transit == null ? null : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["etaDate"](now, s.dispatchDays, transit).getTime();
}
async function quoteShipment(orderId) {
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettingsFresh"])();
    if (!shippingReady(s)) return null;
    const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
    const items = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId, orderId));
    const pieces = items.reduce((a, i)=>a + i.qty, 0);
    const grams = parcelGrams(s, pieces);
    const [cost, transit] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["shippingCost"](s.delhiveryPickupPin, o.pincode, grams, o.paymentMethod === "cod").catch(()=>null),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["transitDays"](s.delhiveryPickupPin, o.pincode)
    ]);
    return {
        grams,
        pieces,
        cost,
        transit
    };
}
async function bookDelhivery(orderId, grams, actor) {
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettingsFresh"])();
    if (!shippingReady(s)) throw new Error("Add your Delhivery pickup address name and pincode in Settings first.");
    const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
    if (!o) throw new Error("Order not found");
    if (o.awb) throw new Error("This order already has an AWB. Cancel that shipment first to book a new one.");
    if (![
        "confirmed",
        "packed"
    ].includes(o.status)) throw new Error("Only confirmed or packed orders can be booked.");
    const items = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId, orderId));
    const quantity = items.reduce((a, i)=>a + i.qty, 0);
    const awb = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createShipment"]({
        orderNumber: o.number,
        name: o.name,
        phone: o.phone,
        address: [
            o.line1,
            o.line2
        ].filter(Boolean).join(", "),
        city: o.city,
        state: o.state,
        pincode: o.pincode,
        cod: o.paymentMethod === "cod" && o.paymentStatus !== "paid",
        total: o.total - o.refundedTotal,
        products: items.map((i)=>`${i.name}${i.variantLabel ? ` (${i.variantLabel})` : ""} x${i.qty}`).join(", "),
        quantity,
        grams,
        box: box(s),
        pickupName: s.delhiveryPickupName.trim(),
        seller: {
            name: s.legalName || s.storeName,
            address: s.businessAddress,
            gstin: s.gstin
        },
        hsn: items[0]?.hsnCode ?? null
    });
    const [cost, transit] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["shippingCost"](s.delhiveryPickupPin, o.pincode, grams, o.paymentMethod === "cod").catch(()=>null),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["transitDays"](s.delhiveryPickupPin, o.pincode)
    ]);
    const eta = transit == null ? null : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["etaDate"](new Date(), 0, transit + 1).getTime();
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
        courier: DELHIVERY,
        awb,
        trackingUrl: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["trackingLink"](awb),
        courierStatus: "Booked, waiting for pickup",
        courierStatusAt: Date.now(),
        etaAt: eta,
        shippingCost: cost,
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "shipment", `Booked with Delhivery, AWB ${awb}${cost != null ? ` (cost ₹${(cost / 100).toFixed(2)})` : ""}`, {
        actor,
        meta: {
            awb,
            grams,
            cost
        }
    });
    if (o.status === "confirmed") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(orderId, "packed", {
        actor
    });
    return {
        awb,
        cost,
        eta
    };
}
async function cancelDelhivery(orderId, actor) {
    const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
    if (!o?.awb || o.courier !== DELHIVERY) throw new Error("This order has no Delhivery shipment.");
    if (![
        "confirmed",
        "packed"
    ].includes(o.status)) throw new Error("The parcel has already left. Contact Delhivery to stop it.");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cancelShipment"](o.awb);
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
        courier: null,
        awb: null,
        trackingUrl: null,
        courierStatus: null,
        courierStatusAt: null,
        etaAt: null,
        shippingCost: null,
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "shipment", `Delhivery shipment ${o.awb} cancelled`, {
        actor,
        meta: {
            awb: o.awb
        }
    });
}
async function syncDelhivery() {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["delhiveryConfigured"]()) return {
        checked: 0,
        updated: 0
    };
    const open = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.courier, DELHIVERY), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isNotNull"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.awb), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.status, [
        "confirmed",
        "packed",
        "shipped",
        "out_for_delivery"
    ])));
    let updated = 0;
    for(let i = 0; i < open.length; i += 50){
        const batch = open.slice(i, i + 50);
        const scans = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["track"](batch.map((o)=>o.awb));
        for (const t of scans){
            const o = batch.find((x)=>x.awb === t.awb);
            if (!o || !t.status) continue;
            const line = [
                t.status,
                t.where && `at ${t.where}`
            ].filter(Boolean).join(" ") + (t.note ? `: ${t.note}` : "");
            const changed = line !== o.courierStatus;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
                courierStatus: line,
                courierStatusAt: t.at ?? Date.now(),
                etaAt: t.expected ?? o.etaAt,
                updatedAt: Date.now()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, o.id));
            if (!changed) continue;
            updated++;
            if (t.type.toUpperCase() === "RT" || /rto/i.test(t.status)) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], o.id, "shipment", `Delhivery: returning to us (${line})`, {
                    meta: t
                });
                continue;
            }
            const target = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delhivery$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["orderStatusFor"](t, o.status);
            if (target) {
                // A parcel that skipped "shipped" between checks gets that step first, so every message goes out in order.
                const path = [
                    "confirmed",
                    "packed"
                ].includes(o.status) && target !== "shipped" ? [
                    "shipped",
                    target
                ] : [
                    target
                ];
                for (const step of path)await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(o.id, step, {
                    actor: "Delhivery"
                }).catch((e)=>console.error("delhivery status", o.number, e));
            } else {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], o.id, "courier", `Delhivery: ${line}`, {
                    public: true,
                    meta: t
                });
            }
        }
    }
    const { syncReturnPickups } = await __turbopack_context__.A("[project]/src/lib/returns.ts [app-rsc] (ecmascript, async loader)");
    const returns = await syncReturnPickups().catch((e)=>{
        console.error("return pickups", e);
        return 0;
    });
    return {
        checked: open.length,
        updated: updated + returns
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=src_lib_0s2bs80urfhp2._.js.map