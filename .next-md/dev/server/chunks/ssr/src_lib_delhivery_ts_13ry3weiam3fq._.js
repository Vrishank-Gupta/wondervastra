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
];

//# sourceMappingURL=src_lib_delhivery_ts_13ry3weiam3fq._.js.map