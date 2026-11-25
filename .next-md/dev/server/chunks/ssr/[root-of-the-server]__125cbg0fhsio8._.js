module.exports = [
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "dynamic",
    ()=>dynamic,
    "generateMetadata",
    ()=>generateMetadata,
    "viewport",
    ()=>viewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seo.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$preview$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/preview.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
const dynamic = "force-dynamic";
async function generateMetadata() {
    const brands = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$preview$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["previewMode"])() ? [] : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getActiveBrands"])().catch(()=>[]);
    const names = brands.filter((b)=>!b.isHouse).map((b)=>b.name);
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$preview$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["previewMode"])() ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"] : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])().catch(()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_SETTINGS"]);
    const local = Boolean(s.deliveryPincodes.trim());
    return {
        metadataBase: new URL((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()),
        title: {
            default: "WonderVastra | Original kids' & men's thermals online, below MRP",
            template: "%s | WonderVastra"
        },
        description: `Buy 100% original branded thermals online${local ? ` in ${s.deliveryAreaName}` : " in India"}, below MRP: kids' thermals for ages 2 to 11 and men's thermal wear from ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["brandPhrase"])(names)}. Delivering across ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seo$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["areaPhrase"])(s)}.`,
        applicationName: "WonderVastra",
        keywords: [
            ...local ? [
                `thermals online ${s.deliveryAreaName}`,
                `kids thermals ${s.deliveryAreaName}`
            ] : [],
            ...local && /delhi/i.test(s.deliveryAreaName) ? [
                "thermal wear Delhi",
                "thermals Gurgaon",
                "thermals Noida"
            ] : [],
            "thermals online India",
            "kids thermal wear",
            "baby thermals",
            "boys thermal set",
            "girls thermal set",
            "men's thermal wear",
            "winter inner wear",
            "original branded thermals",
            ...names.map((n)=>`${n} thermals`),
            "WonderVastra"
        ],
        openGraph: {
            siteName: "WonderVastra",
            type: "website",
            locale: "en_IN",
            images: [
                {
                    url: "/brand/wondervastra-logo.png",
                    width: 1600,
                    height: 900,
                    alt: "WonderVastra: crafted with trust"
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            images: [
                "/brand/wondervastra-logo.png"
            ]
        },
        // Codes from Google Search Console / Bing Webmaster Tools (set as Cloudflare variables) prove you own the site.
        verification: {
            google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
            other: process.env.BING_SITE_VERIFICATION ? {
                "msvalidate.01": process.env.BING_SITE_VERIFICATION
            } : undefined
        },
        formatDetection: {
            telephone: false
        },
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$preview$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["previewMode"])() ? {
            robots: {
                index: false,
                follow: false
            }
        } : {}
    };
}
const viewport = {
    themeColor: "#2A0E16",
    width: "device-width",
    initialScale: 1
};
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en-IN",
        "data-scroll-behavior": "smooth",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            className: "min-h-dvh",
            children: children
        }, void 0, false, {
            fileName: "[project]/src/app/layout.tsx",
            lineNumber: 37,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/layout.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "client",
    ()=>client,
    "db",
    ()=>db,
    "resolveDbUrl",
    ()=>resolveDbUrl
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$libsql$2f$client__$5b$external$5d$__$2840$libsql$2f$client$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$libsql$2f$client$29$__ = __turbopack_context__.i("[externals]/@libsql/client [external] (@libsql/client, esm_import, [project]/node_modules/@libsql/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$libsql$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/libsql/driver.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$libsql$2f$client__$5b$external$5d$__$2840$libsql$2f$client$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$libsql$2f$client$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$libsql$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$libsql$2f$client__$5b$external$5d$__$2840$libsql$2f$client$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$libsql$2f$client$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$libsql$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
/** Preview deployments ship a catalogue snapshot; serverless disks are read-only, so it's copied to /tmp on cold start. */ function previewSnapshotUrl() {
    const src = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(/* turbopackIgnore: true */ process.cwd(), "preview", "catalogue.db");
    const dest = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join("/tmp", "vastravibe-preview.db");
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(dest) && __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(src)) __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].copyFileSync(src, dest);
    return `file:${dest}`;
}
function resolveDbUrl() {
    if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
    if (process.env.PREVIEW_MODE === "1") return previewSnapshotUrl();
    return "file:./data/vastravibe.db";
}
function makeClient() {
    const url = resolveDbUrl();
    if (url.startsWith("file:")) {
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].mkdirSync(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(url.slice(5))), {
            recursive: true
        });
    }
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$libsql$2f$client__$5b$external$5d$__$2840$libsql$2f$client$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f40$libsql$2f$client$29$__["createClient"])({
        url,
        authToken: process.env.DATABASE_AUTH_TOKEN || undefined
    });
}
const globalForDb = globalThis;
const client = globalForDb.__vvClient ?? makeClient();
globalForDb.__vvClient = client;
if (!globalForDb.__vvPragma && resolveDbUrl().startsWith("file:")) {
    globalForDb.__vvPragma = true;
    client.execute("PRAGMA journal_mode=WAL").catch(()=>{});
    client.execute("PRAGMA busy_timeout=5000").catch(()=>{});
}
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$libsql$2f$driver$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["drizzle"])(client, {
    schema: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
});
;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ORDER_STATUSES",
    ()=>ORDER_STATUSES,
    "PAYMENT_STATUSES",
    ()=>PAYMENT_STATUSES,
    "addresses",
    ()=>addresses,
    "admins",
    ()=>admins,
    "areaRequests",
    ()=>areaRequests,
    "auditLogs",
    ()=>auditLogs,
    "brands",
    ()=>brands,
    "cartOffers",
    ()=>cartOffers,
    "categories",
    ()=>categories,
    "coupons",
    ()=>coupons,
    "customers",
    ()=>customers,
    "feedback",
    ()=>feedback,
    "notifications",
    ()=>notifications,
    "orderEvents",
    ()=>orderEvents,
    "orderItems",
    ()=>orderItems,
    "orders",
    ()=>orders,
    "otpCodes",
    ()=>otpCodes,
    "pageViews",
    ()=>pageViews,
    "productImages",
    ()=>productImages,
    "products",
    ()=>products,
    "rateLimits",
    ()=>rateLimits,
    "returnRequests",
    ()=>returnRequests,
    "reviews",
    ()=>reviews,
    "sales",
    ()=>sales,
    "sessions",
    ()=>sessions,
    "settings",
    ()=>settings,
    "siteEvents",
    ()=>siteEvents,
    "stockAlerts",
    ()=>stockAlerts,
    "stockMovements",
    ()=>stockMovements,
    "variants",
    ()=>variants,
    "wishlist",
    ()=>wishlist
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sqlite-core/table.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sqlite-core/columns/text.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sqlite-core/columns/integer.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sqlite-core/indexes.js [app-rsc] (ecmascript)");
;
/** All money is stored in paise (integers). All timestamps are epoch ms. */ const ts = (name)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])(name, {
        mode: "number"
    });
const bool = (name)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])(name, {
        mode: "boolean"
    });
const created = ()=>ts("created_at").notNull().$defaultFn(()=>Date.now());
const updated = ()=>ts("updated_at").notNull().$defaultFn(()=>Date.now());
const settings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("settings", {
    key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("key").primaryKey(),
    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("value", {
        mode: "json"
    }).notNull(),
    updatedAt: updated()
});
const categories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("categories", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("slug").notNull().unique(),
    tagline: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("tagline"),
    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("description"),
    image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("image"),
    accent: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("accent").notNull().default("#FFC21A"),
    parentId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("parent_id"),
    sortOrder: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("sort_order").notNull().default(0),
    active: bool("active").notNull().default(true),
    /** Show the category as "Coming soon" even before it has any listings (e.g. a range that's launching next). */ comingSoon: bool("coming_soon").notNull().default(false),
    createdAt: created(),
    updatedAt: updated()
});
const brands = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("brands", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("slug").notNull().unique(),
    tagline: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("tagline"),
    logo: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("logo"),
    /** Banner / tile photo for the brand page. */ image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("image"),
    /** The store's own label (e.g. hoodies), merchandised separately from partner brands. */ isHouse: bool("is_house").notNull().default(false),
    sortOrder: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("sort_order").notNull().default(0),
    active: bool("active").notNull().default(true),
    createdAt: created(),
    updatedAt: updated()
});
const products = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("products", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    slug: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("slug").notNull().unique(),
    shortDescription: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("short_description"),
    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("description"),
    categoryId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("category_id").notNull(),
    brandId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("brand_id"),
    status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("status", {
        enum: [
            "draft",
            "active",
            "archived"
        ]
    }).notNull().default("draft"),
    price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("price").notNull(),
    /** MRP / crossed-out price. */ compareAtPrice: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("compare_at_price"),
    tags: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("tags", {
        mode: "json"
    }).$type().notNull().default([]),
    featured: bool("featured").notNull().default(false),
    material: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("material"),
    care: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("care"),
    sizeGuide: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("size_guide"),
    /** Size chart tables shown in the size guide: [{ title, columns, rows }]. */ sizeChart: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("size_chart", {
        mode: "json"
    }).$type().notNull().default([]),
    /** Body height for each size, shown next to it: { "4–6 Y": "104–116" } (cm). */ sizeHeights: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("size_heights", {
        mode: "json"
    }).$type().notNull().default({}),
    option1Label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("option1_label").notNull().default("Size"),
    option2Label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("option2_label").notNull().default("Colour"),
    deliveryMode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("delivery_mode", {
        enum: [
            "free",
            "flat"
        ]
    }).notNull().default("flat"),
    deliveryCharge: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("delivery_charge").notNull().default(0),
    codAllowed: bool("cod_allowed").notNull().default(true),
    returnable: bool("returnable").notNull().default(true),
    /** Seller "mark as out of stock" switch, regardless of stock count. */ forceOutOfStock: bool("force_out_of_stock").notNull().default(false),
    /** Listed in the store but not on sale yet. Buyers can ask to be told when it launches. */ comingSoon: bool("coming_soon").notNull().default(false),
    /** Optional line shown with it, e.g. "Launching in December". */ launchNote: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("launch_note"),
    /** Show exact pieces left on the listing. */ showStockCount: bool("show_stock_count").notNull().default(true),
    maxPerOrder: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("max_per_order"),
    maxPerCustomer: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("max_per_customer"),
    lowStockThreshold: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("low_stock_threshold").notNull().default(5),
    /** Sold in sets (kids' wear): fewest pieces of this listing per order, waived when the whole cart is above `comboAbove`. `comboFrom` is unused. */ minPieces: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("min_pieces").notNull().default(1),
    comboFrom: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("combo_from"),
    comboAbove: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("combo_above"),
    hsnCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("hsn_code"),
    seoTitle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("seo_title"),
    seoDescription: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("seo_description"),
    createdAt: created(),
    updatedAt: updated()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("products_cat").on(t.categoryId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("products_brand").on(t.brandId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("products_status").on(t.status)
    ]);
const productImages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("product_images", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("url").notNull(),
    alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("alt"),
    /** The colour or piece this photo shows (a variant's option2, e.g. "Top (Black)"); null = the whole listing. */ forOption: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("for_option"),
    sortOrder: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("sort_order").notNull().default(0)
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("images_product").on(t.productId)
    ]);
const variants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("variants", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    sku: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("sku"),
    option1: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("option1").notNull().default("Free size"),
    option2: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("option2").notNull().default("Default"),
    colorHex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("color_hex"),
    /** Optional price override for this variant. */ price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("price"),
    /** Optional MRP for this variant, when the printed MRP differs by size. Falls back to the listing's MRP. */ mrp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("mrp"),
    /** The lowest price this size may sell at. Used only by a "minimum price" sale the seller switches on (e.g. a weekend sale). */ minPrice: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("combo_price"),
    stock: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("stock").notNull().default(0),
    active: bool("active").notNull().default(true),
    sortOrder: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("sort_order").notNull().default(0)
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("variants_product").on(t.productId)
    ]);
const stockMovements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("stock_movements", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    variantId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("variant_id").notNull(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    delta: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("delta").notNull(),
    resultingStock: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("resulting_stock"),
    reason: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("reason").notNull(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id"),
    actor: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("actor").notNull().default("system"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("stock_variant").on(t.variantId)
    ]);
const stockAlerts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("stock_alerts", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    variantId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("variant_id"),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("email"),
    phone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("phone"),
    /** to_message = back in stock, but only a phone number was left and WhatsApp isn't connected: the owner messages them. */ status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("status", {
        enum: [
            "waiting",
            "to_message",
            "notified",
            "cancelled"
        ]
    }).notNull().default("waiting"),
    notifiedAt: ts("notified_at"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("alerts_product").on(t.productId, t.status)
    ]);
const customers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("customers", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name"),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("email").unique(),
    phone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("phone").unique(),
    /** Set only after the customer proved the email with a code; null = code or Google login only. */ passwordHash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("password_hash"),
    /** Google account id ("sub"), linked automatically when Google confirms the same email. */ googleSub: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("google_sub").unique(),
    whatsappOptIn: bool("whatsapp_opt_in").notNull().default(true),
    blocked: bool("blocked").notNull().default(false),
    adminNote: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("admin_note"),
    createdAt: created(),
    lastLoginAt: ts("last_login_at")
});
const addresses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("addresses", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    customerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("customer_id").notNull(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    phone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("phone").notNull(),
    line1: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("line1").notNull(),
    line2: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("line2"),
    city: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("city").notNull(),
    state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("state").notNull(),
    pincode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("pincode").notNull(),
    isDefault: bool("is_default").notNull().default(false),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("addr_customer").on(t.customerId)
    ]);
const wishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("wishlist", {
    customerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("customer_id").notNull(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uniqueIndex"])("wishlist_uniq").on(t.customerId, t.productId)
    ]);
const otpCodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("otp_codes", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    identifier: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("identifier").notNull(),
    codeHash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("code_hash").notNull(),
    expiresAt: ts("expires_at").notNull(),
    attempts: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("attempts").notNull().default(0),
    consumedAt: ts("consumed_at"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("otp_identifier").on(t.identifier)
    ]);
const sessions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("sessions", {
    tokenHash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("token_hash").primaryKey(),
    subjectType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("subject_type", {
        enum: [
            "customer",
            "admin"
        ]
    }).notNull(),
    subjectId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("subject_id").notNull(),
    expiresAt: ts("expires_at").notNull(),
    createdAt: created()
});
const admins = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("admins", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("email").notNull().unique(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    passwordHash: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("password_hash").notNull(),
    role: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("role", {
        enum: [
            "owner",
            "staff"
        ]
    }).notNull().default("staff"),
    active: bool("active").notNull().default(true),
    lastLoginAt: ts("last_login_at"),
    createdAt: created()
});
const rateLimits = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("rate_limits", {
    key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("key").primaryKey(),
    count: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("count").notNull().default(0),
    windowStart: ts("window_start").notNull()
});
const ORDER_STATUSES = [
    "pending_payment",
    "confirmed",
    "packed",
    "shipped",
    "out_for_delivery",
    "delivered",
    "cancelled",
    "return_requested",
    "returned"
];
const PAYMENT_STATUSES = [
    "pending",
    "paid",
    "failed",
    "refunded",
    "partially_refunded"
];
const orders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("orders", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    number: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("number").notNull().unique(),
    /** Unguessable token for the public tracking and feedback links. */ accessToken: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("access_token").notNull().unique(),
    customerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("customer_id"),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("email").notNull(),
    phone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("phone").notNull(),
    line1: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("line1").notNull(),
    line2: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("line2"),
    city: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("city").notNull(),
    state: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("state").notNull(),
    pincode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("pincode").notNull(),
    subtotal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("subtotal").notNull(),
    mrpTotal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("mrp_total").notNull().default(0),
    offerName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("offer_name"),
    offerDiscount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("offer_discount").notNull().default(0),
    couponCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("coupon_code"),
    couponDiscount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("coupon_discount").notNull().default(0),
    shippingTotal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("shipping_total").notNull().default(0),
    shippingNote: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("shipping_note"),
    codFee: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("cod_fee").notNull().default(0),
    total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("total").notNull(),
    refundedTotal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("refunded_total").notNull().default(0),
    paymentMethod: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("payment_method", {
        enum: [
            "razorpay",
            "cod"
        ]
    }).notNull(),
    paymentStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("payment_status", {
        enum: PAYMENT_STATUSES
    }).notNull().default("pending"),
    status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("status", {
        enum: ORDER_STATUSES
    }).notNull().default("pending_payment"),
    razorpayOrderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("razorpay_order_id"),
    razorpayPaymentId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("razorpay_payment_id"),
    courier: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("courier"),
    awb: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("awb"),
    trackingUrl: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("tracking_url"),
    /** Latest courier scan ("In Transit at Delhi hub"), when it happened, the courier's expected delivery date, and what shipping cost us. */ courierStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("courier_status"),
    courierStatusAt: ts("courier_status_at"),
    etaAt: ts("eta_at"),
    shippingCost: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("shipping_cost"),
    customerNote: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("customer_note"),
    adminNote: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("admin_note"),
    utmSource: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("utm_source"),
    utmCampaign: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("utm_campaign"),
    whatsappOptIn: bool("whatsapp_opt_in").notNull().default(true),
    stockHeld: bool("stock_held").notNull().default(true),
    placedAt: ts("placed_at"),
    /** Sequential GST invoice number (e.g. WV/2026-27/00001), given when the invoice is first issued. */ invoiceNumber: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("invoice_number").unique(),
    invoicedAt: ts("invoiced_at"),
    shippedAt: ts("shipped_at"),
    deliveredAt: ts("delivered_at"),
    createdAt: created(),
    updatedAt: updated()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("orders_customer").on(t.customerId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("orders_status").on(t.status),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("orders_email").on(t.email),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("orders_phone").on(t.phone),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("orders_created").on(t.createdAt)
    ]);
const orderItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("order_items", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id").notNull(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    variantId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("variant_id").notNull(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    variantLabel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("variant_label"),
    sku: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("sku"),
    hsnCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("hsn_code"),
    image: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("image"),
    unitPrice: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("unit_price").notNull(),
    unitMrp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("unit_mrp").notNull(),
    saleName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("sale_name"),
    qty: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("qty").notNull()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("items_order").on(t.orderId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("items_product").on(t.productId)
    ]);
const orderEvents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("order_events", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id").notNull(),
    type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("type").notNull(),
    message: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("message").notNull(),
    actor: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("actor").notNull().default("system"),
    /** Shown on the customer's tracking timeline. */ public: bool("public").notNull().default(false),
    meta: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("meta", {
        mode: "json"
    }),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("events_order").on(t.orderId)
    ]);
const auditLogs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("audit_logs", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    actorId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("actor_id"),
    actorName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("actor_name").notNull(),
    action: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("action").notNull(),
    entity: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("entity").notNull(),
    entityId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("entity_id"),
    summary: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("summary"),
    before: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("before", {
        mode: "json"
    }),
    after: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("after", {
        mode: "json"
    }),
    ip: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("ip"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("audit_entity").on(t.entity, t.entityId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("audit_created").on(t.createdAt)
    ]);
const notifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("notifications", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id"),
    event: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("event").notNull(),
    channel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("channel", {
        enum: [
            "email",
            "whatsapp"
        ]
    }).notNull(),
    recipient: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("recipient").notNull(),
    subject: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("subject"),
    body: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("body"),
    template: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("template"),
    params: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("params", {
        mode: "json"
    }).$type(),
    status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("status", {
        enum: [
            "sent",
            "failed",
            "not_configured"
        ]
    }).notNull(),
    providerId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("provider_id"),
    error: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("error"),
    attempts: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("attempts").notNull().default(1),
    createdAt: created(),
    updatedAt: updated()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("notif_order").on(t.orderId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("notif_status").on(t.status)
    ]);
const areaRequests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("area_requests", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    pincode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("pincode").notNull(),
    place: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("place"),
    email: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("email"),
    phone: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("phone"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("area_requests_pin").on(t.pincode),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uniqueIndex"])("area_requests_contact").on(t.pincode, t.email, t.phone)
    ]);
const coupons = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("coupons", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    code: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("code").notNull().unique(),
    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("description"),
    type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("type", {
        enum: [
            "percent",
            "flat",
            "free_shipping"
        ]
    }).notNull(),
    /** Percent (1-100) or paise, depending on type. */ value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("value").notNull().default(0),
    minSubtotal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("min_subtotal").notNull().default(0),
    maxDiscount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("max_discount"),
    startsAt: ts("starts_at"),
    endsAt: ts("ends_at"),
    usageLimit: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("usage_limit"),
    perCustomerLimit: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("per_customer_limit"),
    usedCount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("used_count").notNull().default(0),
    firstOrderOnly: bool("first_order_only").notNull().default(false),
    excludeSaleItems: bool("exclude_sale_items").notNull().default(false),
    active: bool("active").notNull().default(true),
    createdAt: created()
});
const sales = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("sales", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    badge: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("badge"),
    /** min_price: each size drops to its own minimum price. */ type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("type", {
        enum: [
            "percent",
            "flat",
            "min_price"
        ]
    }).notNull(),
    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("value").notNull(),
    scope: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("scope", {
        enum: [
            "all",
            "category",
            "brand",
            "products"
        ]
    }).notNull().default("all"),
    targetIds: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("target_ids", {
        mode: "json"
    }).$type().notNull().default([]),
    startsAt: ts("starts_at").notNull(),
    endsAt: ts("ends_at").notNull(),
    showBanner: bool("show_banner").notNull().default(true),
    active: bool("active").notNull().default(true),
    createdAt: created()
});
const cartOffers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("cart_offers", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("type", {
        enum: [
            "free_shipping",
            "percent",
            "flat"
        ]
    }).notNull(),
    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("value").notNull().default(0),
    minSubtotal: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("min_subtotal").notNull(),
    /** "Pick any 3": pieces in the cart needed for this offer. 0 = cart value only. */ minPieces: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("min_pieces").notNull().default(0),
    maxDiscount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("max_discount"),
    combinesWithCoupons: bool("combines_with_coupons").notNull().default(true),
    startsAt: ts("starts_at"),
    endsAt: ts("ends_at"),
    active: bool("active").notNull().default(true),
    createdAt: created()
});
const reviews = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("reviews", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id").notNull(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id").notNull(),
    name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("name").notNull(),
    rating: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("rating").notNull(),
    body: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("body"),
    status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("status", {
        enum: [
            "pending",
            "approved",
            "rejected"
        ]
    }).notNull().default("pending"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("reviews_product").on(t.productId, t.status),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uniqueIndex"])("reviews_uniq").on(t.orderId, t.productId)
    ]);
const feedback = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("feedback", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id").notNull(),
    type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("type", {
        enum: [
            "order",
            "delivery"
        ]
    }).notNull(),
    rating: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("rating").notNull(),
    comment: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("comment"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["uniqueIndex"])("feedback_uniq").on(t.orderId, t.type)
    ]);
const returnRequests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("return_requests", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    orderId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("order_id").notNull(),
    reason: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("reason").notNull(),
    details: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("details"),
    /** requested → approved (pickup booked) → picked_up → received → completed (refunded); or rejected. */ status: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("status", {
        enum: [
            "requested",
            "approved",
            "rejected",
            "picked_up",
            "received",
            "completed"
        ]
    }).notNull().default("requested"),
    /** What's coming back: order item id and how many. */ items: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("items", {
        mode: "json"
    }).$type().notNull().default([]),
    photos: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("photos", {
        mode: "json"
    }).$type().notNull().default([]),
    /** The customer ticked "unused, unwashed, undamaged, in original packaging". */ confirmedCondition: bool("confirmed_condition").notNull().default(false),
    /** Shown to the customer: why it was rejected, or a note on approval. */ adminNote: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("admin_note"),
    pickupAwb: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("pickup_awb"),
    pickupStatus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("pickup_status"),
    decidedAt: ts("decided_at"),
    receivedAt: ts("received_at"),
    createdAt: created(),
    updatedAt: updated()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("returns_order").on(t.orderId)
    ]);
const pageViews = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("page_views", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    sessionId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("session_id").notNull(),
    path: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("path").notNull(),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id"),
    referrer: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("referrer"),
    source: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("source"),
    device: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("device"),
    city: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("city"),
    /** Time the page was visible, and how far down it was scrolled (0–100). */ durationMs: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("duration_ms").notNull().default(0),
    scrollPct: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$integer$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["integer"])("scroll_pct").notNull().default(0),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("pv_created").on(t.createdAt),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("pv_session").on(t.sessionId),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("pv_product").on(t.productId)
    ]);
const siteEvents = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$table$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sqliteTable"])("site_events", {
    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("id").primaryKey(),
    sessionId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("session_id").notNull(),
    type: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("type").notNull(),
    path: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("path"),
    label: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("label"),
    productId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$columns$2f$text$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["text"])("product_id"),
    createdAt: created()
}, (t)=>[
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("ev_created").on(t.createdAt),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sqlite$2d$core$2f$indexes$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["index"])("ev_type").on(t.type)
    ]);
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .settings>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/lib/business.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Who runs the store, in one place: the Contact, About and Terms pages, the footer and the structured data
 * all read from here, so they never disagree. Google Merchant Center's misrepresentation check looks for a
 * named business, a physical address and a way to call, on the site itself.
 */ __turbopack_context__.s([
    "business",
    ()=>business,
    "phoneDisplay",
    ()=>phoneDisplay,
    "phoneE164",
    ()=>phoneE164,
    "postalAddress",
    ()=>postalAddress
]);
function phoneDisplay(n) {
    const d = n.replace(/\D/g, "").replace(/^(?:91|0)(?=[6-9]\d{9}$)/, "");
    return /^[6-9]\d{9}$/.test(d) ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : n.trim();
}
function phoneE164(n) {
    const d = n.replace(/\D/g, "").replace(/^(?:91|0)(?=[6-9]\d{9}$)/, "");
    return /^[6-9]\d{9}$/.test(d) ? `+91${d}` : n.replace(/[^\d+]/g, "");
}
function business(s) {
    const address = s.businessAddress.trim().replace(/\s*\n\s*/g, ", ");
    // The owner doesn't want the street address on the site: only the city/state. Invoices still print it in full.
    const place = /delhi/i.test(address) || /delhi/i.test(s.businessState) ? "Delhi" : s.businessState || null;
    return {
        name: s.legalName.trim() || s.storeName,
        /** "WonderVastra is run by X" only when the registered name differs from the shop name. */ tradingAs: s.legalName.trim() && s.legalName.trim().toLowerCase() !== s.storeName.toLowerCase() ? s.storeName : null,
        /** Where the business is, as shown publicly: "Delhi". */ address: place,
        state: s.businessState || null,
        phone: s.whatsappNumber.trim() ? phoneDisplay(s.whatsappNumber) : null,
        tel: s.whatsappNumber.trim() ? phoneE164(s.whatsappNumber) : null,
        email: s.supportEmail || null,
        hours: s.supportHours || null,
        gstin: s.gstin || null,
        grievanceOfficer: s.grievanceOfficer?.trim() || null
    };
}
function postalAddress(s) {
    const b = business(s);
    if (!b.address) return undefined;
    return {
        "@type": "PostalAddress",
        addressLocality: b.address,
        ...b.state ? {
            addressRegion: b.state
        } : {},
        addressCountry: "IN"
    };
}
}),
"[project]/src/lib/catalog.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "applyFilters",
    ()=>applyFilters,
    "getActiveBrands",
    ()=>getActiveBrands,
    "getActiveCategories",
    ()=>getActiveCategories,
    "getAllCards",
    ()=>getAllCards,
    "getLiveOffers",
    ()=>getLiveOffers,
    "getLiveSales",
    ()=>getLiveSales,
    "getProductBySlug",
    ()=>getProductBySlug,
    "salesWithItems",
    ()=>salesWithItems
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sets$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sets.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/memo.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pricing.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const { products, productImages, variants, categories, brands, reviews, sales, cartOffers } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__["schema"];
function salesWithItems(sales, cards) {
    return sales.filter((s)=>cards.some((c)=>c.inStock && c.saleName === s.name));
}
const getLiveSales = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const now = Date.now();
    const rows = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])("sales", ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(sales).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(sales.active, true)));
    return rows.filter((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLive"])(s, now));
});
const getLiveOffers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const now = Date.now();
    const rows = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])("offers", ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(cartOffers).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(cartOffers.active, true)));
    return rows.filter((o)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLive"])(o, now));
});
const getActiveCategories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])("categories", async ()=>{
        const cats = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(categories).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(categories.active, true)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(categories.sortOrder), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(categories.name));
        const counts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: products.categoryId,
            n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`,
            onSale: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`sum(case when ${products.comingSoon} then 0 else 1 end)`
        }).from(products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.status, "active")).groupBy(products.categoryId);
        const map = new Map(counts.map((c)=>[
                c.id,
                c
            ]));
        // A category with no live listings never appears, so the store can't look half-empty, unless the seller
        // ticked "Show as Coming soon" (a range launching next). One whose listings are all "Coming soon" also shows
        // as launching. Either way it sorts after the ones you can buy today, and becomes normal once something is on sale.
        return cats.map((c)=>({
                ...c,
                productCount: Number(map.get(c.id)?.n ?? 0),
                buyableCount: Number(map.get(c.id)?.onSale ?? 0)
            })).filter((c)=>c.productCount > 0 || c.comingSoon).map((c)=>({
                ...c,
                comingSoon: c.buyableCount === 0
            })).sort((a, b)=>Number(a.comingSoon) - Number(b.comingSoon));
    }));
const getActiveBrands = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])("brands", async ()=>{
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(brands.active, true)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(brands.sortOrder), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(brands.name));
        const counts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: products.brandId,
            n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
        }).from(products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.status, "active")).groupBy(products.brandId);
        const map = new Map(counts.map((c)=>[
                c.id,
                Number(c.n)
            ]));
        return rows.map((b)=>({
                ...b,
                productCount: map.get(b.id) ?? 0
            })).filter((b)=>b.productCount > 0);
    }));
const getAllCards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])("cards", async ()=>{
        const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.status, "active")).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(products.featured), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(products.createdAt));
        if (!rows.length) return [];
        const ids = rows.map((r)=>r.id);
        const [imgs, vars, cats, brandRows, liveSales, ratings] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(productImages.productId, ids)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(productImages.sortOrder)),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(variants.productId, ids), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.active, true))).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(variants.sortOrder)),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(categories),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(brands),
            getLiveSales(),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
                id: reviews.productId,
                avg: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`avg(${reviews.rating})`,
                n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
            }).from(reviews).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(reviews.status, "approved")).groupBy(reviews.productId)
        ]);
        const now = Date.now();
        return rows.flatMap((p)=>{
            const cat = cats.find((c)=>c.id === p.categoryId);
            if (!cat || !cat.active) return [];
            // A hidden brand hides its listings too, the same way a hidden category does.
            const brand = p.brandId ? brandRows.find((b)=>b.id === p.brandId) ?? null : null;
            if (brand && !brand.active) return [];
            const vs = vars.filter((v)=>v.productId === p.id);
            // The card shows the cheapest size, with that size's own MRP.
            const cheapest = vs.length ? vs.reduce((a, v)=>(v.price ?? p.price) < (a.price ?? p.price) ? v : a) : null;
            const base = cheapest ? cheapest.price ?? p.price : p.price;
            const { price, sale } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bestSalePrice"])(base, p.id, p.categoryId, liveSales, now, p.brandId, cheapest?.minPrice);
            let mrp = Math.max(cheapest?.mrp ?? p.compareAtPrice ?? 0, base);
            // Sold as top + bottom: the card shows the set, as the product page does, with the single-piece price beside it.
            const set = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sets$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cheapestSet"])(vs.map((v)=>{
                const b = v.price ?? p.price;
                return {
                    option1: v.option1,
                    option2: v.option2,
                    price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bestSalePrice"])(b, p.id, p.categoryId, liveSales, now, p.brandId, v.minPrice).price,
                    mrp: Math.max(v.mrp ?? p.compareAtPrice ?? 0, b),
                    stock: p.forceOutOfStock || p.comingSoon ? 0 : v.stock
                };
            }));
            let cardPrice = price;
            if (set) {
                cardPrice = set.price;
                mrp = set.mrp;
            }
            const totalStock = p.forceOutOfStock || p.comingSoon ? 0 : vs.reduce((a, v)=>a + Math.max(0, v.stock), 0);
            const r = ratings.find((x)=>x.id === p.id);
            const colors = new Map();
            // Only real colours get dots on the card; text options such as Top / Bottom don't.
            // A piece named with its colour ("Top (Black)") shows one dot for that colour, not one per piece.
            vs.forEach((v)=>{
                if (v.option2 !== "Default" && v.colorHex) {
                    const pc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sets$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["splitPiece"])(v.option2);
                    colors.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sets$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isTop"])(v.option2) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sets$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isBottom"])(v.option2) ? pc.colour ?? "" : v.option2, v.colorHex);
                }
            });
            colors.delete("");
            return [
                {
                    id: p.id,
                    name: p.name,
                    slug: p.slug,
                    shortDescription: p.shortDescription,
                    categoryId: p.categoryId,
                    categoryName: cat.name,
                    categorySlug: cat.slug,
                    brandId: brand?.id ?? null,
                    brandName: brand?.name ?? null,
                    brandSlug: brand?.slug ?? null,
                    isHouse: brand?.isHouse ?? false,
                    images: imgs.filter((i)=>i.productId === p.id).map((i)=>({
                            url: i.url,
                            alt: i.alt
                        })),
                    price: cardPrice,
                    mrp,
                    discountPct: mrp > cardPrice ? Math.round((mrp - cardPrice) / mrp * 100) : 0,
                    setOf2: Boolean(set),
                    piecePrice: set ? set.piece : null,
                    minPieces: p.minPieces,
                    saleName: sale?.name ?? null,
                    saleBadge: sale?.badge ?? null,
                    saleEndsAt: sale && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOpenEnded"])(sale.endsAt) ? sale.endsAt : null,
                    inStock: totalStock > 0,
                    totalStock,
                    lowStock: totalStock > 0 && totalStock <= p.lowStockThreshold,
                    showStockCount: p.showStockCount,
                    comingSoon: p.comingSoon,
                    launchNote: p.launchNote,
                    freeDelivery: p.deliveryMode === "free",
                    deliveryCharge: p.deliveryMode === "free" ? 0 : p.deliveryCharge,
                    codAllowed: p.codAllowed,
                    rating: r ? Number(r.avg) : 0,
                    ratingCount: r ? Number(r.n) : 0,
                    colors: [
                        ...colors
                    ].map(([name, hex])=>({
                            name,
                            hex
                        })),
                    sizes: [
                        ...new Set(vs.map((v)=>v.option1))
                    ],
                    tags: p.tags,
                    featured: p.featured,
                    createdAt: p.createdAt,
                    updatedAt: p.updatedAt,
                    singleVariantId: vs.length === 1 ? vs[0].id : null
                }
            ];
        });
    }));
function applyFilters(cards, f) {
    let out = cards;
    if (f.category) out = out.filter((c)=>c.categorySlug === f.category);
    if (f.brand) {
        const wanted = f.brand.split(",");
        out = out.filter((c)=>c.brandSlug != null && wanted.includes(c.brandSlug));
    }
    if (f.collection) out = out.filter((c)=>c.tags.includes(f.collection));
    if (f.q) {
        const terms = f.q.toLowerCase().split(/\s+/).filter(Boolean);
        out = out.map((c)=>{
            const hay = [
                c.brandName,
                c.name,
                c.categoryName,
                c.shortDescription,
                ...c.tags,
                ...c.colors.map((x)=>x.name)
            ].join(" ").toLowerCase();
            const name = c.name.toLowerCase();
            const matches = terms.every((t)=>hay.includes(t) || hay.includes(t.replace(/s$/, "")));
            return {
                c,
                matches,
                score: terms.filter((t)=>name.includes(t)).length
            };
        }).filter((x)=>x.matches).sort((a, b)=>b.score - a.score).map((x)=>x.c);
    }
    if (f.color) out = out.filter((c)=>c.colors.some((x)=>x.name === f.color));
    if (f.size) out = out.filter((c)=>c.sizes.some((s)=>s === f.size || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sizeKey"])(s) === f.size));
    if (f.min != null) out = out.filter((c)=>c.price >= f.min);
    if (f.max != null) out = out.filter((c)=>c.price <= f.max);
    if (f.onSale) out = out.filter((c)=>c.discountPct > 0);
    if (f.inStock) out = out.filter((c)=>c.inStock);
    if (f.freeDelivery) out = out.filter((c)=>c.freeDelivery);
    const sorted = [
        ...out
    ];
    switch(f.sort){
        case "price_asc":
            sorted.sort((a, b)=>a.price - b.price);
            break;
        case "price_desc":
            sorted.sort((a, b)=>b.price - a.price);
            break;
        case "new":
            sorted.sort((a, b)=>b.createdAt - a.createdAt);
            break;
        case "discount":
            sorted.sort((a, b)=>b.discountPct - a.discountPct);
            break;
        case "rating":
            sorted.sort((a, b)=>b.rating - a.rating || b.ratingCount - a.ratingCount);
            break;
    }
    // Buyable items lead; then sold out; coming-soon items last. All stay visible so Notify me works.
    const rank = (c)=>c.inStock ? 0 : c.comingSoon ? 2 : 1;
    return sorted.sort((a, b)=>rank(a) - rank(b));
}
const getProductBySlug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async (slug)=>{
    const [p] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.slug, slug));
    if (!p || p.status !== "active") return null;
    const [images, vars, cat, approved, brand] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(productImages.productId, p.id)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(productImages.sortOrder)),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.productId, p.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.active, true))).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["asc"])(variants.sortOrder)),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(categories).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(categories.id, p.categoryId)),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(reviews).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(reviews.productId, p.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(reviews.status, "approved"))).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(reviews.createdAt)).limit(30),
        p.brandId ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(brands.id, p.brandId)) : Promise.resolve([])
    ]);
    if (brand[0] && !brand[0].active) return null;
    const liveSales = await getLiveSales();
    const now = Date.now();
    const pricedVariants = vars.map((v)=>{
        const base = v.price ?? p.price;
        const { price, sale } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bestSalePrice"])(base, p.id, p.categoryId, liveSales, now, p.brandId, v.minPrice);
        return {
            id: v.id,
            option1: v.option1,
            option2: v.option2,
            colorHex: v.colorHex,
            sku: v.sku,
            stock: p.forceOutOfStock || p.comingSoon ? 0 : Math.max(0, v.stock),
            price,
            mrp: Math.max(v.mrp ?? p.compareAtPrice ?? 0, base),
            saleName: sale?.name ?? null,
            saleEndsAt: sale && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isOpenEnded"])(sale.endsAt) ? sale.endsAt : null
        };
    });
    return {
        product: p,
        images,
        variants: pricedVariants,
        category: cat[0] ?? null,
        brand: brand[0] ?? null,
        reviews: approved
    };
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/delivery-area.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Where the store delivers. Pure and shared by server and browser.
 * The list is written the way a person would type it: single pincodes, ranges ("110001-110099")
 * or prefixes ("110" = every pincode starting 110), separated by commas, spaces or new lines.
 * A blank list means "all of India".
 */ /** Delhi NCR towns as tick-boxes for the owner; each stands for its pincodes. */ __turbopack_context__.s([
    "NCR_PINCODES",
    ()=>NCR_PINCODES,
    "NCR_TOWNS",
    ()=>NCR_TOWNS,
    "areaLabel",
    ()=>areaLabel,
    "deliversTo",
    ()=>deliversTo,
    "joinArea",
    ()=>joinArea,
    "ncrPlace",
    ()=>ncrPlace,
    "parsePincodes",
    ()=>parsePincodes,
    "splitArea",
    ()=>splitArea,
    "statesForArea",
    ()=>statesForArea
]);
const NCR_TOWNS = [
    {
        name: "Delhi",
        pincodes: "110001-110099"
    },
    {
        name: "Gurugram",
        pincodes: "122001-122018, 122050-122052, 122101-122103"
    },
    {
        name: "Noida & Greater Noida",
        pincodes: "201301-201318"
    },
    {
        name: "Ghaziabad",
        pincodes: "201001-201019, 201102"
    },
    {
        name: "Faridabad",
        pincodes: "121001-121015"
    }
];
const NCR_PINCODES = NCR_TOWNS.map((t)=>t.pincodes).join("\n");
const tokens = (text)=>text.replace(/\/\/[^\n]*/g, "").split(/[\s,;]+/).map((t)=>t.replace(/\s*[-–]\s*/, "-")).filter(Boolean);
function splitArea(text) {
    let left = tokens(text);
    const towns = [];
    for (const t of NCR_TOWNS){
        const need = tokens(t.pincodes);
        if (need.every((x)=>left.includes(x))) {
            towns.push(t.name);
            left = left.filter((x)=>!need.includes(x));
        }
    }
    return {
        towns,
        extra: left.join(", ")
    };
}
function joinArea(towns, extra) {
    return [
        ...NCR_TOWNS.filter((t)=>towns.includes(t.name)).map((t)=>t.pincodes),
        extra.trim()
    ].filter(Boolean).join("\n");
}
function parsePincodes(text) {
    const rules = [];
    const bad = [];
    const tokens = text.replace(/\/\/[^\n]*/g, "").split(/[\s,;]+/).map((t)=>t.trim()).filter(Boolean);
    for (const t of tokens){
        const range = t.match(/^(\d{6})\s*[-–]\s*(\d{6})$/);
        if (range) {
            const a = Number(range[1]), b = Number(range[2]);
            rules.push({
                from: Math.min(a, b),
                to: Math.max(a, b)
            });
        } else if (/^[1-9]\d{5}$/.test(t)) rules.push({
            from: Number(t),
            to: Number(t)
        });
        else if (/^[1-9]\d{1,4}$/.test(t)) {
            const pad = 6 - t.length;
            rules.push({
                from: Number(t) * 10 ** pad,
                to: (Number(t) + 1) * 10 ** pad - 1
            });
        } else bad.push(t);
    }
    return {
        rules,
        bad
    };
}
function deliversTo(pincode, list) {
    if (!/^[1-9]\d{5}$/.test(pincode)) return false;
    if (!list.trim()) return true;
    const n = Number(pincode);
    return parsePincodes(list).rules.some((r)=>n >= r.from && n <= r.to);
}
function ncrPlace(pincode) {
    const n = Number(pincode);
    if (n >= 110001 && n <= 110099) return "Delhi";
    if (n >= 121001 && n <= 121015) return "Faridabad";
    if (n >= 122001 && n <= 122018 || n >= 122050 && n <= 122052 || n >= 122101 && n <= 122103) return "Gurugram";
    if (n >= 201001 && n <= 201019 || n === 201102) return "Ghaziabad";
    if (n >= 201301 && n <= 201318) return n === 201306 || n === 201308 || n === 201310 ? "Greater Noida" : "Noida";
    return null;
}
function areaLabel(s) {
    return s.deliveryPincodes.trim() ? s.deliveryAreaName.trim() || "selected areas" : "India";
}
/** India Post's first two pincode digits → state, for the regions around our delivery area. */ const PIN_STATE = {
    "11": "Delhi",
    "12": "Haryana",
    "13": "Haryana",
    "14": "Punjab",
    "15": "Punjab",
    "16": "Chandigarh",
    "17": "Himachal Pradesh",
    "18": "Jammu and Kashmir",
    "19": "Jammu and Kashmir",
    "20": "Uttar Pradesh",
    "21": "Uttar Pradesh",
    "22": "Uttar Pradesh",
    "23": "Uttar Pradesh",
    "24": "Uttarakhand",
    "25": "Uttar Pradesh",
    "26": "Uttarakhand",
    "27": "Uttar Pradesh",
    "28": "Uttar Pradesh",
    "30": "Rajasthan",
    "31": "Rajasthan",
    "32": "Rajasthan",
    "33": "Rajasthan",
    "34": "Rajasthan"
};
function statesForArea(pincodes) {
    const { rules } = parsePincodes(pincodes);
    if (!rules.length) return null;
    const out = new Set();
    for (const r of rules){
        for(let p = Math.floor(r.from / 10_000); p <= Math.floor(r.to / 10_000); p++){
            const st = PIN_STATE[String(p)];
            if (!st) return null; // An area we don't map: don't hide any state.
            out.add(st);
        }
    }
    return [
        ...out
    ].sort();
}
}),
"[project]/src/lib/memo.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearMemo",
    ()=>clearMemo,
    "memo",
    ()=>memo
]);
/**
 * Short in-memory cache for read-mostly storefront data (catalogue, settings, sales).
 * Only on in production on Cloudflare (CATALOG_CACHE_SECONDS in wrangler.jsonc); off locally and in tests.
 * Cart quotes and checkout still read stock fresh, so a stale card can never oversell.
 * Only resolved values are shared between requests (Workers can't share in-flight I/O across requests).
 */ const store = new Map();
const ttl = ()=>Number(process.env.CATALOG_CACHE_SECONDS ?? 0) * 1000;
async function memo(key, load) {
    const ms = ttl();
    if (!ms) return load();
    const hit = store.get(key);
    if (hit && Date.now() - hit.at < ms) return hit.value;
    const value = await load();
    store.set(key, {
        at: Date.now(),
        value
    });
    return value;
}
function clearMemo() {
    store.clear();
}
}),
"[project]/src/lib/preview.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Look-only preview deployments (e.g. a temporary Netlify link to share for feedback).
 * Browsing works from a read-only catalogue snapshot; ordering and the seller admin are switched off,
 * and search engines are asked to stay away.
 */ __turbopack_context__.s([
    "PREVIEW_MESSAGE",
    ()=>PREVIEW_MESSAGE,
    "previewMode",
    ()=>previewMode
]);
function previewMode() {
    return process.env.PREVIEW_MODE === "1";
}
const PREVIEW_MESSAGE = "This is a preview of WonderVastra. Ordering opens soon.";
}),
"[project]/src/lib/pricing.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Pure pricing engine, shared by the cart quote and order creation so the amount
 * a buyer sees is always the amount charged. Everything is in paise.
 */ __turbopack_context__.s([
    "NO_END",
    ()=>NO_END,
    "bestSalePrice",
    ()=>bestSalePrice,
    "isLive",
    ()=>isLive,
    "isOpenEnded",
    ()=>isOpenEnded,
    "maxPurchasable",
    ()=>maxPurchasable,
    "offerCondition",
    ()=>offerCondition,
    "offerTiers",
    ()=>offerTiers,
    "priceCart",
    ()=>priceCart,
    "rewardLabel",
    ()=>rewardLabel,
    "saleLabel",
    ()=>saleLabel
]);
const NO_END = Date.UTC(2100, 0, 1);
const isOpenEnded = (endsAt)=>endsAt != null && endsAt >= NO_END;
function saleLabel(s) {
    return s.type === "min_price" ? "Special prices" : s.type === "percent" ? `${s.value}% off` : `${rupees(s.value)} off`;
}
function rewardLabel(o) {
    if (o.type === "free_shipping") return "Free delivery";
    if (o.type === "percent") return `${o.value}% off${o.maxDiscount ? ` (up to ${rupees(o.maxDiscount)})` : ""}`;
    return `${rupees(o.value)} off`;
}
function offerCondition(o) {
    if (o.minPieces) return `Pick any ${o.minPieces}`;
    return `Shop for ${rupees(o.minSubtotal)}`;
}
function offerTiers(offers, pieces = 0, subtotal = 0) {
    return [
        ...offers
    ].filter((o)=>o.minSubtotal > 0 || (o.minPieces ?? 0) > 0).sort((a, b)=>(b.minPieces ? 1 : 0) - (a.minPieces ? 1 : 0) || (a.minPieces ?? 0) - (b.minPieces ?? 0) || a.minSubtotal - b.minSubtotal || (a.type === "free_shipping" ? -1 : 1)).map((o)=>({
            minSubtotal: o.minSubtotal,
            minPieces: o.minPieces ?? 0,
            label: offerCondition(o),
            reward: rewardLabel(o),
            reached: subtotal >= o.minSubtotal && pieces >= (o.minPieces ?? 0)
        }));
}
function isLive(r, now) {
    return r.active && (r.startsAt == null || r.startsAt <= now) && (r.endsAt == null || r.endsAt > now);
}
function saleApplies(s, productId, categoryId, brandId) {
    if (s.scope === "all") return true;
    if (s.scope === "category") return s.targetIds.includes(categoryId);
    if (s.scope === "brand") return brandId != null && s.targetIds.includes(brandId);
    return s.targetIds.includes(productId);
}
/** Rupee rounding keeps sale prices clean and predictable. */ function applySale(price, s, minPrice) {
    if (s.type === "min_price") return minPrice && minPrice < price ? minPrice : price;
    const off = s.type === "percent" ? Math.round(price * s.value / 100) : s.value;
    const next = price - off;
    return Math.max(100, Math.round(next / 100) * 100);
}
function bestSalePrice(basePrice, productId, categoryId, sales, now, brandId, minPrice) {
    let best = {
        price: basePrice,
        sale: null
    };
    for (const s of sales){
        if (!isLive(s, now) || !saleApplies(s, productId, categoryId, brandId)) continue;
        const p = applySale(basePrice, s, minPrice);
        if (p < best.price) best = {
            price: p,
            sale: s
        };
    }
    return best;
}
/** Percent discounts are rounded to the whole rupee, like sale prices, so totals never show paise. */ function ruleDiscount(type, value, base, max) {
    if (type === "free_shipping") return 0;
    let d = type === "percent" ? Math.round(base * value / 10000) * 100 : value;
    if (max != null) d = Math.min(d, max);
    return Math.max(0, Math.min(d, base));
}
function priceCart(input) {
    const { now } = input;
    const lines = input.lines.map((l)=>{
        const { price, sale } = bestSalePrice(l.basePrice, l.productId, l.categoryId, input.sales, now, l.brandId, l.minPrice);
        const unitMrp = Math.max(l.compareAt ?? 0, l.basePrice);
        return {
            ...l,
            unitPrice: price,
            unitMrp,
            lineTotal: price * l.qty,
            saleName: sale?.name ?? null
        };
    });
    const subtotal = lines.reduce((a, l)=>a + l.lineTotal, 0);
    const mrpTotal = lines.reduce((a, l)=>a + l.unitMrp * l.qty, 0);
    // Delivery: per listing, combined into one parcel charge.
    const charges = lines.filter((l)=>l.deliveryMode === "flat").map((l)=>l.deliveryCharge);
    const baseShipping = charges.length === 0 ? 0 : input.shippingCombine === "sum" ? charges.reduce((a, b)=>a + b, 0) : Math.max(...charges);
    const liveOffers = input.offers.filter((o)=>isLive(o, now));
    const pieces = lines.reduce((a, l)=>a + l.qty, 0);
    const qualifying = liveOffers.filter((o)=>subtotal >= o.minSubtotal && pieces >= (o.minPieces ?? 0));
    // Best cart-value discount.
    let offer = null;
    let offerDiscount = 0;
    for (const o of qualifying){
        if (o.type === "free_shipping") continue;
        const d = ruleDiscount(o.type, o.value, subtotal, o.maxDiscount);
        if (d > offerDiscount) {
            offer = o;
            offerDiscount = d;
        }
    }
    // Coupon.
    let couponError = input.couponPrecheckError ?? null;
    let coupon = null;
    const c = input.coupon;
    if (c && !couponError) {
        const eligible = c.excludeSaleItems ? lines.filter((l)=>!l.saleName).reduce((a, l)=>a + l.lineTotal, 0) : subtotal;
        if (!isLive(c, now)) couponError = "This coupon has expired or is not active yet.";
        else if (subtotal < c.minSubtotal) couponError = `Add items worth ${rupees(c.minSubtotal - subtotal)} more to use ${c.code}.`;
        else if (c.excludeSaleItems && eligible === 0) couponError = `${c.code} doesn't apply to items already on sale.`;
        else {
            coupon = {
                code: c.code,
                discount: ruleDiscount(c.type, c.value, eligible, c.maxDiscount),
                freeShipping: c.type === "free_shipping"
            };
        }
    }
    // An offer that doesn't combine: the buyer keeps whichever saves more.
    if (coupon && offer && !offer.combinesWithCoupons) {
        if (coupon.discount > offerDiscount || coupon.freeShipping) {
            if (coupon.freeShipping && offerDiscount > baseShipping) {
                coupon = null;
                couponError = `Your "${offer.name}" offer already saves you more than this coupon.`;
            } else {
                offer = null;
                offerDiscount = 0;
            }
        } else {
            coupon = null;
            couponError = `Your "${offer.name}" offer already saves you more than this coupon.`;
        }
    }
    // Free delivery.
    const freeByOffer = qualifying.find((o)=>o.type === "free_shipping");
    let shipping = baseShipping;
    let shippingNote = null;
    if (baseShipping === 0) shippingNote = null; // Free anyway: "Delivery FREE" says it once.
    else if (coupon?.freeShipping) {
        shipping = 0;
        shippingNote = `Free delivery with ${coupon.code}`;
    } else if (freeByOffer) {
        shipping = 0;
        shippingNote = freeByOffer.name;
    }
    // Total discount can't take the goods value below Re 1.
    const couponDiscount = coupon?.discount ?? 0;
    const maxDiscount = Math.max(0, subtotal - 100);
    const totalDiscount = offerDiscount + couponDiscount;
    if (totalDiscount > maxDiscount) {
        const over = totalDiscount - maxDiscount;
        if (coupon && coupon.discount >= over) coupon = {
            ...coupon,
            discount: coupon.discount - over
        };
        else {
            if (coupon) {
                offerDiscount -= over - coupon.discount;
                coupon = {
                    ...coupon,
                    discount: 0
                };
            } else offerDiscount -= over;
        }
    }
    const codFee = input.paymentMethod === "cod" ? input.codFee : 0;
    const finalCoupon = coupon?.discount ?? 0;
    const total = lines.length ? subtotal - offerDiscount - finalCoupon + shipping + codFee : 0;
    // Nudge: closest offer not yet unlocked, skipping free delivery when delivery is already free.
    // A higher tier is only a nudge if it beats what the buyer already gets.
    // For a piece-count offer, "beats" assumes the next piece costs about the same as the average one so far.
    const avg = pieces ? subtotal / pieces : 0;
    const nextRule = liveOffers.filter((o)=>o.minSubtotal > subtotal || (o.minPieces ?? 0) > pieces).filter((o)=>!(o.type === "free_shipping" && (shipping === 0 || baseShipping === 0))).filter((o)=>o.type === "free_shipping" || ruleDiscount(o.type, o.value, Math.max(o.minSubtotal, subtotal + avg * Math.max(0, (o.minPieces ?? 0) - pieces)), o.maxDiscount) > offerDiscount).sort((a, b)=>(a.minPieces ?? 0) - (b.minPieces ?? 0) || a.minSubtotal - b.minSubtotal)[0];
    return {
        lines,
        subtotal,
        mrpTotal,
        savingsOnPrice: mrpTotal - subtotal,
        offer: offer && offerDiscount > 0 ? {
            name: offer.name,
            discount: offerDiscount
        } : null,
        coupon,
        couponError,
        shipping,
        shippingNote,
        codFee,
        total,
        totalSavings: mrpTotal - subtotal + offerDiscount + finalCoupon + (baseShipping - shipping),
        nextOffer: nextRule ? {
            name: nextRule.name,
            type: nextRule.type,
            value: nextRule.value,
            remaining: Math.max(0, nextRule.minSubtotal - subtotal),
            minSubtotal: nextRule.minSubtotal,
            piecesLeft: Math.max(0, (nextRule.minPieces ?? 0) - pieces),
            minPieces: nextRule.minPieces ?? 0
        } : null,
        tiers: lines.length ? offerTiers(liveOffers, pieces, subtotal) : [],
        pieces
    };
}
function rupees(p) {
    return `₹${Math.ceil(p / 100).toLocaleString("en-IN")}`;
}
function maxPurchasable(opts) {
    let cap = Math.max(0, opts.stock);
    if (opts.maxPerOrder != null) cap = Math.min(cap, opts.maxPerOrder);
    if (opts.maxPerCustomer != null) cap = Math.min(cap, Math.max(0, opts.maxPerCustomer - (opts.alreadyBought ?? 0)));
    return cap;
}
}),
"[project]/src/lib/seo.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Structured data (schema.org JSON-LD) that search engines and AI assistants read to understand the store:
 * who sells (Organization / OnlineStore), what (Product, ItemList), where pages sit (BreadcrumbList),
 * and common questions (FAQPage). Keep it truthful: it must match what the page shows.
 */ __turbopack_context__.s([
    "JsonLd",
    ()=>JsonLd,
    "abs",
    ()=>abs,
    "areaPhrase",
    ()=>areaPhrase,
    "brandPhrase",
    ()=>brandPhrase,
    "breadcrumbs",
    ()=>breadcrumbs,
    "faqPage",
    ()=>faqPage,
    "itemList",
    ()=>itemList,
    "organization",
    ()=>organization,
    "returnPolicy",
    ()=>returnPolicy,
    "seoDescription",
    ()=>seoDescription,
    "shippingDetails",
    ()=>shippingDetails,
    "website",
    ()=>website
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delivery-area.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/business.ts [app-rsc] (ecmascript)");
;
;
;
;
function JsonLd({ data }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
            __html: JSON.stringify(data).replace(/</g, "\\u003c")
        }
    }, void 0, false, {
        fileName: "[project]/src/lib/seo.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
const abs = (path)=>path.startsWith("http") ? path : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}${path.startsWith("/") ? "" : "/"}${path}`;
function brandPhrase(names) {
    if (!names.length) return "top brands";
    return names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
function areaPhrase(s) {
    const a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["areaLabel"])(s);
    if (a === "India") return a;
    // Lists only the towns actually ticked in Settings, so the wording never promises more than the pincode list.
    const towns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["splitArea"])(s.deliveryPincodes).towns.map((t)=>t.replace(" & ", ", "));
    return towns.length ? `${a} (${brandPhrase(towns)})` : a;
}
function seoDescription(brandNames, s) {
    return `WonderVastra is an online store for 100% original branded thermal wear, sold below MRP: kids' thermals for ages 2 to 11 and men's thermals, from ${brandPhrase(brandNames)}. Delivering across ${areaPhrase(s)}.`;
}
/** Where we deliver, as schema.org understands it. */ function served(s) {
    if (!s.deliveryPincodes.trim()) return {
        "@type": "Country",
        name: "India"
    };
    return {
        "@type": "Place",
        name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["areaLabel"])(s),
        address: {
            "@type": "PostalAddress",
            addressCountry: "IN"
        }
    };
}
function organization(s, brandNames = []) {
    const b = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["business"])(s);
    return {
        "@context": "https://schema.org",
        "@type": "OnlineStore",
        "@id": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/#store`,
        name: s.storeName,
        legalName: s.legalName || undefined,
        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])(),
        logo: abs("/brand/wondervastra-avatar-1080.png"),
        image: abs("/brand/wondervastra-logo.png"),
        slogan: "Crafted with trust",
        description: seoDescription(brandNames, s),
        email: s.supportEmail || undefined,
        telephone: b.tel || undefined,
        address: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$business$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["postalAddress"])(s),
        taxID: b.gstin || undefined,
        knowsAbout: [
            "Thermal wear",
            "Kids' thermals",
            "Men's thermals",
            "Thermal size charts",
            ...brandNames.map((n)=>`${n} thermals`)
        ],
        areaServed: served(s),
        currenciesAccepted: "INR",
        sameAs: [
            s.instagramUrl,
            s.facebookUrl
        ].filter(Boolean),
        contactPoint: s.supportEmail || b.tel ? [
            {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: s.supportEmail || undefined,
                telephone: b.tel || undefined,
                url: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/info/contact`,
                areaServed: "IN",
                availableLanguage: [
                    "English",
                    "Hindi"
                ]
            }
        ] : undefined,
        hasMerchantReturnPolicy: returnPolicy(s)
    };
}
function website(s) {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/#website`,
        name: s.storeName,
        url: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])(),
        inLanguage: "en-IN",
        publisher: {
            "@id": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/#store`
        },
        // Lets Google show a search box for the store in results.
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/shop?q={search_term_string}`
            },
            "query-input": "required name=search_term_string"
        }
    };
}
function returnPolicy(s) {
    return {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory: s.returnWindowDays > 0 ? "https://schema.org/MerchantReturnFiniteReturnWindow" : "https://schema.org/MerchantReturnNotPermitted",
        merchantReturnDays: s.returnWindowDays || undefined,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn"
    };
}
function shippingDetails(s, charge) {
    return {
        "@type": "OfferShippingDetails",
        shippingRate: {
            "@type": "MonetaryAmount",
            value: (charge / 100).toFixed(2),
            currency: "INR"
        },
        shippingDestination: s.deliveryPincodes.trim() ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parsePincodes"])(s.deliveryPincodes).rules.slice(0, 20).map((r)=>({
                "@type": "DefinedRegion",
                addressCountry: "IN",
                postalCodeRange: {
                    postalCodeBegin: String(r.from),
                    postalCodeEnd: String(r.to)
                }
            })) : {
            "@type": "DefinedRegion",
            addressCountry: "IN"
        },
        deliveryTime: {
            "@type": "ShippingDeliveryTime",
            handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: s.dispatchDays,
                unitCode: "DAY"
            },
            transitTime: {
                "@type": "QuantitativeValue",
                minValue: s.deliveryDaysMin,
                maxValue: s.deliveryDaysMax,
                unitCode: "DAY"
            }
        }
    };
}
function breadcrumbs(items) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((it, i)=>({
                "@type": "ListItem",
                position: i + 1,
                name: it.name,
                item: abs(it.path)
            }))
    };
}
function itemList(name, products) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        numberOfItems: products.length,
        itemListElement: products.slice(0, 50).map((p, i)=>({
                "@type": "ListItem",
                position: i + 1,
                url: abs(`/p/${p.slug}`),
                name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withBrand"])(p.name, p.brandName)
            }))
    };
}
function faqPage(qa) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: qa.map((x)=>({
                "@type": "Question",
                name: x.q,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: x.a
                }
            }))
    };
}
}),
"[project]/src/lib/sets.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Listings sold as a top and a bottom: the price of the set, so cards, titles and the product page all agree. */ /** "Top (Black)" → { base: "Top", colour: "Black" }. Pieces can carry the colour in stock in brackets. */ __turbopack_context__.s([
    "cheapestSet",
    ()=>cheapestSet,
    "isBottom",
    ()=>isBottom,
    "isTop",
    ()=>isTop,
    "setName",
    ()=>setName,
    "splitPiece",
    ()=>splitPiece
]);
function splitPiece(name) {
    const m = name.match(/^(.*?)[\s,]*\(([^()]+)\)\s*$/);
    return m ? {
        base: m[1].trim(),
        colour: m[2].trim()
    } : {
        base: name.trim(),
        colour: null
    };
}
const isBottom = (name)=>/^(bottom|trousers?|lower)$/i.test(splitPiece(name).base);
const isTop = (name)=>/\btop\b/i.test(splitPiece(name).base);
function setName(top, bottom) {
    const t = splitPiece(top), b = splitPiece(bottom);
    const colour = t.colour && t.colour === b.colour ? t.colour : null;
    return `Set (${colour ? t.base : top} + ${colour ? b.base : bottom})${colour ? ` (${colour})` : ""}`;
}
const BOTTOM = {
    test: isBottom
};
const TOP = {
    test: isTop
};
function cheapestSet(vs) {
    const sets = [];
    for (const b of vs.filter((v)=>BOTTOM.test(v.option2))){
        for (const t of vs.filter((v)=>TOP.test(v.option2) && v.option1 === b.option1)){
            sets.push({
                price: t.price + b.price,
                mrp: t.mrp + b.mrp,
                stock: Math.min(t.stock, b.stock)
            });
        }
    }
    if (!sets.length) return null;
    const pool = sets.some((s)=>s.stock > 0) ? sets.filter((s)=>s.stock > 0) : sets;
    const best = pool.reduce((a, s)=>s.price < a.price ? s : a);
    const pieces = vs.filter((v)=>(TOP.test(v.option2) || BOTTOM.test(v.option2)) && (v.stock > 0 || !pool.some((s)=>s.stock > 0)));
    return {
        price: best.price,
        mrp: best.mrp,
        piece: Math.min(...pieces.map((v)=>v.price))
    };
}
}),
"[project]/src/lib/settings.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "DEFAULT_SETTINGS",
    ()=>DEFAULT_SETTINGS,
    "getSettings",
    ()=>getSettings,
    "getSettingsFresh",
    ()=>getSettingsFresh,
    "saveSettings",
    ()=>saveSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$settings$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delivery-area.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/memo.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const DEFAULT_SETTINGS = {
    storeName: "WonderVastra",
    tagline: "100% original brands, always below MRP. Thermals for kids (ages 2–11) and men.",
    announcement: "",
    supportEmail: "",
    whatsappNumber: "",
    /** Invite link to the store's WhatsApp group or channel (chat.whatsapp.com/… or whatsapp.com/channel/…). */ whatsappGroupUrl: "",
    supportHours: "Mon–Sat, 10am–7pm",
    /** Delivery area. Blank pincode list = all of India. */ deliveryAreaName: "Delhi NCR",
    deliveryPincodes: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NCR_PINCODES"],
    instagramUrl: "",
    facebookUrl: "",
    legalName: "",
    /** The named person customers can complain to (Consumer Protection (E-Commerce) Rules, 2020). */ grievanceOfficer: "",
    businessAddress: "",
    /** State the business is registered in; decides CGST+SGST vs IGST on invoices. */ businessState: "",
    gstin: "",
    shippingCombine: "highest",
    defaultDeliveryCharge: 4900,
    codEnabled: true,
    codFee: 3000,
    codMaxOrder: 500000,
    dispatchDays: 2,
    deliveryDaysMin: 3,
    deliveryDaysMax: 5,
    returnWindowDays: 3,
    orderFeedbackEnabled: true,
    deliveryFeedbackEnabled: true,
    adminAlertEmail: "",
    /** A 9 am email to adminAlertEmail: orders to pack, pickups, returns, stock, yesterday, Delhivery wallet. */ dailySummary: true,
    /** A second inbox that also gets every new-order email (after payment succeeds). */ orderCopyEmail: "",
    /** Delhivery: the pickup address name exactly as saved in Delhivery One, its pincode, and parcel defaults. */ /** Seasonal look: light snowfall on the home banner and snowflakes in the top banner. */ winterLook: true,
    delhiveryPickupName: "",
    delhiveryPickupPin: "",
    delhiveryPieceGrams: 250,
    delhiveryBox: "30x25x5"
};
const getSettings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const rows = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memo"])("settings", ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$settings$3e$__["schema"].settings));
    const out = {
        ...DEFAULT_SETTINGS
    };
    for (const r of rows)out[r.key] = r.value;
    // The first tagline promised "the lowest prices", a claim Google Merchant Center can't verify and flags as misrepresentation.
    if (typeof out.tagline === "string") out.tagline = out.tagline.replace(/\s*at the lowest prices/i, ", always below MRP");
    return out;
});
async function getSettingsFresh() {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$settings$3e$__["schema"].settings);
    return {
        ...DEFAULT_SETTINGS,
        ...Object.fromEntries(rows.map((r)=>[
                r.key,
                r.value
            ]))
    };
}
async function saveSettings(values) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clearMemo"])();
    for (const [key, value] of Object.entries(values)){
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$settings$3e$__["schema"].settings).values({
            key,
            value: value,
            updatedAt: Date.now()
        }).onConflictDoUpdate({
            target: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$settings$3e$__["schema"].settings.key,
            set: {
                value: value,
                updatedAt: Date.now()
            }
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/utils.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "devConveniences",
    ()=>devConveniences,
    "escapeHtml",
    ()=>escapeHtml,
    "newId",
    ()=>newId,
    "newToken",
    ()=>newToken,
    "normalizeEmail",
    ()=>normalizeEmail,
    "normalizePhone",
    ()=>normalizePhone,
    "safeNext",
    ()=>safeNext,
    "siteUrl",
    ()=>siteUrl,
    "sizeKey",
    ()=>sizeKey,
    "slugify",
    ()=>slugify,
    "waLink",
    ()=>waLink,
    "withBrand",
    ()=>withBrand
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
;
function newId() {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(9).toString("base64url");
}
function newToken() {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(24).toString("base64url");
}
function slugify(s) {
    return s.toLowerCase().trim().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
}
function safeNext(next, fallback = "/account") {
    if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//") || /[\\\s]/.test(next) || next.length > 300) return fallback;
    try {
        return new URL(next, "https://x.invalid").origin === "https://x.invalid" ? next : fallback;
    } catch  {
        return fallback;
    }
}
function siteUrl() {
    return (("TURBOPACK compile-time value", "http://localhost:3000") || "http://localhost:3000").replace(/\/$/, "");
}
function devConveniences() {
    if ("TURBOPACK compile-time truthy", 1) return true;
    //TURBOPACK unreachable
    ;
}
function escapeHtml(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function normalizePhone(input) {
    if (!input) return null;
    let d = input.replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : null;
}
function normalizeEmail(input) {
    if (!input) return null;
    const e = input.trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? e : null;
}
function waLink(number, text) {
    const n = number.replace(/\D/g, "").replace(/^0(?=[6-9]\d{9}$)/, "").replace(/^(?=[6-9]\d{9}$)/, "91");
    return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
function withBrand(name, brand) {
    return brand && !name.toLowerCase().startsWith(brand.toLowerCase()) ? `${brand} ${name}` : name;
}
function sizeKey(s) {
    return s.replace(/\s*\([^)]*\)\s*$/, "").trim() || s;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__125cbg0fhsio8._.js.map