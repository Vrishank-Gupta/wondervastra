module.exports = [
"[externals]/node:util [external] (node:util, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:util", () => require("node:util"));

module.exports = mod;
}),
"[project]/.next-internal/server/app/admin/login/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/app/admin/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "4086e7cd49560cb0717ccf20d5c99813dffa6b9d41",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminLogin"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$admin$2f$login$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/admin/login/page/actions.js { ACTIONS_MODULE0 => "[project]/src/app/admin/actions.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/admin/actions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$admin$2f$login$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$admin$2f$login$2f$page$2f$actions$2e$js__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/.next-internal/server/app/admin/login/page/actions.js { ACTIONS_MODULE0 => \"[project]/src/app/admin/actions.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/admin/actions.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$admin$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/app/admin/actions.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
/* __next_internal_action_entry_do_not_use__ [{"001cbe4542f80822c4628fcf5fbc89ff7464c044af":{"name":"adminLogout"},"005548534324f7e4ed1785b2f2278d8388f1016a5e":{"name":"walletAction"},"009b4dbac666cba002124c551bd16fff37348169d7":{"name":"refreshTracking"},"00ea44518df423b5c996d79eb8652ae349cfff7113":{"name":"sendSummaryNow"},"401ff461ac8bfd35a8bb50b76c52d2c7df497d2783":{"name":"deleteBrand"},"4051805ec9dfa01f3172ecdc77baaf7294f4afc632":{"name":"resendNotification"},"40536d30b93922e514e9983b94e9e97ab9497cde7c":{"name":"cancelShipmentAction"},"405b6aea0c54b2e81ef8cf181c199eed3bef62cb87":{"name":"saveOffer"},"406658e5423ae4a293f2bf8ea9ef8d05117b4196d8":{"name":"saveBrand"},"406c8950354d462986550bfc519472563b865b5416":{"name":"saveCategory"},"40764d02758dbb924da027c6a4f031711a32cc0961":{"name":"bulkBookShipments"},"4086e7cd49560cb0717ccf20d5c99813dffa6b9d41":{"name":"adminLogin"},"408917fe9eb413b7ea33bf4c1435f89c3150cf6584":{"name":"saveOfferLadder"},"4095754fa816d4669713638d64240c69200cf31263":{"name":"markAlertMessaged"},"4096c1076138b61c28de5747b4642d015b2e5fc900":{"name":"bookPickup"},"4098b09b7892c37c38ea3c6a72c224c098c6587671":{"name":"duplicateProduct"},"409ac18b8e0fc08bd0659d6eb18cc1e2f5dfeb7c1a":{"name":"bulkUpdateStock"},"40a7572493f6f2e7ceffa66406844867a1cd65fab5":{"name":"bulkLabels"},"40b470fcc9a5d3b523bc02e0d29b5d5c40d7c0e6dd":{"name":"setupPickupAction"},"40b5494be3be7957c09de531c447f309f8b34141f6":{"name":"shippingLabel"},"40c30bdb08948ce0052c0269b4e3ff8f22eaf8077f":{"name":"saveCoupon"},"40d61764e79035b8f4dff86c0b78258802cadb04cb":{"name":"updateSettings"},"40dcc5050bc18e5c4f4029708fbf9c235a6256b8db":{"name":"deleteCategory"},"40dff892c9ba2555520e669d449f11088225f4482a":{"name":"saveProduct"},"40ec6439398e001f98d5fe5830cf351e38038ec768":{"name":"saveSale"},"6010497bf719bfae96bf85c9ab414e20e91655dc8e":{"name":"setCustomerBlocked"},"6028242a3fbc9dc1495f301877ee332784637bd5e0":{"name":"updateShipment"},"6041ddec72d17721a12b533e47f7f3098f52a54501":{"name":"addOrderNote"},"605192a29f11f5e306e46c6fe771a5869e5839863b":{"name":"bulkSetProductStatus"},"605905192f2ab0efa83a36af7a157174b2b6b45f70":{"name":"setForceOutOfStock"},"605afeb40e0df63090058a7f25faccae331beb2e49":{"name":"approveReturnAction"},"60706e6fad55250f2c55540189792d657036ef31f4":{"name":"setStaffActive"},"60807c377e00f4a500c87173f4d9ecabe19accb048":{"name":"receiveReturnAction"},"60866589f7832ad6b6bb823b185719e671f1b23be4":{"name":"refundReturnAction"},"60870f24102d7de4ca2786c374d9266e521d830595":{"name":"bulkSetStatus"},"60909f2330a9c86c2545f2ef8ecd2360624c7dc790":{"name":"rejectReturnAction"},"6099f73a794cfd92788623e19004d78b6e568016db":{"name":"changeOwnPassword"},"609ba1beffbcfec334af4e8281202bb7de8f851c51":{"name":"setProductStatus"},"60a7571b56675144fdf11f6a8326e02f27f20c5056":{"name":"moderateReview"},"60ce941e95885c2abfe41f3542d633ef0a107ca69f":{"name":"shipNowAction"},"60d76beb9357f5b914b1db6983aab69aa2d44e8ef7":{"name":"deleteDiscount"},"60fa3c7284a0abcffb59e8c56f37e8bf656d610990":{"name":"bookShipment"},"703694e81d1f4baec4da2ae9ab3b8506827e1bece4":{"name":"addStaff"},"705b3e8e1ae6489f677276a86dddf09ea8098f4222":{"name":"setOrderStatus"},"70fe60ae18b62b4522039b069c7a54f554890c17bf":{"name":"refundOrder"}},"src/app/admin/actions.ts",""] */ __turbopack_context__.s([
    "addOrderNote",
    ()=>addOrderNote,
    "addStaff",
    ()=>addStaff,
    "adminLogin",
    ()=>adminLogin,
    "adminLogout",
    ()=>adminLogout,
    "approveReturnAction",
    ()=>approveReturnAction,
    "bookPickup",
    ()=>bookPickup,
    "bookShipment",
    ()=>bookShipment,
    "bulkBookShipments",
    ()=>bulkBookShipments,
    "bulkLabels",
    ()=>bulkLabels,
    "bulkSetProductStatus",
    ()=>bulkSetProductStatus,
    "bulkSetStatus",
    ()=>bulkSetStatus,
    "bulkUpdateStock",
    ()=>bulkUpdateStock,
    "cancelShipmentAction",
    ()=>cancelShipmentAction,
    "changeOwnPassword",
    ()=>changeOwnPassword,
    "deleteBrand",
    ()=>deleteBrand,
    "deleteCategory",
    ()=>deleteCategory,
    "deleteDiscount",
    ()=>deleteDiscount,
    "duplicateProduct",
    ()=>duplicateProduct,
    "markAlertMessaged",
    ()=>markAlertMessaged,
    "moderateReview",
    ()=>moderateReview,
    "receiveReturnAction",
    ()=>receiveReturnAction,
    "refreshTracking",
    ()=>refreshTracking,
    "refundOrder",
    ()=>refundOrder,
    "refundReturnAction",
    ()=>refundReturnAction,
    "rejectReturnAction",
    ()=>rejectReturnAction,
    "resendNotification",
    ()=>resendNotification,
    "saveBrand",
    ()=>saveBrand,
    "saveCategory",
    ()=>saveCategory,
    "saveCoupon",
    ()=>saveCoupon,
    "saveOffer",
    ()=>saveOffer,
    "saveOfferLadder",
    ()=>saveOfferLadder,
    "saveProduct",
    ()=>saveProduct,
    "saveSale",
    ()=>saveSale,
    "sendSummaryNow",
    ()=>sendSummaryNow,
    "setCustomerBlocked",
    ()=>setCustomerBlocked,
    "setForceOutOfStock",
    ()=>setForceOutOfStock,
    "setOrderStatus",
    ()=>setOrderStatus,
    "setProductStatus",
    ()=>setProductStatus,
    "setStaffActive",
    ()=>setStaffActive,
    "setupPickupAction",
    ()=>setupPickupAction,
    "shipNowAction",
    ()=>shipNowAction,
    "shippingLabel",
    ()=>shippingLabel,
    "updateSettings",
    ()=>updateSettings,
    "updateShipment",
    ()=>updateShipment,
    "walletAction",
    ()=>walletAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$ZodError$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .ZodError>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .number>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .array>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$record$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .record>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .union>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .literal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .admins>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .categories>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .products>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .brands>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .variants>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .productImages>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockMovements$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .stockMovements>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orders>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sales$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .sales>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .coupons>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .cartOffers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockAlerts$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .stockAlerts>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$reviews$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .reviews>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$customers$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .customers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .sessions>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orderItems>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/audit.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$couriers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/couriers.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/inventory.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indexnow$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/indexnow.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$preview$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/preview.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notifications.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/orders.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/passwords.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$razorpay$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/razorpay.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/delivery-area.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/** Field names as the seller sees them on the form, so errors read "Name is too short", not "name: Too small…". */ const FIELD = {
    name: "Name",
    price: "Selling price",
    compareAtPrice: "MRP",
    categoryId: "Category",
    variants: "Sizes & colours",
    option1: "Size",
    option2: "Colour",
    stock: "Stock",
    sku: "SKU",
    slug: "Link",
    code: "Coupon code",
    value: "Amount",
    minSubtotal: "Minimum order",
    startsAt: "Start time",
    endsAt: "End time",
    tagline: "Tagline",
    description: "Description",
    shortDescription: "Short description",
    deliveryCharge: "Delivery charge",
    images: "Photos",
    url: "Photo"
};
function friendly(i) {
    const key = [
        ...i.path
    ].reverse().find((p)=>typeof p === "string");
    const row = i.path.find((p)=>typeof p === "number");
    const label = key === "sizeHeights" ? "A size's height" : (key && FIELD[key]) ?? (key ? key.replace(/([A-Z])/g, " $1").replace(/^./, (c)=>c.toUpperCase()) : "A field");
    const where = typeof row === "number" && key !== "variants" ? ` (row ${row + 1})` : "";
    const msg = i.code === "too_small" ? i.origin === "string" ? "is too short" : i.origin === "array" ? "needs at least one entry" : "is too low" : i.code === "too_big" ? i.origin === "string" ? "is too long" : "is too high" : i.code === "invalid_type" ? "is missing or invalid" : i.message.charAt(0).toLowerCase() + i.message.slice(1);
    return `${label}${where} ${msg}.`;
}
const fail = (e)=>({
        error: e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$ZodError$3e$__["z"].ZodError ? [
            ...new Set(e.issues.map(friendly))
        ].join(" ") : e.message
    });
async function adminLogin(password) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$preview$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["previewMode"])()) return {
        error: "The seller admin is switched off on this preview."
    };
    if (typeof password !== "string" || !password || password.length > 200) return {
        error: "Enter your password."
    };
    const ip = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clientIp"])();
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["peekLimit"])(`admin:${ip}`, 10, 15 * 60_000) || !await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["peekLimit"])("admin-all", 30, 15 * 60_000)) return {
        error: "Too many attempts. Wait 15 minutes."
    };
    const team = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins.active, true));
    team.sort((x, y)=>Number(y.role === "owner") - Number(x.role === "owner"));
    let a;
    for (const t of team)if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyPassword"])(password, t.passwordHash)) {
        a = t;
        break;
    }
    if (!a) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rateLimit"])(`admin:${ip}`, 10, 15 * 60_000);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rateLimit"])("admin-all", 30, 15 * 60_000);
        return {
            error: "Wrong password."
        };
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSession"])("admin", a.id);
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).set({
        lastLoginAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins.id, a.id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])({
        id: a.id,
        name: a.name
    }, "login", "admin", a.id, "Logged in");
    return {
        ok: true
    };
}
async function adminLogout() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["destroySession"])("admin");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/admin/login");
}
/* ---------- categories ---------- */ const CategoryInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60),
    tagline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().nullable(),
    image: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(500).optional().nullable(),
    accent: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^#[0-9a-fA-F]{6}$/),
    sortOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int(),
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    comingSoon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false)
});
async function saveCategory(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const d = CategoryInput.parse(input);
        if (d.id) {
            const [before] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories.id, d.id));
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories).set({
                name: d.name,
                tagline: d.tagline,
                image: d.image,
                accent: d.accent,
                sortOrder: d.sortOrder,
                active: d.active,
                comingSoon: d.comingSoon,
                updatedAt: Date.now()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories.id, d.id));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "category", d.id, `Updated category ${d.name}`, before, d);
        } else {
            const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
            let slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slugify"])(d.name);
            const [dupe] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories.slug, slug));
            if (dupe) slug = `${slug}-${id.slice(0, 4).toLowerCase()}`;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories).values({
                id,
                slug,
                name: d.name,
                tagline: d.tagline,
                image: d.image,
                accent: d.accent,
                sortOrder: d.sortOrder,
                active: d.active,
                comingSoon: d.comingSoon
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "create", "category", id, `Created category ${d.name}`, null, d);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/categories");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function deleteCategory(id) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const [{ n, archived }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`sum(case when ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.status} != 'archived' then 1 else 0 end)`,
        archived: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`sum(case when ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.status} = 'archived' then 1 else 0 end)`
    }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.categoryId, id));
    if (Number(n) > 0) return {
        error: `Move its ${n} listing(s) to another category first, or hide the category instead.`
    };
    if (Number(archived) > 0) return {
        error: `${archived} archived listing(s) still belong to this category. Hide the category instead, so they keep working if you bring them back.`
    };
    const [before] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories.id, id));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$categories$3e$__["schema"].categories.id, id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "delete", "category", id, `Deleted category ${before?.name}`, before);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/categories");
    return {
        ok: true
    };
}
/* ---------- brands ---------- */ const BrandInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(60),
    tagline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().nullable(),
    logo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(500).optional().nullable(),
    image: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(500).optional().nullable(),
    isHouse: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    sortOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int(),
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
async function saveBrand(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const d = BrandInput.parse(input);
        const values = {
            name: d.name,
            tagline: d.tagline || null,
            logo: d.logo || null,
            image: d.image || null,
            isHouse: d.isHouse,
            sortOrder: d.sortOrder,
            active: d.active
        };
        if (d.id) {
            const [before] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.id, d.id));
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).set({
                ...values,
                updatedAt: Date.now()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.id, d.id));
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "brand", d.id, `Updated brand ${d.name}`, before, d);
        } else {
            const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
            let slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slugify"])(d.name);
            const [dupe] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.slug, slug));
            if (dupe) slug = `${slug}-${id.slice(0, 4).toLowerCase()}`;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).values({
                id,
                slug,
                ...values
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "create", "brand", id, `Created brand ${d.name}`, null, d);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/brands");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function deleteBrand(id) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const [{ n }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
    }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.brandId, id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.status, "archived")));
    if (Number(n) > 0) return {
        error: `Move its ${n} listing(s) to another brand first, or hide the brand instead.`
    };
    // Archived listings simply lose the brand (brand is optional), so nothing points at a deleted row.
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).set({
        brandId: null
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.brandId, id));
    const [before] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.id, id));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.id, id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "delete", "brand", id, `Deleted brand ${before?.name}`, before);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/brands");
    return {
        ok: true
    };
}
/* ---------- products ---------- */ const VariantInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    sku: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(60).nullable().optional(),
    option1: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(40),
    option2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(40),
    colorHex: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(9).nullable().optional(),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    mrp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    minPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(true)
});
const ProductInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(120),
    slug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(90).optional(),
    shortDescription: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200).nullable().optional(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(5000).nullable().optional(),
    categoryId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, "Choose a category"),
    brandId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "draft",
        "active",
        "archived"
    ]),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive("Enter a price"),
    compareAtPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    sizeChart: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
        title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(60),
        columns: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(40)).min(1).max(8),
        rows: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(40)).max(8)).max(30)
    })).max(4).default([]),
    tags: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()).default([]),
    featured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    material: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(200).nullable().optional(),
    care: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(1000).nullable().optional(),
    sizeGuide: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(1000).nullable().optional(),
    sizeHeights: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$record$3e$__["z"].record(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(40), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(20).regex(/^(\d{2,3}(\s*[-–]\s*\d{2,3})?)?$/, "Height should be in cm, like 104 or 104–116")).default({}),
    option1Label: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(30),
    option2Label: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(30),
    deliveryMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "free",
        "flat"
    ]),
    deliveryCharge: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    codAllowed: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    returnable: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    forceOutOfStock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    showStockCount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    comingSoon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().default(false),
    launchNote: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(80).optional().nullable(),
    maxPerOrder: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    maxPerCustomer: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    lowStockThreshold: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    minPieces: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(1).max(20).default(1),
    comboFrom: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(2).max(50).nullable().optional(),
    comboAbove: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    hsnCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(12).nullable().optional(),
    seoTitle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(70).nullable().optional(),
    seoDescription: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(170).nullable().optional(),
    images: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
        url: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(500),
        alt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(200).nullable().optional(),
        forOption: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().max(120).nullable().optional()
    })),
    variants: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(VariantInput).min(1, "Add at least one variant")
});
async function saveProduct(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const d = ProductInput.parse(input);
        if (d.status === "active" && !d.images.length) return {
            error: "Add at least one image before publishing."
        };
        const keys = d.variants.filter((v)=>v.active).map((v)=>`${v.option1}|${v.option2}`);
        if (new Set(keys).size !== keys.length) return {
            error: "Two variants have the same size and colour."
        };
        if (d.compareAtPrice && d.compareAtPrice < d.price) return {
            error: "MRP can't be lower than the selling price."
        };
        const highMin = d.variants.find((v)=>v.active && v.minPrice && v.minPrice > (v.price ?? d.price));
        if (highMin) return {
            error: `The minimum price for ${[
                highMin.option1,
                highMin.option2
            ].filter((x)=>x !== "Free size" && x !== "Default").join(" · ") || "this item"} should be lower than its normal price.`
        };
        const lowMrp = d.variants.find((v)=>v.active && v.mrp && v.mrp < (v.price ?? d.price));
        if (lowMrp) return {
            error: `The MRP for ${[
                lowMrp.option1,
                lowMrp.option2
            ].filter((x)=>x !== "Free size" && x !== "Default").join(" · ") || "this item"} can't be lower than its selling price.`
        };
        const id = d.id ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
        const before = d.id ? (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, d.id)))[0] : null;
        const beforeVariants = d.id ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.productId, d.id)) : [];
        let slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slugify"])(d.slug || (before?.slug ?? d.name));
        const [dupe] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.slug, slug));
        if (dupe && dupe.id !== id) slug = `${slug}-${id.slice(0, 4).toLowerCase()}`;
        const values = {
            name: d.name,
            slug,
            shortDescription: d.shortDescription,
            description: d.description,
            categoryId: d.categoryId,
            brandId: d.brandId || null,
            status: d.status,
            price: d.price,
            compareAtPrice: d.compareAtPrice ?? null,
            sizeChart: d.sizeChart,
            tags: d.tags,
            featured: d.featured,
            material: d.material,
            care: d.care,
            sizeGuide: d.sizeGuide,
            sizeHeights: Object.fromEntries(Object.entries(d.sizeHeights).filter(([size, h])=>h && d.variants.some((v)=>v.option1 === size)).map(([size, h])=>[
                    size,
                    h.replace(/\s*[-–]\s*/, "–")
                ])),
            option1Label: d.option1Label,
            option2Label: d.option2Label,
            deliveryMode: d.deliveryMode,
            deliveryCharge: d.deliveryMode === "free" ? 0 : d.deliveryCharge,
            codAllowed: d.codAllowed,
            returnable: d.returnable,
            forceOutOfStock: d.forceOutOfStock,
            showStockCount: d.showStockCount,
            comingSoon: d.comingSoon,
            launchNote: d.comingSoon ? d.launchNote || null : null,
            maxPerOrder: d.maxPerOrder ?? null,
            maxPerCustomer: d.maxPerCustomer ?? null,
            lowStockThreshold: d.lowStockThreshold,
            minPieces: d.minPieces,
            comboFrom: null,
            comboAbove: d.comboAbove ?? null,
            hsnCode: d.hsnCode,
            seoTitle: d.seoTitle,
            seoDescription: d.seoDescription,
            updatedAt: Date.now()
        };
        // Blank SKUs are filled in (brand-name-colour-size), so stock sheets and invoices always have one.
        const brandRow = d.brandId ? (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.name
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.id, d.brandId)))[0] : undefined;
        const code = (s, n)=>s.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, n);
        const usedSkus = new Set(d.variants.map((v)=>v.sku).filter(Boolean));
        for (const v of d.variants){
            if (v.sku) continue;
            const base = [
                code(brandRow?.name ?? "WV", 3),
                code(slug.replace(/-/g, ""), 8),
                v.option2 !== "Default" && code(v.option2, 3),
                v.option1 !== "Free size" && code(v.option1.split(" ")[0], 5)
            ].filter(Boolean).join("-");
            let sku = base;
            let n = 2;
            while(usedSkus.has(sku))sku = `${base}-${n++}`;
            usedSkus.add(sku);
            v.sku = sku;
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].transaction(async (tx)=>{
            if (before) await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).set(values).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, id));
            else await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).values({
                id,
                ...values
            });
            await tx.delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.productId, id));
            if (d.images.length) await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).values(d.images.map((im, i)=>({
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                    productId: id,
                    url: im.url,
                    alt: im.alt ?? d.name,
                    sortOrder: i,
                    // A photo tied to a colour or piece that no longer exists goes back to showing for every variant.
                    forOption: im.forOption && d.variants.some((v)=>v.active && v.option2 === im.forOption) ? im.forOption : null
                })));
            const keep = new Set();
            for (const [i, v] of d.variants.entries()){
                const prev = v.id ? beforeVariants.find((b)=>b.id === v.id) : undefined;
                const vId = prev?.id ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
                keep.add(vId);
                const row = {
                    sku: v.sku || null,
                    option1: v.option1,
                    option2: v.option2,
                    colorHex: v.colorHex || null,
                    price: v.price ?? null,
                    mrp: v.mrp ?? null,
                    minPrice: v.minPrice ?? null,
                    active: v.active,
                    sortOrder: i
                };
                if (prev) {
                    // Relative update: an order placed while this form was open can't be overwritten.
                    const delta = v.stock - prev.stock;
                    await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).set({
                        ...row,
                        stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`max(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.stock} + ${delta}, 0)`
                    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.id, vId));
                    if (delta) await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockMovements$3e$__["schema"].stockMovements).values({
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                        variantId: vId,
                        productId: id,
                        delta,
                        reason: "manual_edit",
                        actor: a.name
                    });
                } else {
                    await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).values({
                        id: vId,
                        productId: id,
                        ...row,
                        stock: v.stock
                    });
                    if (v.stock) await tx.insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockMovements$3e$__["schema"].stockMovements).values({
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                        variantId: vId,
                        productId: id,
                        delta: v.stock,
                        reason: "initial_stock",
                        actor: a.name
                    });
                }
            }
            // Removed variants are retired, not deleted, so past orders stay intact.
            for (const b of beforeVariants)if (!keep.has(b.id)) await tx.update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).set({
                active: false
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.id, b.id));
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, before ? "update" : "create", "product", id, `${before ? "Updated" : "Created"} listing ${d.name}`, before ? {
            ...before,
            variants: beforeVariants
        } : null, d);
        // Switching off "Coming soon" is a launch: everyone who signed up hears about it once.
        const launched = Boolean(before?.comingSoon && !d.comingSoon);
        const notified = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alertNote"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["processStockAlerts"])(id, launched), launched);
        if (d.status === "active") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indexnow$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pingIndexNow"])([
            `/p/${slug}`,
            "/sitemap.xml"
        ]);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/products");
        return {
            ok: true,
            id,
            message: notified ? `Saved. ${notified}` : "Saved."
        };
    } catch (e) {
        return fail(e);
    }
}
async function duplicateProduct(id) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const [p] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, id));
    if (!p) return {
        error: "Not found"
    };
    const newPid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
    const imgs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.productId, id));
    const vars = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.productId, id));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).values({
        ...p,
        id: newPid,
        name: `${p.name} (copy)`,
        slug: `${p.slug}-copy-${newPid.slice(0, 4).toLowerCase()}`,
        status: "draft",
        createdAt: Date.now(),
        updatedAt: Date.now()
    });
    if (imgs.length) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).values(imgs.map((i)=>({
            ...i,
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            productId: newPid
        })));
    if (vars.length) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).values(vars.map((v)=>({
            ...v,
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            productId: newPid,
            stock: 0,
            sku: null
        })));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "create", "product", newPid, `Duplicated ${p.name} as a draft`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/products");
    return {
        ok: true,
        id: newPid
    };
}
async function bulkSetProductStatus(ids, status) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    if (!ids.length) return {
        error: "Select at least one listing."
    };
    if (![
        "draft",
        "active",
        "archived"
    ].includes(status)) return {
        error: "Unknown status."
    };
    let ok = ids;
    if (status === "active") {
        const withImg = new Set((await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.productId
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.productId, ids))).map((r)=>r.id));
        ok = ids.filter((id)=>withImg.has(id));
    }
    if (ok.length) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).set({
        status,
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, ok));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "product", ok.join(","), `Set ${ok.length} listing(s) to ${status}`, null, {
        ids: ok,
        status
    });
    if (status === "active") {
        for (const id of ok)await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["processStockAlerts"])(id);
        const slugs = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            slug: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.slug
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, ok));
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indexnow$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pingIndexNow"])(slugs.map((x)=>`/p/${x.slug}`));
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/products");
    const skipped = ids.length - ok.length;
    const verb = status === "active" ? "Published" : status === "draft" ? "Unpublished" : "Archived";
    return {
        ok: true,
        message: `${verb} ${ok.length} listing${ok.length === 1 ? "" : "s"}.${skipped ? ` ${skipped} skipped: add a photo first.` : ""}`
    };
}
async function setProductStatus(id, status) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    if (![
        "draft",
        "active",
        "archived"
    ].includes(status)) return {
        error: "Unknown status."
    };
    const [p] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, id));
    if (!p) return {
        error: "Not found"
    };
    if (status === "active") {
        const [img] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.id
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.productId, id)).limit(1);
        if (!img) return {
            error: "Add at least one photo before publishing."
        };
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).set({
        status,
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "status", "product", id, `${p.name}: ${p.status} → ${status}`, {
        status: p.status
    }, {
        status
    });
    const notified = status === "active" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alertNote"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["processStockAlerts"])(id)) : "";
    if (status === "active") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$indexnow$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pingIndexNow"])([
        `/p/${p.slug}`
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/products");
    return {
        ok: true,
        message: notified ? `Published. ${notified}` : undefined
    };
}
async function setForceOutOfStock(id, value) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const [p] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, id));
    if (!p) return {
        error: "Not found"
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products).set({
        forceOutOfStock: value,
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products.id, id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "product", id, `${p.name}: marked ${value ? "out of stock" : "back on sale"}`);
    const notified = value ? "" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alertNote"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["processStockAlerts"])(id));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/products");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/inventory");
    return {
        ok: true,
        message: notified || undefined
    };
}
async function bulkUpdateStock(changes) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const ids = changes.map((c)=>c.variantId);
    if (!ids.length) return {
        ok: true
    };
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.id, ids));
    const touched = new Set();
    for (const c of changes){
        const prev = rows.find((r)=>r.id === c.variantId);
        if (!prev || !Number.isInteger(c.stock) || c.stock < 0 || c.stock === prev.stock) continue;
        const delta = c.stock - prev.stock;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants).set({
            stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`max(${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.stock} + ${delta}, 0)`
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$variants$3e$__["schema"].variants.id, c.variantId));
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockMovements$3e$__["schema"].stockMovements).values({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            variantId: c.variantId,
            productId: prev.productId,
            delta,
            reason: "bulk_edit",
            actor: a.name
        });
        touched.add(prev.productId);
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "inventory", null, `Bulk stock edit: ${changes.length} variant(s)`, null, changes);
    const notified = {
        sent: 0,
        manual: 0
    };
    for (const pid of touched){
        const x = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["processStockAlerts"])(pid);
        notified.sent += x.sent;
        notified.manual += x.manual;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/inventory");
    return {
        ok: true,
        message: `Stock saved. ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$inventory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["alertNote"])(notified)}`.trim()
    };
}
async function updateShipment(orderId, input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        if (!o) return {
            error: "Order not found"
        };
        const courier = input.courier.trim() || null;
        const awb = input.awb.trim() || null;
        let trackingUrl = input.trackingUrl.trim() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$couriers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["courierLink"])(courier, awb);
        if (trackingUrl && !/^https?:\/\//i.test(trackingUrl)) return {
            error: "Tracking link must start with http:// or https://"
        };
        trackingUrl = trackingUrl || null;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
            courier,
            awb,
            trackingUrl,
            updatedAt: Date.now()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        const changed = o.awb !== awb || o.courier !== courier || o.trackingUrl !== trackingUrl;
        if (changed) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "shipment", `Shipment details saved: ${courier ?? "courier"} ${awb ?? ""}`.trim(), {
                actor: a.name,
                meta: {
                    before: {
                        courier: o.courier,
                        awb: o.awb,
                        trackingUrl: o.trackingUrl
                    },
                    after: {
                        courier,
                        awb,
                        trackingUrl
                    }
                }
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "shipment", "order", orderId, `${o.number}: AWB ${awb ?? "—"} (${courier ?? "no courier"})`, {
                courier: o.courier,
                awb: o.awb,
                trackingUrl: o.trackingUrl
            }, {
                courier,
                awb,
                trackingUrl
            });
        }
        if (input.markShipped && (o.status === "confirmed" || o.status === "packed")) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(orderId, "shipped", {
                actor: a.name
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "status", "order", orderId, `${o.number}: ${o.status} → shipped`);
        } else if (changed && [
            "shipped",
            "out_for_delivery"
        ].includes(o.status)) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(orderId, "tracking_updated");
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function setOrderStatus(orderId, next, opts = {}) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        if (!o) return {
            error: "Order not found"
        };
        // A booked Delhivery shipment is cancelled with the order, so no courier turns up for it.
        if (next === "cancelled" && o.courier === "Delhivery" && o.awb && [
            "confirmed",
            "packed"
        ].includes(o.status)) {
            const { cancelDelhivery } = await __turbopack_context__.A("[project]/src/lib/shipping.ts [app-rsc] (ecmascript, async loader)");
            await cancelDelhivery(orderId, a.name).catch((e)=>{
                throw new Error(`Couldn't cancel the Delhivery shipment first: ${e.message}`);
            });
        }
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(orderId, next, {
            actor: a.name,
            note: opts.note,
            restock: opts.restock
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "status", "order", orderId, `${o.number}: ${o.status} → ${next}`, {
            status: o.status
        }, {
            status: next,
            ...opts
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function bulkSetStatus(orderIds, next) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const errors = [];
    let done = 0;
    for (const id of orderIds.slice(0, 100)){
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, id));
        if (!o) continue;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["changeOrderStatus"])(id, next, {
                actor: a.name
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "status", "order", id, `${o.number}: ${o.status} → ${next} (bulk)`);
            done++;
        } catch (e) {
            errors.push(`${o.number}: ${e.message}`);
        }
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders");
    return {
        ok: true,
        message: `${done} updated.${errors.length ? ` ${errors.length} skipped: ${errors[0]}` : ""}`
    };
}
async function addOrderNote(orderId, note) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const clean = note.trim().slice(0, 1000);
    if (!clean) return {
        error: "Write a note first."
    };
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "note", clean, {
        actor: a.name
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "note", "order", orderId, "Added an internal note");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
    return {
        ok: true
    };
}
async function refundOrder(orderId, amountPaise, reason) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireOwner"])().catch(()=>null);
    if (!a) return {
        error: "Only the store owner can send refunds."
    };
    try {
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        if (!o) return {
            error: "Order not found"
        };
        if (o.paymentStatus !== "paid" && o.paymentStatus !== "partially_refunded") return {
            error: "This order hasn't been paid."
        };
        const left = o.total - o.refundedTotal;
        if (!Number.isInteger(amountPaise) || amountPaise <= 0 || amountPaise > left) return {
            error: `Enter an amount up to ₹${left / 100}.`
        };
        // Claim the amount first so a double click can't refund twice.
        const claim = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
            refundedTotal: o.refundedTotal + amountPaise,
            updatedAt: Date.now()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.refundedTotal, o.refundedTotal)));
        if (!claim.rowsAffected) return {
            error: "Another refund just happened. Refresh and check."
        };
        let ref = "recorded manually";
        if (o.paymentMethod === "razorpay" && o.razorpayPaymentId && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$razorpay$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["razorpayConfigured"])()) {
            try {
                ref = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$razorpay$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["refundPayment"])(o.razorpayPaymentId, amountPaise, {
                    order: o.number,
                    reason: reason.slice(0, 200)
                })).id;
            } catch (e) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
                    refundedTotal: o.refundedTotal
                }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
                return {
                    error: `Razorpay refused the refund: ${e.message}`
                };
            }
        }
        const total = o.refundedTotal + amountPaise;
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
            paymentStatus: total >= o.total ? "refunded" : "partially_refunded"
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$orders$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addEvent"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "refund", `Refunded ₹${amountPaise / 100} (${ref})${reason ? `: ${reason}` : ""}`, {
            actor: a.name
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "refund", "order", orderId, `${o.number}: refunded ₹${amountPaise / 100}`, {
            refundedTotal: o.refundedTotal
        }, {
            refundedTotal: total,
            ref,
            reason
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(orderId, "order_refunded");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
        return {
            ok: true,
            message: ref === "recorded manually" ? "Refund recorded. No money was sent automatically; pay this one yourself." : "Refund sent through Razorpay."
        };
    } catch (e) {
        return fail(e);
    }
}
async function resendNotification(id) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const status = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["retryNotification"])(id);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "resend", "notification", id, `Resent notification (${status})`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/notifications");
    return status === "sent" ? {
        ok: true,
        message: "Sent."
    } : status === "not_configured" ? {
        error: "This channel isn't connected yet. Add its keys first."
    } : {
        error: "Sending failed again. Check the error in the log."
    };
}
/* ---------- discounts ---------- */ const dt = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().nullable().optional();
const SaleInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60),
    badge: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(20).nullable().optional(),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "percent",
        "flat",
        "min_price"
    ]),
    value: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive(),
    scope: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "all",
        "category",
        "brand",
        "products"
    ]),
    targetIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string()),
    startsAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int(),
    endsAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int(),
    showBanner: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
async function saveSale(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const d = SaleInput.parse(input);
        if (d.endsAt <= d.startsAt) return {
            error: "End time must be after the start time."
        };
        if (d.type === "percent" && d.value > 90) return {
            error: "Percent sales can go up to 90%."
        };
        if (d.scope !== "all" && !d.targetIds.length) return {
            error: "Choose what this sale applies to."
        };
        if (d.type === "flat") {
            const p = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$products$3e$__["schema"].products;
            const scope = d.scope === "all" ? undefined : d.scope === "category" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(p.categoryId, d.targetIds) : d.scope === "brand" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(p.brandId, d.targetIds) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(p.id, d.targetIds);
            const [cheap] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
                name: p.name,
                price: p.price
            }).from(p).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(p.status, "active"), scope)).orderBy(p.price).limit(1);
            if (cheap && d.value >= cheap.price) return {
                error: `₹${d.value / 100} off is more than ${cheap.name} costs (₹${cheap.price / 100}). Use a smaller amount or a percent sale.`
            };
        }
        const id = d.id ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
        if (d.id) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sales$3e$__["schema"].sales).set(d).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sales$3e$__["schema"].sales.id, d.id));
        else await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sales$3e$__["schema"].sales).values({
            ...d,
            id
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, d.id ? "update" : "create", "sale", id, `${d.id ? "Updated" : "Created"} sale ${d.name}`, null, d);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/discounts");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
const CouponInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3).max(24).regex(/^[A-Za-z0-9_-]+$/, "Letters and numbers only"),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).nullable().optional(),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "percent",
        "flat",
        "free_shipping"
    ]),
    value: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    minSubtotal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    maxDiscount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    startsAt: dt,
    endsAt: dt,
    usageLimit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    perCustomerLimit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    firstOrderOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    excludeSaleItems: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
async function saveCoupon(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const d = CouponInput.parse(input);
        const row = {
            ...d,
            code: d.code.toUpperCase()
        };
        if (row.type === "percent" && (row.value < 1 || row.value > 100)) return {
            error: "Percent must be 1 to 100."
        };
        if (row.type === "flat" && row.value < 100) return {
            error: "Enter a discount amount."
        };
        if (row.startsAt && row.endsAt && row.endsAt <= row.startsAt) return {
            error: "End time must be after the start time."
        };
        if (row.type === "flat" && row.minSubtotal > 0 && row.value >= row.minSubtotal) return {
            error: `₹${row.value / 100} off on orders above ₹${row.minSubtotal / 100} gives the order away almost free. Check the amounts.`
        };
        const [dupe] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__["schema"].coupons).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__["schema"].coupons.code, row.code));
        if (dupe && dupe.id !== d.id) return {
            error: `A coupon named ${row.code} already exists.`
        };
        const id = d.id ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
        if (d.id) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__["schema"].coupons).set(row).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__["schema"].coupons.id, d.id));
        else await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__["schema"].coupons).values({
            ...row,
            id
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, d.id ? "update" : "create", "coupon", id, `${d.id ? "Updated" : "Created"} coupon ${row.code}`, null, row);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/discounts");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
const OfferInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "free_shipping",
        "percent",
        "flat"
    ]),
    value: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    minSubtotal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0),
    maxDiscount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive().nullable().optional(),
    combinesWithCoupons: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    startsAt: dt,
    endsAt: dt,
    active: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
async function saveOffer(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const d = OfferInput.parse(input);
        if (d.type === "percent" && (d.value < 1 || d.value > 90)) return {
            error: "Percent must be 1 to 90."
        };
        if (d.startsAt && d.endsAt && d.endsAt <= d.startsAt) return {
            error: "End time must be after the start time."
        };
        if (d.type === "flat" && d.minSubtotal > 0 && d.value >= d.minSubtotal) return {
            error: `₹${d.value / 100} off on carts above ₹${d.minSubtotal / 100} gives the order away almost free. Check the amounts.`
        };
        const id = d.id ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
        if (d.id) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers).set(d).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers.id, d.id));
        else await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers).values({
            ...d,
            id
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, d.id ? "update" : "create", "cart_offer", id, `${d.id ? "Updated" : "Created"} cart offer ${d.name}`, null, d);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/discounts");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
const LadderInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    by: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "value",
        "pieces"
    ]).default("value"),
    steps: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
        min: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().positive(),
        percent: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(1).max(90)
    })).max(10),
    freeDeliveryMin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0).nullable(),
    combinesWithCoupons: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
async function saveOfferLadder(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const parsed = LadderInput.safeParse(input);
    if (!parsed.success) return {
        error: "Each step needs an amount above 0 and a discount from 1% to 90%."
    };
    const d = parsed.data;
    const pieces = d.by === "pieces";
    const inr = (p)=>`₹${(p / 100).toLocaleString("en-IN")}`;
    const what = (n)=>pieces ? `${n} pieces` : inr(n);
    const steps = [
        ...d.steps
    ].sort((x, y)=>x.min - y.min);
    for(let i = 1; i < steps.length; i++){
        if (steps[i].min === steps[i - 1].min) return {
            error: `Two steps start at ${what(steps[i].min)}. Give each step its own amount.`
        };
        if (steps[i].percent <= steps[i - 1].percent) return {
            error: `The ${what(steps[i].min)} step should give more than ${steps[i - 1].percent}%, or buyers gain nothing by adding more.`
        };
    }
    if (pieces && steps.some((s)=>s.min < 2 || s.min > 50)) return {
        error: "Piece steps should be between 2 and 50 pieces."
    };
    const rows = [
        ...steps.map((st)=>({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                name: pieces ? `Pick any ${st.min}, get ${st.percent}% off` : `${st.percent}% off above ${inr(st.min)}`,
                type: "percent",
                value: st.percent,
                minSubtotal: pieces ? 0 : st.min,
                minPieces: pieces ? st.min : 0,
                maxDiscount: null,
                combinesWithCoupons: d.combinesWithCoupons,
                startsAt: null,
                endsAt: null,
                active: true
            })),
        ...d.freeDeliveryMin != null ? [
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                name: d.freeDeliveryMin ? `Free delivery above ${inr(d.freeDeliveryMin)}` : "Free delivery on every order",
                type: "free_shipping",
                value: 0,
                minSubtotal: d.freeDeliveryMin,
                minPieces: 0,
                maxDiscount: null,
                combinesWithCoupons: true,
                startsAt: null,
                endsAt: null,
                active: true
            }
        ] : []
    ];
    const before = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers);
    // One batch, so the store never sees a moment with no offers.
    if (rows.length) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].batch([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers).values(rows)
    ]);
    else await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "cart_offer", null, `Saved discount ladder (${rows.length} offers)`, before, rows);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/", "layout");
    return {
        ok: true
    };
}
async function markAlertMessaged(id) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockAlerts$3e$__["schema"].stockAlerts).set({
        status: "notified",
        notifiedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockAlerts$3e$__["schema"].stockAlerts.id, id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$stockAlerts$3e$__["schema"].stockAlerts.status, "to_message")));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "stock_alert", id, "Messaged buyer about restock");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin");
    return {
        ok: true
    };
}
async function deleteDiscount(kind, id) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const table = kind === "sale" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sales$3e$__["schema"].sales : kind === "coupon" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$coupons$3e$__["schema"].coupons : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$cartOffers$3e$__["schema"].cartOffers;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(table).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(table.id, id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "delete", kind, id, `Deleted ${kind}`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/discounts");
    return {
        ok: true
    };
}
async function moderateReview(id, status) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$reviews$3e$__["schema"].reviews).set({
        status
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$reviews$3e$__["schema"].reviews.id, id));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "moderate", "review", id, `Review ${status}`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/reviews");
    return {
        ok: true
    };
}
async function setCustomerBlocked(id, blocked) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$customers$3e$__["schema"].customers).set({
        blocked
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$customers$3e$__["schema"].customers.id, id));
    if (blocked) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectId, id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectType, "customer")));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, blocked ? "block" : "unblock", "customer", id, `${blocked ? "Blocked" : "Unblocked"} customer`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/customers");
    return {
        ok: true
    };
}
/* ---------- settings & team ---------- */ const money = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int("Use whole paise").min(0, "Can't be negative").max(10_000_000);
const days = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0).max(90);
const text = (max)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(max);
const url = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(""),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().url("Enter a full link starting with https://").max(300)
]);
const email = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(""),
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email("Enter a valid email").max(200)
]);
/** Every setting has a type and a sensible range, so a typo can't break checkout (e.g. a negative COD fee). */ const SettingsInput = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    storeName: text(60).min(2),
    tagline: text(200),
    announcement: text(160),
    supportEmail: email,
    whatsappNumber: text(20).regex(/^[+\d\s-]*$/, "Digits only"),
    instagramUrl: url,
    facebookUrl: url,
    legalName: text(120),
    grievanceOfficer: text(80),
    businessAddress: text(400),
    businessState: text(60),
    gstin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(""),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().toUpperCase().regex(/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, "That doesn't look like a GSTIN (15 characters)")
    ]),
    shippingCombine: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        "highest",
        "sum"
    ]),
    defaultDeliveryCharge: money,
    codEnabled: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    codFee: money,
    codMaxOrder: money,
    dispatchDays: days,
    deliveryDaysMin: days,
    deliveryDaysMax: days,
    returnWindowDays: days,
    orderFeedbackEnabled: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    deliveryFeedbackEnabled: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    adminAlertEmail: email,
    dailySummary: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    orderCopyEmail: email,
    whatsappGroupUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(""),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200).regex(/^https:\/\/(chat\.whatsapp\.com\/[A-Za-z0-9]+|(www\.)?whatsapp\.com\/channel\/[A-Za-z0-9]+)\/?$/, "Paste the invite link from WhatsApp (it starts with https://chat.whatsapp.com/ or https://whatsapp.com/channel/)")
    ]),
    supportHours: text(60),
    deliveryAreaName: text(40),
    winterLook: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    delhiveryPickupName: text(100),
    delhiveryPickupPin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal(""),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().regex(/^[1-9]\d{5}$/, "Enter the 6-digit pincode of your pickup address")
    ]),
    delhiveryPieceGrams: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(10, "Enter the weight of one piece in grams, like 250").max(5000),
    delhiveryBox: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().regex(/^\d{1,3}\s*[x×]\s*\d{1,3}\s*[x×]\s*\d{1,3}$/i, "Enter the box size as length x width x height in cm, like 30x25x5"),
    deliveryPincodes: text(4000).superRefine((t, ctx)=>{
        const { bad } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$delivery$2d$area$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parsePincodes"])(t);
        if (bad.length) ctx.addIssue({
            code: "custom",
            message: `these aren't pincodes, ranges or prefixes: ${bad.slice(0, 5).join(", ")}`
        });
    })
}).partial(); // Unknown keys are dropped.
const SETTING_NAMES = {
    whatsappGroupUrl: "WhatsApp group link",
    deliveryPincodes: "Delivery pincodes",
    whatsappNumber: "WhatsApp number",
    supportEmail: "Support email",
    gstin: "GSTIN",
    adminAlertEmail: "Order alert email"
};
async function updateSettings(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireOwner"])().catch(()=>null);
    if (!a) return {
        error: "Only the store owner can change settings."
    };
    const parsed = SettingsInput.safeParse(input);
    if (!parsed.success) return {
        error: parsed.error.issues.map((i)=>`${SETTING_NAMES[String(i.path[0])] ?? String(i.path[0] ?? "Setting")}: ${i.message}`).join("; ")
    };
    const values = parsed.data;
    const before = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])();
    const min = values.deliveryDaysMin ?? before.deliveryDaysMin, max = values.deliveryDaysMax ?? before.deliveryDaysMax;
    if (min > max) return {
        error: "Fastest delivery days can't be more than the slowest."
    };
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["saveSettings"])(values);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "update", "settings", null, "Updated store settings", before, values);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/", "layout");
    return {
        ok: true
    };
}
async function changeOwnPassword(current, next) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    if (next.length < 8) return {
        error: "Use at least 8 characters."
    };
    if (!await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyPassword"])(current, a.passwordHash)) return {
        error: "Current password is wrong."
    };
    for (const t of (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins)))if (t.id !== a.id && await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyPassword"])(next, t.passwordHash)) return {
        error: "Choose a different password: someone on the team already uses this one."
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).set({
        passwordHash: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hashPassword"])(next)
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins.id, a.id));
    // Sign out every other device, then start a fresh session here.
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectId, a.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectType, "admin")));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createSession"])("admin", a.id);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "password", "admin", a.id, "Changed own password");
    return {
        ok: true,
        message: "Password changed. Other devices have been signed out."
    };
}
async function addStaff(email, name, password) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireOwner"])().catch(()=>null);
    if (!a) return {
        error: "Only the store owner can add staff."
    };
    const clean = email.trim().toLowerCase();
    if (!clean.includes("@") || password.length < 8 || !name.trim()) return {
        error: "Enter a name, an email and a password of at least 8 characters."
    };
    // Login is by password alone, so each person needs their own.
    for (const t of (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins)))if (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyPassword"])(password, t.passwordHash)) return {
        error: "Choose a different password: someone on the team already uses this one."
    };
    const [dupe] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins.email, clean));
    if (dupe) return {
        error: "That email already has access."
    };
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).values({
        id,
        email: clean,
        name: name.trim(),
        passwordHash: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$passwords$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["hashPassword"])(password),
        role: "staff"
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "create", "admin", id, `Added staff ${clean}`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/settings");
    return {
        ok: true
    };
}
async function setStaffActive(id, active) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireOwner"])().catch(()=>null);
    if (!a) return {
        error: "Only the store owner can do this."
    };
    if (id === a.id) return {
        error: "You can't disable your own account."
    };
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).set({
        active
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins.id, id));
    if (!active) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectId, id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectType, "admin")));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, active ? "enable" : "disable", "admin", id, `${active ? "Enabled" : "Disabled"} staff access`);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/settings");
    return {
        ok: true
    };
}
async function bookShipment(orderId, grams) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        if (!(grams >= 50 && grams <= 30000)) return {
            error: "Enter the parcel weight in grams, like 500."
        };
        const { bookDelhivery } = await __turbopack_context__.A("[project]/src/lib/shipping.ts [app-rsc] (ecmascript, async loader)");
        const r = await bookDelhivery(orderId, Math.round(grams), a.name);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "shipment", "order", orderId, `Booked Delhivery shipment ${r.awb}`, null, r);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
        return {
            ok: true,
            awb: r.awb
        };
    } catch (e) {
        return fail(e);
    }
}
async function cancelShipmentAction(orderId) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { cancelDelhivery } = await __turbopack_context__.A("[project]/src/lib/shipping.ts [app-rsc] (ecmascript, async loader)");
        await cancelDelhivery(orderId, a.name);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "shipment", "order", orderId, "Cancelled Delhivery shipment");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function shippingLabel(orderId) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        if (!o?.awb) return {
            error: "Book the shipment first."
        };
        const { labelLink } = await __turbopack_context__.A("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript, async loader)");
        return {
            ok: true,
            url: await labelLink(o.awb)
        };
    } catch (e) {
        return fail(e);
    }
}
async function refreshTracking() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { syncDelhivery } = await __turbopack_context__.A("[project]/src/lib/shipping.ts [app-rsc] (ecmascript, async loader)");
        const r = await syncDelhivery();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders");
        return {
            ok: true,
            updated: r.updated
        };
    } catch (e) {
        return fail(e);
    }
}
async function sendSummaryNow() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])();
    if (!s.adminAlertEmail) return {
        error: "Add your email in \"Email me when a new order comes in\" first, then save."
    };
    try {
        const { sendDailySummary } = await __turbopack_context__.A("[project]/src/lib/daily-summary.ts [app-rsc] (ecmascript, async loader)");
        await sendDailySummary(Date.now(), {
            force: true
        });
        return {
            ok: true,
            to: s.adminAlertEmail
        };
    } catch (e) {
        return fail(e);
    }
}
async function walletAction() {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const { walletBalance } = await __turbopack_context__.A("[project]/src/lib/delhivery-wallet.ts [app-rsc] (ecmascript, async loader)");
    const w = await walletBalance({
        fresh: true
    });
    return w ? {
        ok: true,
        balance: w.balance
    } : {
        error: "Couldn't read the Delhivery wallet right now."
    };
}
async function bookPickup(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date) || !/^\d{2}:\d{2}$/.test(input.time)) return {
            error: "Choose a pickup date and time."
        };
        if (!(input.count >= 1 && input.count <= 500)) return {
            error: "Enter how many parcels are ready, from 1 to 500."
        };
        const s = await (await __turbopack_context__.A("[project]/src/lib/settings.ts [app-rsc] (ecmascript, async loader)")).getSettingsFresh();
        if (!s.delhiveryPickupName.trim()) return {
            error: "Add your Delhivery pickup address name in Settings first."
        };
        const { requestPickup } = await __turbopack_context__.A("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript, async loader)");
        const pickupId = await requestPickup(s.delhiveryPickupName.trim(), input.date, input.time, Math.round(input.count));
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "pickup", "order", null, `Delhivery pickup ${pickupId} on ${input.date} ${input.time} for ${input.count} parcels`);
        return {
            ok: true,
            pickupId
        };
    } catch (e) {
        return fail(e);
    }
}
async function approveReturnAction(returnId, note) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { approveReturn } = await __turbopack_context__.A("[project]/src/lib/returns.ts [app-rsc] (ecmascript, async loader)");
        const r = await approveReturn(returnId, typeof note === "string" ? note.slice(0, 300) : "", a.name);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "return", "return", returnId, `Approved return${r.awb ? `, pickup ${r.awb}` : ""}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders", "layout");
        return {
            ok: true,
            awb: r.awb
        };
    } catch (e) {
        return fail(e);
    }
}
async function rejectReturnAction(returnId, reason) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { rejectReturn } = await __turbopack_context__.A("[project]/src/lib/returns.ts [app-rsc] (ecmascript, async loader)");
        await rejectReturn(returnId, typeof reason === "string" ? reason : "", a.name);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "return", "return", returnId, `Rejected return: ${reason}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders", "layout");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function receiveReturnAction(returnId, restock) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { receiveReturn } = await __turbopack_context__.A("[project]/src/lib/returns.ts [app-rsc] (ecmascript, async loader)");
        await receiveReturn(returnId, Boolean(restock), a.name);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "return", "return", returnId, `Return received${restock ? ", restocked" : ""}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders", "layout");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function refundReturnAction(orderId, amountPaise) {
    const r = await refundOrder(orderId, amountPaise, "Return refund");
    if (!r.error) {
        const { completeReturn } = await __turbopack_context__.A("[project]/src/lib/returns.ts [app-rsc] (ecmascript, async loader)");
        await completeReturn(orderId);
    }
    return r;
}
async function bulkBookShipments(orderIds) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { bookDelhivery, parcelGrams } = await __turbopack_context__.A("[project]/src/lib/shipping.ts [app-rsc] (ecmascript, async loader)");
        const s = await (await __turbopack_context__.A("[project]/src/lib/settings.ts [app-rsc] (ecmascript, async loader)")).getSettingsFresh();
        const orders = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderIds.slice(0, 50)));
        let booked = 0;
        const failed = [];
        for (const o of orders){
            if (o.awb || ![
                "confirmed",
                "packed"
            ].includes(o.status)) continue;
            const pcs = (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
                q: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.qty
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId, o.id))).reduce((x, i)=>x + i.q, 0);
            try {
                await bookDelhivery(o.id, parcelGrams(s, pcs), a.name);
                booked++;
            } catch (e) {
                failed.push(`${o.number}: ${e.message}`);
            }
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders");
        return {
            ok: true,
            booked,
            failed,
            message: `${booked} booked with Delhivery.${failed.length ? ` ${failed.length} couldn't be booked.` : ""}`
        };
    } catch (e) {
        return fail(e);
    }
}
async function bulkLabels(orderIds) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const { labelLink } = await __turbopack_context__.A("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript, async loader)");
        const orders = (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderIds.slice(0, 50)))).filter((o)=>o.awb && o.courier === "Delhivery");
        if (!orders.length) return {
            error: "None of these orders are booked with Delhivery yet."
        };
        const labels = [];
        for (const o of orders){
            try {
                labels.push({
                    number: o.number,
                    url: await labelLink(o.awb)
                });
            } catch  {}
        }
        return {
            ok: true,
            labels
        };
    } catch (e) {
        return fail(e);
    }
}
async function setupPickupAction(input) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        const str = (v, n)=>typeof v === "string" ? v.trim().slice(0, n) : "";
        const w = {
            name: str(input.name, 60),
            address: str(input.address, 200),
            city: str(input.city, 60),
            state: str(input.state, 60),
            pin: str(input.pin, 6),
            phone: str(input.phone, 20)
        };
        if (w.name.length < 3) return {
            error: "Give the pickup address a name, like WonderVastra Warehouse."
        };
        if (!/^[1-9]\d{5}$/.test(w.pin)) return {
            error: "Enter the 6-digit pincode of your pickup address."
        };
        const { getSettingsFresh, saveSettings } = await __turbopack_context__.A("[project]/src/lib/settings.ts [app-rsc] (ecmascript, async loader)");
        const s = await getSettingsFresh();
        if (!input.existing) {
            if (w.address.length < 8 || w.city.length < 2 || w.state.length < 2) return {
                error: "Enter the full pickup address: house/shop, street, city and state."
            };
            if (w.phone.replace(/\D/g, "").length < 10) return {
                error: "Enter a 10-digit phone number for the courier."
            };
            const { registerPickup } = await __turbopack_context__.A("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript, async loader)");
            await registerPickup({
                ...w,
                email: s.supportEmail || s.adminAlertEmail || "support@wondervastra.in"
            });
        }
        await saveSettings({
            delhiveryPickupName: w.name,
            delhiveryPickupPin: w.pin,
            ...!s.businessAddress && w.address ? {
                businessAddress: `${w.address}, ${w.city}, ${w.state} ${w.pin}`
            } : {}
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "settings", "settings", null, `Delhivery pickup address set: ${w.name} (${w.pin})${input.existing ? "" : ", registered with Delhivery"}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/admin/orders", "layout");
        return {
            ok: true
        };
    } catch (e) {
        return fail(e);
    }
}
async function shipNowAction(orderId, grams) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    try {
        if (!(grams >= 50 && grams <= 30000)) return {
            error: "Enter the parcel weight in grams, like 500."
        };
        const { bookDelhivery } = await __turbopack_context__.A("[project]/src/lib/shipping.ts [app-rsc] (ecmascript, async loader)");
        const r = await bookDelhivery(orderId, Math.round(grams), a.name);
        // Book the courier visit too. One pickup per day collects every parcel, so an existing booking is fine.
        const dl = await __turbopack_context__.A("[project]/src/lib/delhivery.ts [app-rsc] (ecmascript, async loader)");
        const { getSettingsFresh } = await __turbopack_context__.A("[project]/src/lib/settings.ts [app-rsc] (ecmascript, async loader)");
        const s = await getSettingsFresh();
        const slot = dl.nextPickupSlot();
        const day = new Date(`${slot.date}T00:00:00+05:30`).toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short"
        });
        const when = `${day} from ${slot.time === "14:00" ? "2 pm" : "11 am"}`;
        const [{ n }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.courier, "Delhivery"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.status, [
            "confirmed",
            "packed"
        ])));
        let pickup = `Pickup booked for ${when}.`;
        try {
            await dl.requestPickup(s.delhiveryPickupName.trim(), slot.date, slot.time, Math.max(1, Number(n)));
        } catch (e) {
            pickup = /already booked/i.test(e.message) ? `Pickup already booked for ${when}; this parcel goes with it.` : `Shipment booked, but the pickup wasn't: ${e.message} Use "Request a pickup" on the Orders page.`;
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).set({
            courierStatus: pickup.startsWith("Shipment booked") ? "Booked, waiting for pickup" : `Booked. ${pickup}`
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        const { addEvent } = await __turbopack_context__.A("[project]/src/lib/orders.ts [app-rsc] (ecmascript, async loader)");
        await addEvent(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "shipment", pickup, {
            actor: a.name
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["audit"])(a, "shipment", "order", orderId, `Shipped with Delhivery ${r.awb}. ${pickup}`);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])(`/admin/orders/${orderId}`);
        return {
            ok: true,
            awb: r.awb,
            pickup
        };
    } catch (e) {
        return fail(e);
    }
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    adminLogin,
    adminLogout,
    saveCategory,
    deleteCategory,
    saveBrand,
    deleteBrand,
    saveProduct,
    duplicateProduct,
    bulkSetProductStatus,
    setProductStatus,
    setForceOutOfStock,
    bulkUpdateStock,
    updateShipment,
    setOrderStatus,
    bulkSetStatus,
    addOrderNote,
    refundOrder,
    resendNotification,
    saveSale,
    saveCoupon,
    saveOffer,
    saveOfferLadder,
    markAlertMessaged,
    deleteDiscount,
    moderateReview,
    setCustomerBlocked,
    updateSettings,
    changeOwnPassword,
    addStaff,
    setStaffActive,
    bookShipment,
    cancelShipmentAction,
    shippingLabel,
    refreshTracking,
    sendSummaryNow,
    walletAction,
    bookPickup,
    approveReturnAction,
    rejectReturnAction,
    receiveReturnAction,
    refundReturnAction,
    bulkBookShipments,
    bulkLabels,
    setupPickupAction,
    shipNowAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(adminLogin, "4086e7cd49560cb0717ccf20d5c99813dffa6b9d41", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(adminLogout, "001cbe4542f80822c4628fcf5fbc89ff7464c044af", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveCategory, "406c8950354d462986550bfc519472563b865b5416", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteCategory, "40dcc5050bc18e5c4f4029708fbf9c235a6256b8db", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveBrand, "406658e5423ae4a293f2bf8ea9ef8d05117b4196d8", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteBrand, "401ff461ac8bfd35a8bb50b76c52d2c7df497d2783", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveProduct, "40dff892c9ba2555520e669d449f11088225f4482a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(duplicateProduct, "4098b09b7892c37c38ea3c6a72c224c098c6587671", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bulkSetProductStatus, "605192a29f11f5e306e46c6fe771a5869e5839863b", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setProductStatus, "609ba1beffbcfec334af4e8281202bb7de8f851c51", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setForceOutOfStock, "605905192f2ab0efa83a36af7a157174b2b6b45f70", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bulkUpdateStock, "409ac18b8e0fc08bd0659d6eb18cc1e2f5dfeb7c1a", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateShipment, "6028242a3fbc9dc1495f301877ee332784637bd5e0", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setOrderStatus, "705b3e8e1ae6489f677276a86dddf09ea8098f4222", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bulkSetStatus, "60870f24102d7de4ca2786c374d9266e521d830595", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addOrderNote, "6041ddec72d17721a12b533e47f7f3098f52a54501", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(refundOrder, "70fe60ae18b62b4522039b069c7a54f554890c17bf", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(resendNotification, "4051805ec9dfa01f3172ecdc77baaf7294f4afc632", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveSale, "40ec6439398e001f98d5fe5830cf351e38038ec768", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveCoupon, "40c30bdb08948ce0052c0269b4e3ff8f22eaf8077f", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveOffer, "405b6aea0c54b2e81ef8cf181c199eed3bef62cb87", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(saveOfferLadder, "408917fe9eb413b7ea33bf4c1435f89c3150cf6584", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(markAlertMessaged, "4095754fa816d4669713638d64240c69200cf31263", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteDiscount, "60d76beb9357f5b914b1db6983aab69aa2d44e8ef7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(moderateReview, "60a7571b56675144fdf11f6a8326e02f27f20c5056", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setCustomerBlocked, "6010497bf719bfae96bf85c9ab414e20e91655dc8e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateSettings, "40d61764e79035b8f4dff86c0b78258802cadb04cb", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(changeOwnPassword, "6099f73a794cfd92788623e19004d78b6e568016db", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(addStaff, "703694e81d1f4baec4da2ae9ab3b8506827e1bece4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setStaffActive, "60706e6fad55250f2c55540189792d657036ef31f4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bookShipment, "60fa3c7284a0abcffb59e8c56f37e8bf656d610990", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(cancelShipmentAction, "40536d30b93922e514e9983b94e9e97ab9497cde7c", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(shippingLabel, "40b5494be3be7957c09de531c447f309f8b34141f6", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(refreshTracking, "009b4dbac666cba002124c551bd16fff37348169d7", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(sendSummaryNow, "00ea44518df423b5c996d79eb8652ae349cfff7113", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(walletAction, "005548534324f7e4ed1785b2f2278d8388f1016a5e", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bookPickup, "4096c1076138b61c28de5747b4642d015b2e5fc900", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(approveReturnAction, "605afeb40e0df63090058a7f25faccae331beb2e49", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(rejectReturnAction, "60909f2330a9c86c2545f2ef8ecd2360624c7dc790", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(receiveReturnAction, "60807c377e00f4a500c87173f4d9ecabe19accb048", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(refundReturnAction, "60866589f7832ad6b6bb823b185719e671f1b23be4", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bulkBookShipments, "40764d02758dbb924da027c6a4f031711a32cc0961", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(bulkLabels, "40a7572493f6f2e7ceffa66406844867a1cd65fab5", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(setupPickupAction, "40b470fcc9a5d3b523bc02e0d29b5d5c40d7c0e6dd", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(shipNowAction, "60ce941e95885c2abfe41f3542d633ef0a107ca69f", null);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .admins>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .auditLogs>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .brands>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .cartOffers>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .categories>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .coupons>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .customers>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .notifications>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orderItems>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orders>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .otpCodes>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .productImages>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .products>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .rateLimits>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .returnRequests>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .reviews>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .sales>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .sessions>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .stockAlerts>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .stockMovements>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .variants>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "schema",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript)");
}),
"[project]/src/lib/audit.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "audit",
    ()=>audit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/memo.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$auditLogs$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .auditLogs>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
async function audit(actor, action, entity, entityId, summary, before, after) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$memo$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clearMemo"])(); // Every admin change is audited, so this keeps the storefront cache in step with it.
    let ip = null;
    try {
        ip = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clientIp"])();
    } catch  {
    /* outside a request */ }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$auditLogs$3e$__["schema"].auditLogs).values({
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
        actorId: actor?.id ?? null,
        actorName: actor?.name ?? "system",
        action,
        entity,
        entityId,
        summary,
        before: before ?? null,
        after: after ?? null,
        ip
    });
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/auth.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "checkOtp",
    ()=>checkOtp,
    "clientIp",
    ()=>clientIp,
    "createSession",
    ()=>createSession,
    "destroySession",
    ()=>destroySession,
    "getAdmin",
    ()=>getAdmin,
    "getCustomer",
    ()=>getCustomer,
    "issueOtp",
    ()=>issueOtp,
    "peekLimit",
    ()=>peekLimit,
    "rateLimit",
    ()=>rateLimit,
    "requireAdmin",
    ()=>requireAdmin,
    "requireCustomer",
    ()=>requireCustomer,
    "requireOwner",
    ()=>requireOwner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .sessions>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$customers$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .customers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .admins>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .rateLimits>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .otpCodes>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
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
const COOKIE = {
    customer: "vv_session",
    admin: "vv_admin"
};
const DAY = 86_400_000;
const TTL = {
    customer: 60 * DAY,
    admin: 7 * DAY
};
const sha = (s)=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHash"])("sha256").update(s).digest("hex");
async function createSession(type, subjectId) {
    const token = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(32).toString("base64url");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions).values({
        tokenHash: sha(token),
        subjectType: type,
        subjectId,
        expiresAt: Date.now() + TTL[type]
    });
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    jar.set(COOKIE[type], token, {
        httpOnly: true,
        sameSite: "lax",
        secure: ("TURBOPACK compile-time value", "development") === "production",
        path: "/",
        maxAge: TTL[type] / 1000
    });
}
async function subjectFromCookie(type) {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const token = jar.get(COOKIE[type])?.value;
    if (!token) return null;
    const [row] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.tokenHash, sha(token)), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.subjectType, type), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gt"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.expiresAt, Date.now())));
    return row?.subjectId ?? null;
}
async function destroySession(type) {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const token = jar.get(COOKIE[type])?.value;
    if (token) await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$sessions$3e$__["schema"].sessions.tokenHash, sha(token)));
    jar.delete(COOKIE[type]);
}
const getCustomer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const id = await subjectFromCookie("customer");
    if (!id) return null;
    const [c] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$customers$3e$__["schema"].customers).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$customers$3e$__["schema"].customers.id, id));
    return c && !c.blocked ? c : null;
});
async function requireCustomer(next = "/account") {
    const c = await getCustomer();
    if (!c) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(`/login?next=${encodeURIComponent(next)}`);
    return c;
}
const getAdmin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cache"])(async ()=>{
    const id = await subjectFromCookie("admin");
    if (!id) return null;
    const [a] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$admins$3e$__["schema"].admins.id, id));
    return a?.active ? a : null;
});
async function requireAdmin() {
    const a = await getAdmin();
    if (!a) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/admin/login");
    return a;
}
async function requireOwner() {
    const a = await requireAdmin();
    if (a.role !== "owner") throw new Error("Only the store owner can do this.");
    return a;
}
async function rateLimit(key, limit, windowMs) {
    const now = Date.now();
    const [row] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits.key, key));
    if (!row || now - row.windowStart > windowMs) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits).values({
            key,
            count: 1,
            windowStart: now
        }).onConflictDoUpdate({
            target: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits.key,
            set: {
                count: 1,
                windowStart: now
            }
        });
        return true;
    }
    if (row.count >= limit) return false;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits).set({
        count: row.count + 1
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits.key, key));
    return true;
}
async function clientIp() {
    const h = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])();
    const cf = h.get("cf-connecting-ip");
    if (cf) return cf;
    if (process.env.CF_BUILD === "1") return "unknown"; // On Cloudflare without the header: one shared, strict bucket.
    return h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}
async function peekLimit(key, limit, windowMs) {
    const [row] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$rateLimits$3e$__["schema"].rateLimits.key, key));
    return !row || Date.now() - row.windowStart > windowMs || row.count < limit;
}
const OTP_TTL = 10 * 60_000;
const OTP_MAX_ATTEMPTS = 5;
async function issueOtp(identifier) {
    const code = String((0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomInt"])(100000, 1000000));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes).set({
        consumedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.identifier, identifier), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isNull"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.consumedAt)));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes).values({
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
        identifier,
        codeHash: sha(`${identifier}:${code}`),
        expiresAt: Date.now() + OTP_TTL
    });
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lt"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.expiresAt, Date.now() - DAY));
    return code;
}
async function checkOtp(identifier, code) {
    const [row] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.identifier, identifier), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isNull"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.consumedAt), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gt"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.expiresAt, Date.now()))).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.createdAt)).limit(1);
    if (!row || row.attempts >= OTP_MAX_ATTEMPTS) return false;
    if (sha(`${identifier}:${code.trim()}`) !== row.codeHash) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes).set({
            attempts: row.attempts + 1
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.id, row.id));
        return false;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes).set({
        consumedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$otpCodes$3e$__["schema"].otpCodes.id, row.id));
    return true;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/cart.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "belowMinimum",
    ()=>belowMinimum,
    "loadCoupon",
    ()=>loadCoupon,
    "piecesAlreadyBought",
    ()=>piecesAlreadyBought,
    "quoteCart",
    ()=>quoteCart,
    "variantLabel",
    ()=>variantLabel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .brands>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pricing.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
/** Cart lines, orders and invoices carry the brand, so "Lux Cozi Cotton Vest" is clear long after purchase. */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const { products, variants, productImages, coupons, orders, orderItems } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__["schema"];
function belowMinimum(p, pieces, cartValue, cart = {
    pieces,
    offerPieces: null
}) {
    if (pieces === 0 || pieces >= p.minPieces) return false;
    if (p.comboAbove != null && cartValue > p.comboAbove) return false;
    return !(cart.offerPieces != null && cart.pieces >= cart.offerPieces);
}
;
;
function variantLabel(p, v) {
    const parts = [];
    if (v.option2 !== "Default") parts.push(v.option2);
    if (v.option1 !== "Free size") parts.push(`${p.option1Label} ${v.option1}`);
    else if (v.option2 === "Default") parts.push("Free size");
    return parts.join(" · ");
}
async function piecesAlreadyBought(productIds, who) {
    const conds = [
        who.customerId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.customerId, who.customerId) : undefined,
        who.email ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.email, who.email) : undefined,
        who.phone ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.phone, who.phone) : undefined
    ].filter(Boolean);
    const out = new Map();
    if (!conds.length || !productIds.length) return out;
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        productId: orderItems.productId,
        n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`sum(${orderItems.qty})`
    }).from(orderItems).innerJoin(orders, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderItems.orderId)).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(orderItems.productId, productIds), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(orders.status, "cancelled"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(orders.status, "pending_payment"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["or"])(...conds))).groupBy(orderItems.productId);
    rows.forEach((r)=>out.set(r.productId, Number(r.n)));
    return out;
}
async function loadCoupon(code, who) {
    const clean = code?.trim().toUpperCase();
    if (!clean) return {
        coupon: null,
        error: null
    };
    const [c] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(coupons).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(coupons.code, clean));
    if (!c || !c.active) return {
        coupon: null,
        error: "That coupon code isn't valid."
    };
    if (c.usageLimit != null && c.usedCount >= c.usageLimit) return {
        coupon: null,
        error: "This coupon has been fully used."
    };
    const conds = [
        who.customerId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.customerId, who.customerId) : undefined,
        who.email ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.email, who.email) : undefined,
        who.phone ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.phone, who.phone) : undefined
    ].filter(Boolean);
    if ((c.perCustomerLimit != null || c.firstOrderOnly) && !conds.length) {
        return {
            coupon: c,
            error: null
        }; // re-checked at checkout once we know the buyer
    }
    if (conds.length) {
        if (c.perCustomerLimit != null) {
            const [{ n }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
                n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
            }).from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.couponCode, clean), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(orders.status, "cancelled"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(orders.status, "pending_payment"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["or"])(...conds)));
            if (Number(n) >= c.perCustomerLimit) return {
                coupon: null,
                error: "You've already used this coupon."
            };
        }
        if (c.firstOrderOnly) {
            const [{ n }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
                n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
            }).from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(orders.status, "cancelled"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ne"])(orders.status, "pending_payment"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["or"])(...conds)));
            if (Number(n) > 0) return {
                coupon: null,
                error: "This coupon is for first orders only."
            };
        }
    }
    return {
        coupon: c,
        error: null
    };
}
/** The single source of truth for cart contents, limits and totals. Never trusts client prices. */ /** Whether any coupon could be used right now: the coupon box only shows when one exists. */ async function anyLiveCoupon() {
    const now = Date.now();
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        startsAt: coupons.startsAt,
        endsAt: coupons.endsAt,
        usageLimit: coupons.usageLimit,
        usedCount: coupons.usedCount
    }).from(coupons).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(coupons.active, true));
    return rows.some((c)=>(c.startsAt == null || c.startsAt <= now) && (c.endsAt == null || c.endsAt > now) && (c.usageLimit == null || c.usedCount < c.usageLimit));
}
async function quoteCart(items, opts = {}) {
    const who = opts.who ?? {};
    const merged = new Map();
    for (const i of items){
        if (i.qty > 0) merged.set(i.variantId, Math.min(999, (merged.get(i.variantId) ?? 0) + Math.floor(i.qty)));
    }
    const ids = [
        ...merged.keys()
    ];
    const vars = ids.length ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(variants.id, ids)) : [];
    const prodIds = [
        ...new Set(vars.map((v)=>v.productId))
    ];
    const [prods, imgs, s, liveSales, liveOffers, bought, couponRes, brandRows] = await Promise.all([
        prodIds.length ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(products.id, prodIds)) : Promise.resolve([]),
        prodIds.length ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(productImages.productId, prodIds)).orderBy(productImages.sortOrder) : Promise.resolve([]),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLiveSales"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLiveOffers"])(),
        piecesAlreadyBought(prodIds, who),
        loadCoupon(opts.couponCode, who),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            id: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.id,
            name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands.name
        }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$brands$3e$__["schema"].brands)
    ]);
    const priceLines = [];
    const meta = new Map();
    const remainingForProduct = new Map();
    for (const v of vars){
        const p = prods.find((x)=>x.id === v.productId);
        if (!p) continue;
        const wanted = merged.get(v.id) ?? 0;
        const stock = p.status === "active" && v.active && !p.forceOutOfStock && !p.comingSoon ? Math.max(0, v.stock) : 0;
        // Caps apply per listing, across its variants.
        const productCap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["maxPurchasable"])({
            stock: Number.MAX_SAFE_INTEGER,
            maxPerOrder: p.maxPerOrder,
            maxPerCustomer: p.maxPerCustomer,
            alreadyBought: bought.get(p.id) ?? 0
        });
        const left = remainingForProduct.has(p.id) ? remainingForProduct.get(p.id) : productCap;
        const maxQty = Math.min(stock, left);
        const qty = Math.min(wanted, maxQty);
        remainingForProduct.set(p.id, left - qty);
        let issue = null;
        if (p.status !== "active" || !v.active) issue = "No longer available";
        else if (p.comingSoon) issue = "Coming soon, not on sale yet";
        else if (stock === 0) issue = "Out of stock";
        else if (left === 0 && p.maxPerCustomer != null) issue = `Limit of ${p.maxPerCustomer} per customer reached`;
        else if (qty < wanted) {
            if (qty === stock) issue = `Only ${stock} left, quantity updated`;
            else if (p.maxPerOrder != null && qty === Math.min(p.maxPerOrder, left)) issue = `Limit of ${p.maxPerOrder} per order`;
            else issue = `Limit of ${p.maxPerCustomer} per customer`;
        }
        meta.set(v.id, {
            variantId: v.id,
            productId: p.id,
            slug: p.slug,
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withBrand"])(p.name, brandRows.find((b)=>b.id === p.brandId)?.name),
            image: imgs.find((i)=>i.productId === p.id)?.url ?? null,
            variantLabel: variantLabel(p, v),
            qty,
            maxQty,
            stock,
            deliveryMode: p.deliveryMode,
            deliveryCharge: p.deliveryCharge,
            codAllowed: p.codAllowed,
            returnable: p.returnable,
            issue,
            sku: v.sku,
            hsnCode: p.hsnCode
        });
        if (qty > 0) {
            priceLines.push({
                key: v.id,
                productId: p.id,
                categoryId: p.categoryId,
                brandId: p.brandId,
                basePrice: v.price ?? p.price,
                compareAt: v.mrp ?? p.compareAtPrice,
                minPrice: v.minPrice,
                qty,
                deliveryMode: p.deliveryMode,
                deliveryCharge: p.deliveryCharge
            });
        }
    }
    // "Sold in 2s": counted per listing across sizes, against the cart's value at normal prices.
    const cartValue = priceLines.reduce((a, l)=>a + l.basePrice * l.qty, 0);
    const cartPieces = priceLines.reduce((a, l)=>a + l.qty, 0);
    const pieceOffers = liveOffers.map((o)=>o.minPieces ?? 0).filter((n)=>n > 0);
    const offerPieces = pieceOffers.length ? Math.min(...pieceOffers) : null;
    const offerPct = offerPieces ? liveOffers.find((o)=>o.minPieces === offerPieces)?.value : null;
    let minimumIssue = null;
    for (const p of prods){
        const own = priceLines.filter((l)=>l.productId === p.id);
        const pieces = own.reduce((a, l)=>a + l.qty, 0);
        if (belowMinimum(p, pieces, cartValue, {
            pieces: cartPieces,
            offerPieces
        }) && !minimumIssue) {
            const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["withBrand"])(p.name, brandRows.find((b)=>b.id === p.brandId)?.name);
            minimumIssue = `${name} is sold in ${p.minPieces}s: add ${p.minPieces - pieces} more (any size, top or trouser)${offerPieces ? `, or make it ${offerPieces} pieces in your cart${offerPct ? ` for ${offerPct}% off` : ""}` : p.comboAbove ? `, or shop for over ₹${Math.round(p.comboAbove / 100).toLocaleString("en-IN")} in all` : ""}.`;
            for (const l of own){
                const m = meta.get(l.key);
                if (m && !m.issue) m.issue = `Add ${p.minPieces - pieces} more to buy this`;
            }
        }
    }
    const paymentMethod = opts.paymentMethod ?? "razorpay";
    const quote = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["priceCart"])({
        lines: priceLines,
        sales: liveSales,
        offers: liveOffers,
        coupon: couponRes.coupon,
        couponPrecheckError: couponRes.error,
        shippingCombine: s.shippingCombine,
        codFee: s.codFee,
        paymentMethod,
        now: Date.now()
    });
    const views = [];
    for (const id of ids){
        const m = meta.get(id);
        if (!m) continue;
        const priced = quote.lines.find((l)=>l.key === id);
        views.push({
            ...m,
            unitPrice: priced?.unitPrice ?? 0,
            unitMrp: priced?.unitMrp ?? 0,
            lineTotal: priced?.lineTotal ?? 0,
            saleName: priced?.saleName ?? null
        });
    }
    let codReason = null;
    if (!s.codEnabled) codReason = "Cash on delivery isn't available right now.";
    else if (views.some((v)=>v.qty > 0 && !v.codAllowed)) codReason = "An item in your cart is prepaid only.";
    else if (s.codMaxOrder && quote.subtotal > s.codMaxOrder) codReason = "Cash on delivery isn't available for orders this large.";
    return {
        ...quote,
        views,
        codAvailable: !codReason,
        codReason,
        blockingIssues: views.some((v)=>v.qty === 0) || Boolean(minimumIssue),
        minimumIssue,
        couponsLive: await anyLiveCoupon()
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/couriers.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Enter an AWB, get the link. If a courier changes its URL, the seller can paste one in the order. */ __turbopack_context__.s([
    "COURIERS",
    ()=>COURIERS,
    "courierLink",
    ()=>courierLink
]);
const COURIERS = [
    {
        name: "Delhivery",
        url: (a)=>`https://www.delhivery.com/track-v2/package/${encodeURIComponent(a)}`
    },
    {
        name: "Shiprocket",
        url: (a)=>`https://shiprocket.co/tracking/${encodeURIComponent(a)}`
    },
    {
        name: "Xpressbees",
        url: (a)=>`https://www.xpressbees.com/shipment/tracking?awbNo=${encodeURIComponent(a)}`
    },
    {
        name: "Ekart",
        url: (a)=>`https://ekartlogistics.com/shipmenttrack/${encodeURIComponent(a)}`
    },
    {
        name: "Blue Dart"
    },
    {
        name: "DTDC"
    },
    {
        name: "India Post"
    },
    {
        name: "Other"
    }
];
function courierLink(name, awb) {
    if (!name || !awb) return null;
    return COURIERS.find((c)=>c.name === name)?.url?.(awb) ?? null;
}
}),
"[project]/src/lib/email-kit.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "C",
    ()=>C,
    "button",
    ()=>button,
    "codeBlock",
    ()=>codeBlock,
    "infoBlock",
    ()=>infoBlock,
    "itemsBlock",
    ()=>itemsBlock,
    "label",
    ()=>label,
    "link",
    ()=>link,
    "noteBlock",
    ()=>noteBlock,
    "productBlock",
    ()=>productBlock,
    "progressBlock",
    ()=>progressBlock,
    "renderEmail",
    ()=>renderEmail,
    "thumb",
    ()=>thumb,
    "totalsBlock",
    ()=>totalsBlock
]);
/**
 * The look of every email the store sends: brand header with the logo, one white card, clear blocks
 * (items with photos, price summary, progress, info rows, notes), and a helpful footer.
 * Email clients only understand tables and inline styles, so everything here is built that way.
 * Colours come from the Lotus Crown logo: deep maroon, gold, ivory.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
const C = {
    page: "#F4EEE6",
    card: "#FFFFFF",
    ink: "#1E1517",
    soft: "#6E6266",
    faint: "#9A8F92",
    line: "#ECE3D8",
    deep: "#2A0E16",
    maroon: "#7A1F35",
    gold: "#B8913F",
    sand: "#FAF5EE",
    pine: "#1F6B4A",
    pineSoft: "#E6F2EB",
    clay: "#A13A1E",
    claySoft: "#FBEAE4",
    amber: "#8A5A00",
    amberSoft: "#FDF3DC"
};
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";
const e = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"];
function thumb(url, w = 112, h = 140) {
    if (!url) return null;
    if (url.includes("res.cloudinary.com") && url.includes("/upload/")) return url.replace("/upload/", `/upload/w_${w},h_${h},c_pad,b_white,q_auto,f_jpg/`);
    return url.startsWith("http") ? url : `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}${url.startsWith("/") ? "" : "/"}${url}`;
}
function button(c, tone = "primary") {
    const bg = tone === "primary" ? C.maroon : C.card, fg = tone === "primary" ? "#FFFFFF" : C.maroon;
    return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0"><tr><td style="background:${bg};border:1.5px solid ${C.maroon};border-radius:3px">
<a href="${e(c.url)}" style="display:inline-block;padding:13px 24px;white-space:nowrap;font-family:${FONT};font-size:15px;font-weight:700;letter-spacing:.2px;color:${fg};text-decoration:none">${e(c.label)}</a></td></tr></table>`;
}
const label = (t)=>`<p style="margin:0 0 8px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.soft}">${e(t)}</p>`;
function itemsBlock(items, heading = "Your items") {
    const rows = items.map((i, n)=>{
        const img = thumb(i.image);
        const mrp = i.unitMrp && i.unitMrp > i.unitPrice ? i.unitMrp * i.qty : null;
        return `<tr>
<td width="64" valign="top" style="padding:${n ? 12 : 0}px 12px 0 0">${img ? `<img src="${e(img)}" width="56" height="70" alt="" style="display:block;width:56px;height:70px;border:1px solid ${C.line};border-radius:2px;background:#fff">` : `<div style="width:56px;height:70px;background:${C.sand};border:1px solid ${C.line}"></div>`}</td>
<td valign="top" style="padding:${n ? 12 : 0}px 0 0;font-family:${FONT};font-size:14px;line-height:1.4;color:${C.ink}">
<b>${e(i.name)}</b>${i.variantLabel ? `<br><span style="color:${C.soft};font-size:13px">${e(i.variantLabel)}</span>` : ""}<br><span style="color:${C.soft};font-size:13px">Qty ${i.qty}</span></td>
<td valign="top" align="right" style="padding:${n ? 12 : 0}px 0 0 8px;font-family:${FONT};font-size:14px;white-space:nowrap;color:${C.ink}"><b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(i.unitPrice * i.qty)}</b>${mrp ? `<br><s style="color:${C.faint};font-size:12px">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(mrp)}</s>` : ""}</td></tr>`;
    }).join("");
    return `<div>${label(heading)}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></div>`;
}
function totalsBlock(t) {
    const row = (l, v, style = "")=>`<tr><td style="padding:3px 0;font-family:${FONT};font-size:14px;color:${C.soft};${style}">${l}</td><td align="right" style="padding:3px 0;font-family:${FONT};font-size:14px;color:${C.ink};white-space:nowrap;${style}">${v}</td></tr>`;
    const saved = (t.mrpTotal ?? 0) - t.subtotal + (t.offerDiscount ?? 0) + (t.couponDiscount ?? 0);
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.line};padding-top:10px;margin-top:4px">
${row("Items", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(t.subtotal))}
${t.offerDiscount ? row(`Extra offer${t.offerName ? ` (${e(t.offerName)})` : ""}`, `−${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(t.offerDiscount)}`, `color:${C.pine}`) : ""}
${t.couponDiscount ? row(`Coupon ${e(t.couponCode ?? "")}`, `−${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(t.couponDiscount)}`, `color:${C.pine}`) : ""}
${row("Delivery", t.shipping ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(t.shipping) : `<span style="color:${C.pine};font-weight:600">Free</span>`)}
${t.codFee ? row("Cash on delivery fee", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(t.codFee)) : ""}
<tr><td style="padding:10px 0 0;border-top:1px solid ${C.line};font-family:${FONT};font-size:16px;font-weight:700;color:${C.ink}">${e(t.paidLabel ?? "Total")}</td><td align="right" style="padding:10px 0 0;border-top:1px solid ${C.line};font-family:${FONT};font-size:18px;font-weight:700;color:${C.ink}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(t.total)}</td></tr>
${saved > 0 ? `<tr><td colspan="2" style="padding:8px 0 0"><span style="display:inline-block;background:${C.pineSoft};color:${C.pine};font-family:${FONT};font-size:13px;font-weight:700;padding:5px 10px;border-radius:2px">You saved ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(saved)} on MRP</span></td></tr>` : ""}
</table>`;
}
function progressBlock(step) {
    const steps = [
        "Confirmed",
        "Packed",
        "Shipped",
        "Out for delivery",
        "Delivered"
    ];
    const cells = steps.map((s, i)=>{
        const done = i <= step, now = i === step;
        return `<td width="20%" align="center" valign="top" style="padding:0 2px">
<div style="height:4px;background:${done ? C.maroon : C.line};border-radius:2px;margin-bottom:8px"></div>
<span style="font-family:${FONT};font-size:11px;line-height:1.25;color:${now ? C.maroon : done ? C.ink : C.faint};font-weight:${now ? 700 : 500}">${s}</span></td>`;
    }).join("");
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed"><tr>${cells}</tr></table>`;
}
function infoBlock(rows) {
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.sand};border:1px solid ${C.line};border-radius:3px">
${rows.map(([l, v], i)=>`<tr><td style="padding:${i ? 0 : 14}px 16px ${i === rows.length - 1 ? 14 : 10}px;font-family:${FONT};font-size:14px;line-height:1.45;color:${C.ink}"><span style="display:block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.soft}">${e(l)}</span>${v}</td></tr>`).join("")}
</table>`;
}
function noteBlock(html, tone = "plain") {
    const [bg, fg, bar] = tone === "good" ? [
        C.pineSoft,
        C.pine,
        C.pine
    ] : tone === "warn" ? [
        C.amberSoft,
        C.amber,
        "#D99A1E"
    ] : tone === "bad" ? [
        C.claySoft,
        C.clay,
        C.clay
    ] : [
        C.sand,
        C.ink,
        C.gold
    ];
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:${bg};border-left:4px solid ${bar};padding:12px 14px;font-family:${FONT};font-size:14px;line-height:1.5;color:${fg}">${html}</td></tr></table>`;
}
function codeBlock(code) {
    return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0"><tr><td style="background:${C.sand};border:1px dashed ${C.gold};border-radius:3px;padding:14px 22px;font-family:'SF Mono',Menlo,Consolas,monospace;font-size:32px;font-weight:700;letter-spacing:10px;color:${C.deep}">${e(code)}</td></tr></table>`;
}
function productBlock(p) {
    const img = thumb(p.image, 240, 300);
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${C.line};border-radius:3px"><tr>
${img ? `<td width="132" valign="top" style="padding:12px"><a href="${e(p.url)}"><img src="${e(img)}" width="120" height="150" alt="" style="display:block;width:120px;height:150px;background:#fff"></a></td>` : ""}
<td valign="middle" style="padding:12px 14px 12px ${img ? 0 : 14}px;font-family:${FONT};color:${C.ink}"><a href="${e(p.url)}" style="color:${C.ink};text-decoration:none;font-size:16px;font-weight:700;line-height:1.35">${e(p.name)}</a>
${p.price ? `<p style="margin:8px 0 0;font-size:15px"><b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(p.price)}</b>${p.mrp && p.mrp > p.price ? ` <s style="color:${C.faint};font-size:13px">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(p.mrp)}</s> <span style="color:${C.pine};font-size:13px;font-weight:700">${Math.round((p.mrp - p.price) / p.mrp * 100)}% off</span>` : ""}</p>` : ""}</td></tr></table>`;
}
const link = (text, url)=>`<a href="${e(url)}" style="color:${C.maroon};font-weight:600;text-decoration:underline">${e(text)}</a>`;
/** Blocks start with "<" + table/div: placed as they are. Anything else is a paragraph. */ const isBlock = (l)=>/^\s*<(table|div)/i.test(l);
function renderEmail(m, footer, opts = {}) {
    const site = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])();
    const admin = opts.audience === "admin" || /store alert|daily store summary/i.test(footer);
    const body = m.lines.map((l)=>isBlock(l) ? `<tr><td style="padding:0 0 18px">${l}</td></tr>` : `<tr><td style="padding:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.ink}">${l}</td></tr>`).join("");
    const help = admin ? `<a href="${site}/admin" style="color:${C.soft}">Open admin</a>` : `Questions? Just reply to this email${opts.supportEmail ? ` or write to <a href="mailto:${e(opts.supportEmail)}" style="color:${C.soft}">${e(opts.supportEmail)}</a>` : ""}.<br>
<a href="${site}/shop" style="color:${C.soft}">Shop</a> &nbsp;·&nbsp; <a href="${site}/track" style="color:${C.soft}">Track an order</a> &nbsp;·&nbsp; <a href="${site}/info/returns-policy" style="color:${C.soft}">Returns</a> &nbsp;·&nbsp; <a href="${site}/info/contact" style="color:${C.soft}">Help</a>`;
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light"><title>${e(m.heading)}</title></head>
<body style="margin:0;padding:0;background:${C.page};-webkit-text-size-adjust:100%">
${m.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${e(m.preheader)}${"&#8204;&nbsp;".repeat(60)}</div>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page}"><tr><td align="center" style="padding:24px 12px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td align="center" style="background:${C.deep};padding:20px 24px 16px;border-radius:4px 4px 0 0">
<a href="${site}" style="text-decoration:none"><img src="${site}/brand/email-logo.png" width="120" height="102" alt="WonderVastra" style="display:block;width:120px;height:102px;border:0;color:#F3E7D3;font-family:${SERIF};font-size:22px;letter-spacing:3px"></a></td></tr>
<tr><td style="height:3px;background:${C.gold};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="background:${C.card};padding:30px 28px 14px;border:1px solid ${C.line};border-top:0;border-radius:0 0 4px 4px">
${m.eyebrow ? `<p style="margin:0 0 8px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:${admin ? C.gold : C.soft}">${e(m.eyebrow)}</p>` : ""}
<h1 style="margin:0 0 18px;font-family:${SERIF};font-size:26px;line-height:1.25;font-weight:400;color:${C.deep}">${e(m.heading)}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}
${m.cta ? `<tr><td style="padding:4px 0 ${m.secondary ? 10 : 20}px">${button(m.cta)}</td></tr>` : ""}
${m.secondary ? `<tr><td style="padding:0 0 20px;font-family:${FONT};font-size:14px"><a href="${e(m.secondary.url)}" style="color:${C.maroon};font-weight:600">${e(m.secondary.label)} →</a></td></tr>` : ""}
</table></td></tr>
<tr><td align="center" style="padding:20px 16px 0;font-family:${FONT};font-size:12px;line-height:1.7;color:${C.soft}">
${help}<br><span style="color:${C.faint}">${e(footer)}</span><br><span style="color:${C.faint}">WonderVastra · 100% original thermals · Delhi NCR</span></td></tr>
</table></td></tr></table></body></html>`;
}
}),
"[project]/src/lib/format.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Client-safe formatters. */ __turbopack_context__.s([
    "PAYMENT_LABEL",
    ()=>PAYMENT_LABEL,
    "STATUS_LABEL",
    ()=>STATUS_LABEL,
    "formatDate",
    ()=>formatDate,
    "formatDateTime",
    ()=>formatDateTime,
    "money",
    ()=>money
]);
function money(paise) {
    const r = paise / 100;
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: Number.isInteger(r) ? 0 : 2,
        maximumFractionDigits: 2
    }).format(r);
}
function formatDate(ms) {
    if (!ms) return "—";
    return new Date(ms).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata"
    });
}
function formatDateTime(ms) {
    if (!ms) return "—";
    return new Date(ms).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kolkata"
    });
}
const STATUS_LABEL = {
    pending_payment: "Awaiting payment",
    confirmed: "Confirmed",
    packed: "Packed",
    shipped: "Shipped",
    out_for_delivery: "Out for delivery",
    delivered: "Delivered",
    cancelled: "Cancelled",
    return_requested: "Return requested",
    returned: "Returned"
};
const PAYMENT_LABEL = {
    pending: "Unpaid",
    paid: "Paid",
    failed: "Failed",
    refunded: "Refunded",
    partially_refunded: "Part refunded"
};
}),
"[project]/src/lib/indexnow.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INDEXNOW_KEY",
    ()=>INDEXNOW_KEY,
    "pingIndexNow",
    ()=>pingIndexNow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
const INDEXNOW_KEY = "03eb3bf037857d9b10a22c0361205d80";
async function pingIndexNow(paths) {
    const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])();
    if (!paths.length || !base.startsWith("https://") || base.includes("localhost")) return;
    try {
        await fetch("https://api.indexnow.org/indexnow", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify({
                host: new URL(base).host,
                key: INDEXNOW_KEY,
                keyLocation: `${base}/${INDEXNOW_KEY}.txt`,
                urlList: paths.map((p)=>`${base}${p}`)
            }),
            signal: AbortSignal.timeout(4000)
        });
    } catch (e) {
        console.error("IndexNow ping failed", e);
    }
}
}),
"[project]/src/lib/inventory.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "alertNote",
    ()=>alertNote,
    "processStockAlerts",
    ()=>processStockAlerts,
    "restocksToMessage",
    ()=>restocksToMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .productImages>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notifications.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
const { products, variants, stockAlerts } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__["schema"];
function alertNote(r, launched = false) {
    const parts = [];
    if (r.sent) parts.push(`${r.sent} waiting ${r.sent === 1 ? "customer" : "customers"} notified it's ${launched ? "now available" : "back in stock"}.`);
    if (r.manual) parts.push(`${r.manual} left only a phone number: message them from the Dashboard.`);
    return parts.join(" ");
}
async function processStockAlerts(productId, launch = false) {
    const none = {
        sent: 0,
        manual: 0
    };
    const [p] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(products).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.id, productId));
    if (!p || p.status !== "active" || p.forceOutOfStock || p.comingSoon) return none;
    const vars = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(variants).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.productId, productId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.active, true)));
    const available = vars.filter((v)=>v.stock > 0).map((v)=>v.id);
    if (!available.length) return none;
    const waiting = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(stockAlerts).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(stockAlerts.productId, productId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(stockAlerts.status, "waiting"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["or"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isNull"])(stockAlerts.variantId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(stockAlerts.variantId, available))));
    const canWhatsapp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["whatsappConfigured"])();
    const out = {
        sent: 0,
        manual: 0
    };
    for (const a of waiting){
        // Phone-only alerts can't be sent until WhatsApp is connected: they wait in the admin for a manual message.
        const manual = !a.email && !canWhatsapp;
        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(stockAlerts).set({
            status: manual ? "to_message" : "notified",
            notifiedAt: Date.now()
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(stockAlerts.id, a.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(stockAlerts.status, "waiting")));
        if (!res.rowsAffected) continue;
        if (manual) out.manual++;
        else {
            out.sent++;
            const img = (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
                url: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.url
            }).from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.productId, p.id)).orderBy(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$productImages$3e$__["schema"].productImages.sortOrder).limit(1))[0]?.url ?? null;
            const cheapest = vars.filter((v)=>v.stock > 0).sort((x, y)=>(x.price ?? p.price) - (y.price ?? p.price))[0];
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sendBackInStock"])(a, p.name, p.slug, launch, {
                image: img,
                price: cheapest?.price ?? p.price,
                mrp: cheapest?.mrp ?? p.compareAtPrice
            });
        }
    }
    return out;
}
async function restocksToMessage(productId) {
    const rows = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        id: stockAlerts.id,
        phone: stockAlerts.phone,
        product: products.name,
        slug: products.slug,
        size: variants.option1
    }).from(stockAlerts).innerJoin(products, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(products.id, stockAlerts.productId)).leftJoin(variants, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.id, stockAlerts.variantId)).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(stockAlerts.status, "to_message"), productId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(stockAlerts.productId, productId) : undefined));
    return rows.filter((r)=>r.phone).map((r)=>({
            id: r.id,
            phone: r.phone,
            product: r.product,
            url: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/p/${r.slug}?utm_source=back_in_stock`,
            size: r.size && r.size !== "Free size" ? r.size : null
        }));
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/notifications.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "adminNewOrderEmail",
    ()=>adminNewOrderEmail,
    "adminReturnEmail",
    ()=>adminReturnEmail,
    "backInStockEmail",
    ()=>backInStockEmail,
    "buildOrderMessage",
    ()=>buildOrderMessage,
    "contactEmail",
    ()=>contactEmail,
    "dispatch",
    ()=>dispatch,
    "emailConfigured",
    ()=>emailConfigured,
    "feedbackLink",
    ()=>feedbackLink,
    "notifyOrder",
    ()=>notifyOrder,
    "otpEmail",
    ()=>otpEmail,
    "renderEmail",
    ()=>renderEmail,
    "retryNotification",
    ()=>retryNotification,
    "sendBackInStock",
    ()=>sendBackInStock,
    "sendOtpMessage",
    ()=>sendOtpMessage,
    "trackingLink",
    ()=>trackingLink,
    "whatsappChatLink",
    ()=>whatsappChatLink,
    "whatsappConfigured",
    ()=>whatsappConfigured
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/select.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .notifications>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orders>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .orderItems>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema .returnRequests>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/settings.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/email-kit.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
function emailConfigured() {
    return Boolean(process.env.RESEND_API_KEY);
}
function whatsappConfigured() {
    return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}
const trackingLink = (o)=>`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/order/${o.accessToken}`;
const feedbackLink = (o, type)=>`${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/feedback/${o.accessToken}?type=${type}`;
/** Where the buyer tracks the parcel: courier link if we have it, otherwise our order page. */ const parcelLink = (o)=>o.trackingUrl || trackingLink(o);
const RETURN_NOW = {
    requested: "We've received your return request and will reply within 1 working day.",
    approved: "Your return is approved. Our courier will pick it up from your address.",
    rejected: "We couldn't accept this return.",
    picked_up: "Your return has been picked up and is on its way to us.",
    received: "We've received your return. Your refund is on its way.",
    completed: "Your refund has been issued."
};
const RETURN_HEADING = {
    requested: "We've got your return request",
    approved: "Return approved, pickup booked",
    rejected: "About your return request",
    picked_up: "Your return is on its way to us",
    received: "We've received your return",
    completed: "Your refund has been issued"
};
const day = (t)=>new Date(t + 5.5 * 3600_000).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        timeZone: "UTC"
    });
const STEP = {
    order_placed: 0,
    order_packed: 1,
    order_shipped: 2,
    tracking_updated: 2,
    out_for_delivery: 3,
    order_delivered: 4
};
function buildOrderMessage(event, o, opts) {
    const first = o.name.split(" ")[0];
    const track = trackingLink(o);
    const shipLine = [
        o.courier,
        o.awb ? `AWB ${o.awb}` : null
    ].filter(Boolean).join(" · ");
    const items = opts.items ?? [];
    const pieces = items.reduce((a, i)=>a + i.qty, 0);
    const eyebrow = `Order ${o.number}`;
    const progress = STEP[event] != null ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["progressBlock"])(STEP[event]) : null;
    const itemList = items.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["itemsBlock"])(items, pieces ? `Your items (${pieces} ${pieces === 1 ? "piece" : "pieces"})` : "Your items") : null;
    const address = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.name)}<br>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])([
        o.line1,
        o.line2
    ].filter(Boolean).join(", "))}<br>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.city)}, ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.state)} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.pincode)}`;
    const paid = o.paymentMethod === "cod" ? `Cash on delivery: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}` : `Paid online: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}`;
    const eta = o.etaAt && !o.deliveredAt ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])(`<b>Arriving by ${day(o.etaAt)}</b>${o.etaAt ? "" : ""}`, "good") : null;
    const fill = (xs)=>xs.filter(Boolean);
    switch(event){
        case "order_placed":
            {
                const fb = feedbackLink(o, "order");
                return {
                    subject: `Order ${o.number} confirmed`,
                    preheader: `${pieces ? `${pieces} ${pieces === 1 ? "piece" : "pieces"}, ` : ""}${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}. ${o.etaAt ? `Arriving by ${day(o.etaAt)}.` : "We'll tell you when it ships."}`,
                    eyebrow,
                    heading: `Thank you, ${first}! Your order is confirmed.`,
                    lines: fill([
                        progress,
                        eta,
                        itemList,
                        items.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["totalsBlock"])({
                            subtotal: o.subtotal,
                            mrpTotal: o.mrpTotal,
                            offerName: o.offerName,
                            offerDiscount: o.offerDiscount,
                            couponCode: o.couponCode,
                            couponDiscount: o.couponDiscount,
                            shipping: o.shippingTotal,
                            codFee: o.codFee,
                            total: o.total,
                            paidLabel: o.paymentMethod === "cod" ? "To pay on delivery" : "Total paid"
                        }) : null,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                            [
                                "Delivering to",
                                address
                            ],
                            [
                                "Payment",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(paid)
                            ]
                        ]),
                        "We're packing it now and will email you as soon as it ships.",
                        opts.orderFeedback ? `<span style="font-size:14px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">How was ordering from us? ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["link"])("Tell us in 10 seconds", fb)}</span>` : null
                    ]),
                    cta: {
                        label: "Track your order",
                        url: track
                    },
                    template: "vv_order_placed",
                    params: [
                        first,
                        o.number,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total),
                        track,
                        fb
                    ],
                    text: `Hi ${first}, your WonderVastra order ${o.number} for ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)} is confirmed\nTrack it: ${track}${opts.orderFeedback ? `\nHow was ordering from us? ${fb}` : ""}`
                };
            }
        case "order_packed":
            return {
                subject: `Order ${o.number} is packed`,
                preheader: "Packed and ready for the courier.",
                eyebrow,
                heading: "All packed and ready to go",
                lines: fill([
                    progress,
                    `Your order is packed and will be handed to the courier shortly. We'll send the tracking details as soon as it's picked up.`,
                    eta,
                    itemList
                ]),
                cta: {
                    label: "View your order",
                    url: track
                },
                template: "vv_order_packed",
                params: [
                    first,
                    o.number,
                    track
                ],
                text: `Hi ${first}, your WonderVastra order ${o.number} is packed\nDetails: ${track}`
            };
        case "order_shipped":
        case "tracking_updated":
            {
                const linkUrl = parcelLink(o);
                const updated = event === "tracking_updated";
                return {
                    subject: updated ? `New tracking details for ${o.number}` : `Order ${o.number} has shipped`,
                    preheader: o.etaAt ? `Arriving by ${day(o.etaAt)}.` : "Track it any time.",
                    eyebrow,
                    heading: updated ? "Your tracking details changed" : "Your order is on its way",
                    lines: fill([
                        progress,
                        eta,
                        shipLine ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                            [
                                "Courier",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.courier ?? "Courier")
                            ],
                            ...o.awb ? [
                                [
                                    "Tracking number (AWB)",
                                    `<b style="font-family:Menlo,Consolas,monospace;letter-spacing:.5px">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.awb)}</b>`
                                ]
                            ] : []
                        ]) : null,
                        updated ? "The courier updated the tracking details for your parcel. Use the button below for the latest status." : "Good news: your parcel has left us. Track it live with the button below.",
                        itemList
                    ]),
                    cta: {
                        label: "Track your parcel",
                        url: linkUrl
                    },
                    secondary: {
                        label: "View order",
                        url: track
                    },
                    template: "vv_order_shipped",
                    params: [
                        first,
                        o.number,
                        o.courier || "our courier partner",
                        o.awb || "-",
                        linkUrl
                    ],
                    text: `Hi ${first}, your WonderVastra order ${o.number} ${updated ? "has new tracking details" : "has shipped"}${shipLine ? `\n${shipLine}` : ""}\nTrack it: ${linkUrl}`
                };
            }
        case "out_for_delivery":
            return {
                subject: `Order ${o.number} is out for delivery today`,
                preheader: "Arriving today. Please keep your phone handy.",
                eyebrow,
                heading: "Arriving today!",
                lines: fill([
                    progress,
                    `Your parcel is out for delivery. Please keep your phone handy so the delivery partner can reach you.`,
                    o.paymentMethod === "cod" && o.paymentStatus !== "paid" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])(`Please keep <b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}</b> ready to pay on delivery.`, "warn") : null,
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                        [
                            "Delivering to",
                            address
                        ]
                    ])
                ]),
                cta: {
                    label: "Track your parcel",
                    url: parcelLink(o)
                },
                template: "vv_out_for_delivery",
                params: [
                    first,
                    o.number,
                    parcelLink(o)
                ],
                text: `Hi ${first}, your WonderVastra order ${o.number} is out for delivery${o.paymentMethod === "cod" ? `\nPlease keep ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)} ready.` : ""}\nTrack it: ${parcelLink(o)}`
            };
        case "order_delivered":
            {
                const fb = feedbackLink(o, "delivery");
                const days = opts.returnDays ?? 0;
                const until = days > 0 && o.deliveredAt ? o.deliveredAt + days * 86_400_000 : null;
                return {
                    subject: `Delivered! How did we do, ${first}?`,
                    preheader: "Your order has been delivered. Stay warm!",
                    eyebrow,
                    heading: "Delivered. Stay warm!",
                    lines: fill([
                        progress,
                        `Your order has been delivered. We hope everyone loves their new thermals.`,
                        opts.deliveryFeedback ? "Got a moment? Rate your items and your delivery. It helps other families choose the right size." : null,
                        until ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])(`Not the right fit? You can return unused items until <b>${day(until)}</b>. Start it from your order page with a photo.`, "plain") : null,
                        itemList
                    ]),
                    cta: opts.deliveryFeedback ? {
                        label: "Rate your order",
                        url: fb
                    } : {
                        label: "View your order",
                        url: track
                    },
                    secondary: opts.deliveryFeedback ? {
                        label: "View order",
                        url: track
                    } : undefined,
                    template: "vv_order_delivered",
                    params: [
                        first,
                        o.number,
                        fb
                    ],
                    text: `Hi ${first}, your WonderVastra order ${o.number} has been delivered${opts.deliveryFeedback ? `\nHow did we do? ${fb}` : ""}`
                };
            }
        case "order_cancelled":
            return {
                subject: `Order ${o.number} was cancelled`,
                preheader: o.paymentStatus === "paid" ? "Your refund will go back to your original payment method." : "Your order was cancelled.",
                eyebrow,
                heading: "Your order was cancelled",
                lines: fill([
                    `Order <b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.number)}</b> has been cancelled.`,
                    o.paymentStatus === "paid" || o.paymentStatus === "refunded" || o.paymentStatus === "partially_refunded" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])(`Your refund of <b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}</b> goes back to your original payment method. Banks usually take 5–7 working days to show it.`, "good") : null,
                    itemList,
                    "Changed your mind? You can order again any time."
                ]),
                cta: {
                    label: "Shop again",
                    url: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/shop`
                },
                secondary: {
                    label: "View order",
                    url: track
                },
                template: "vv_order_cancelled",
                params: [
                    first,
                    o.number,
                    track
                ],
                text: `Hi ${first}, your WonderVastra order ${o.number} has been cancelled.${o.paymentStatus === "paid" ? " Your refund will be processed to your original payment method." : ""}\nDetails: ${track}`
            };
        case "order_refunded":
            return {
                subject: `Refund of ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.refundedTotal)} processed for ${o.number}`,
                preheader: "Banks usually take 5–7 working days to show it.",
                eyebrow,
                heading: "Your refund is on its way",
                lines: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                        [
                            "Refund amount",
                            `<b style="font-size:20px">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.refundedTotal)}</b>`
                        ],
                        [
                            "Refunded to",
                            "Your original payment method"
                        ],
                        [
                            "When you'll see it",
                            "Usually 5–7 working days, depending on your bank"
                        ]
                    ]),
                    "If you don't see it after 7 working days, reply to this email and we'll help."
                ],
                cta: {
                    label: "View your order",
                    url: track
                },
                template: "vv_order_refunded",
                params: [
                    first,
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.refundedTotal),
                    o.number,
                    track
                ],
                text: `Hi ${first}, we've refunded ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.refundedTotal)} for your WonderVastra order ${o.number}. Banks usually take 5–7 working days to show it.\nDetails: ${track}`
            };
        case "return_update":
            {
                const r = opts.ret;
                const now = r ? RETURN_NOW[r.status] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATUS_LABEL"][o.status] : `Your order is now: ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATUS_LABEL"][o.status] ?? o.status}.`;
                const extra = r?.status === "rejected" && r.adminNote ? ` Reason: ${r.adminNote}` : r?.status === "approved" && r.pickupAwb ? ` Pickup AWB ${r.pickupAwb}.` : "";
                const steps = [
                    "requested",
                    "approved",
                    "picked_up",
                    "received",
                    "completed"
                ];
                const at = r ? steps.indexOf(r.status) : -1;
                const tracker = at >= 0 ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed"><tr>${[
                    "Requested",
                    "Approved",
                    "Picked up",
                    "Received",
                    "Refunded"
                ].map((s, i)=>`<td width="20%" align="center" valign="top" style="padding:0 2px"><div style="height:4px;background:${i <= at ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};border-radius:2px;margin-bottom:8px"></div><span style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:11px;color:${i === at ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon : i < at ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].ink : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].faint};font-weight:${i === at ? 700 : 500}">${s}</span></td>`).join("")}</tr></table>` : null;
                return {
                    subject: r?.status === "completed" ? `Refund issued for your return on ${o.number}` : `Update on your return for ${o.number}`,
                    preheader: now,
                    eyebrow: `Return · Order ${o.number}`,
                    heading: r ? RETURN_HEADING[r.status] ?? "Return update" : "Return update",
                    lines: fill([
                        tracker,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(now), r?.status === "rejected" ? "bad" : r?.status === "completed" || r?.status === "approved" ? "good" : "plain"),
                        r?.status === "rejected" && r.adminNote ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                            [
                                "Reason",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(r.adminNote)
                            ]
                        ]) : null,
                        r?.status === "approved" ? `Please keep the items packed in their original packaging. The courier will collect them from <b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.city)}</b>${r.pickupAwb ? ` (pickup AWB <b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(r.pickupAwb)}</b>)` : ""}.` : null,
                        r?.status === "rejected" ? "If you think this is a mistake, reply to this email with a photo and we'll take another look." : null
                    ]),
                    cta: {
                        label: "View your return",
                        url: `${track}#return`
                    },
                    template: "vv_return_update",
                    params: [
                        first,
                        o.number,
                        now + extra,
                        track
                    ],
                    text: `Hi ${first}, return update for your WonderVastra order ${o.number}: ${now}${extra}\nDetails: ${track}`
                };
            }
    }
}
function renderEmail(m, footer, opts = {}) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["renderEmail"])(m, footer, opts);
}
/** Plain-text twin of an HTML email. Mail apps and spam filters both like having one. */ function toText(html) {
    return html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, "$2: $1").replace(/<br\s*\/?>/g, "\n").replace(/<\/(p|h1|div|tr)>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").split("\n").map((l)=>l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n\n");
}
async function sendEmail(to, subject, html, replyToOverride) {
    // Replies go to the shop's real mailbox (or, for a contact message, to the customer); the sending address has no inbox.
    const replyTo = replyToOverride || (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])()).supportEmail || undefined;
    const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            from: process.env.EMAIL_FROM || "WonderVastra <onboarding@resend.dev>",
            to,
            subject,
            html,
            text: toText(html),
            ...replyTo ? {
                reply_to: replyTo
            } : {}
        }),
        signal: AbortSignal.timeout(10_000)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(json?.message || `Email error ${res.status}`);
    return json?.id;
}
async function sendWhatsApp(phone, template, params) {
    const res = await fetch(`https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            messaging_product: "whatsapp",
            to: `91${phone}`,
            type: "template",
            template: {
                name: template,
                language: {
                    code: process.env.WHATSAPP_TEMPLATE_LANG || "en"
                },
                components: params.length ? [
                    {
                        type: "body",
                        parameters: params.map((text)=>({
                                type: "text",
                                text
                            }))
                    }
                ] : []
            }
        }),
        signal: AbortSignal.timeout(10_000)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(json?.error?.message || `WhatsApp error ${res.status}`);
    return json?.messages?.[0]?.id;
}
async function dispatch(d) {
    const secret = d.event === "login_otp";
    if (d.email) {
        let status = "not_configured";
        let providerId;
        let error;
        if (emailConfigured()) {
            try {
                providerId = await sendEmail(d.email.to, d.email.subject, d.email.html, d.email.replyTo);
                status = "sent";
            } catch (e) {
                status = "failed";
                error = e.message;
            }
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications).values({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            orderId: d.orderId ?? null,
            event: d.event,
            channel: "email",
            recipient: d.email.to,
            // Login codes are never written to the log.
            subject: secret ? "Login code" : d.email.subject,
            body: secret ? null : d.email.html,
            status,
            providerId,
            error
        });
    }
    if (d.whatsapp) {
        let status = "not_configured";
        let providerId;
        let error;
        if (whatsappConfigured()) {
            try {
                providerId = await sendWhatsApp(d.whatsapp.to, d.whatsapp.template, d.whatsapp.params);
                status = "sent";
            } catch (e) {
                status = "failed";
                error = e.message;
            }
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].insert(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications).values({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            orderId: d.orderId ?? null,
            event: d.event,
            channel: "whatsapp",
            recipient: d.whatsapp.to,
            subject: d.whatsapp.template,
            body: secret ? null : d.whatsapp.text,
            template: d.whatsapp.template,
            params: secret ? [] : d.whatsapp.params,
            status,
            providerId,
            error
        });
    }
}
function adminNewOrderEmail(o, items) {
    const pieces = items.reduce((a, i)=>a + i.qty, 0);
    const admin = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/admin/orders/${o.id}`;
    const phone = o.phone.replace(/\D/g, "").slice(-10);
    const pack = `<div>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["label"])(`Pack these ${pieces} ${pieces === 1 ? "piece" : "pieces"}`)}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${items.map((i, n)=>{
        const img = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["thumb"])(i.image);
        return `<tr><td width="30" valign="middle" style="padding:${n ? 10 : 0}px 10px 0 0"><div style="width:22px;height:22px;border:2px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line};border-radius:3px"></div></td>
<td width="60" valign="top" style="padding:${n ? 10 : 0}px 12px 0 0">${img ? `<img src="${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(img)}" width="52" height="65" alt="" style="display:block;width:52px;height:65px;border:1px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].line}">` : ""}</td>
<td valign="top" style="padding:${n ? 10 : 0}px 0 0;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:14px;line-height:1.4;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].ink}"><b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(i.name)}</b><br><span style="font-size:13px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(i.variantLabel ?? "")}</span>${i.sku ? `<br><span style="font-family:Menlo,Consolas,monospace;font-size:12px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].faint}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(i.sku)}</span>` : ""}</td>
<td valign="top" align="right" style="padding:${n ? 10 : 0}px 0 0 8px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;white-space:nowrap"><span style="display:inline-block;min-width:34px;text-align:center;background:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].deep};color:#fff;font-size:15px;font-weight:700;padding:6px 8px;border-radius:3px">×${i.qty}</span></td></tr>`;
    }).join("")}</table></div>`;
    return {
        subject: `New order ${o.number}: pack ${pieces} ${pieces === 1 ? "piece" : "pieces"} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)} ${o.paymentMethod === "cod" ? "COD" : "paid"}`,
        html: renderEmail({
            eyebrow: "Store alert · New order",
            preheader: `${o.name}, ${o.city} · ${pieces} ${pieces === 1 ? "piece" : "pieces"} · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}`,
            heading: `New order ${o.number}`,
            lines: [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])(`<b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}</b> · ${o.paymentMethod === "cod" ? "Cash on delivery: collect on delivery" : `Paid online${o.paymentStatus === "paid" ? "" : ` (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.paymentStatus)})`}`}${o.offerName ? ` · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.offerName)}` : ""}${o.couponCode ? ` · coupon ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.couponCode)}` : ""}`, "good"),
                pack,
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                    [
                        "Customer",
                        `<b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.name)}</b><br><a href="tel:+91${phone}" style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.phone)}</a> · <a href="https://wa.me/91${phone}" style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon}">WhatsApp</a><br><a href="mailto:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.email)}" style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.email)}</a>`
                    ],
                    [
                        "Ship to",
                        `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])([
                            o.line1,
                            o.line2
                        ].filter(Boolean).join(", "))}<br>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.city)}, ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.state)} <b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.pincode)}</b>`
                    ],
                    ...o.customerNote ? [
                        [
                            "Customer note",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.customerNote)
                        ]
                    ] : []
                ]),
                `<b>Next:</b> pack the pieces above, then open the order and tap <b>Ship with Delhivery</b>. It books the courier and the pickup, and gives you the label to print.`
            ],
            cta: {
                label: "Open order and ship",
                url: `${admin}#delhivery`
            }
        }, "Store alert: a new order on WonderVastra.", {
            audience: "admin"
        })
    };
}
function adminReturnEmail(o, ret, items) {
    const chosen = ret.items?.length ? ret.items.map((x)=>{
        const it = items.find((i)=>i.id === x.itemId);
        return it ? {
            ...it,
            qty: x.qty
        } : null;
    }).filter(Boolean) : items;
    return {
        subject: `Return request on ${o.number}: decide within 1 working day`,
        html: renderEmail({
            eyebrow: "Store alert · Return request",
            preheader: `${o.name}: ${ret.reason}`,
            heading: `${o.name.split(" ")[0]} wants to return items`,
            lines: [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                    [
                        "Order",
                        `<b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(o.number)}</b> · ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["money"])(o.total)}`
                    ],
                    [
                        "Reason",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(ret.reason)
                    ],
                    ...ret.details ? [
                        [
                            "Customer says",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(ret.details)
                        ]
                    ] : [],
                    [
                        "Photos",
                        ret.photos?.length ? `${ret.photos.length} attached, see them in admin` : "None"
                    ]
                ]),
                chosen.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["itemsBlock"])(chosen, "Items to return") : "",
                `Check the photos, then <b>Approve</b> (books a Delhivery pickup from the customer) or <b>Reject</b> with a reason. The customer was told to expect an answer within 1 working day.`
            ].filter(Boolean),
            cta: {
                label: "Review the return",
                url: `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/admin/orders/${o.id}#return`
            }
        }, "Store alert: a return request on WonderVastra.", {
            audience: "admin"
        })
    };
}
async function notifyOrder(orderId, event) {
    try {
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orders$3e$__["schema"].orders.id, orderId));
        if (!o) return;
        const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])();
        const items = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$orderItems$3e$__["schema"].orderItems.orderId, orderId));
        const ret = event === "return_update" ? (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.orderId, orderId)).orderBy((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$select$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["desc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$returnRequests$3e$__["schema"].returnRequests.createdAt)).limit(1))[0] ?? null : null;
        const m = buildOrderMessage(event, o, {
            orderFeedback: s.orderFeedbackEnabled,
            deliveryFeedback: s.deliveryFeedbackEnabled,
            items,
            ret,
            returnDays: s.returnWindowDays
        });
        await dispatch({
            orderId,
            event,
            email: {
                to: o.email,
                subject: m.subject,
                html: renderEmail(m, `You're receiving this because you ordered from ${s.storeName}.`, {
                    supportEmail: s.supportEmail
                })
            },
            whatsapp: o.whatsappOptIn ? {
                to: o.phone,
                template: m.template,
                params: m.params,
                text: m.text
            } : null
        });
        if (event === "return_update" && ret?.status === "requested" && s.adminAlertEmail) {
            const a = adminReturnEmail(o, ret, items);
            await dispatch({
                orderId,
                event: "admin_return_request",
                email: {
                    to: s.adminAlertEmail,
                    subject: a.subject,
                    html: a.html
                }
            });
        }
        if (event === "order_placed" && s.adminAlertEmail) {
            const a = adminNewOrderEmail(o, items);
            await dispatch({
                orderId,
                event: "admin_new_order",
                email: {
                    to: s.adminAlertEmail,
                    subject: a.subject,
                    html: a.html
                }
            });
        }
        // A copy of the new-order email to a second inbox (e.g. the owner's personal email).
        if (event === "order_placed" && s.orderCopyEmail && s.orderCopyEmail.toLowerCase() !== s.adminAlertEmail.toLowerCase()) {
            const a = adminNewOrderEmail(o, items);
            await dispatch({
                orderId,
                event: "admin_new_order_copy",
                email: {
                    to: s.orderCopyEmail,
                    subject: a.subject,
                    html: a.html
                }
            });
        }
    } catch (e) {
        console.error("notifyOrder failed", event, orderId, e);
    }
}
async function retryNotification(id) {
    const [n] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications.id, id));
    if (!n) throw new Error("Notification not found");
    let status = "not_configured";
    let error = null;
    let providerId = n.providerId;
    try {
        if (n.channel === "email" && emailConfigured()) {
            providerId = await sendEmail(n.recipient, n.subject ?? "", n.body ?? "") ?? null;
            status = "sent";
        }
        if (n.channel === "whatsapp" && whatsappConfigured()) {
            providerId = await sendWhatsApp(n.recipient, n.template ?? "", n.params ?? []) ?? null;
            status = "sent";
        }
    } catch (e) {
        status = "failed";
        error = e.message;
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications).set({
        status,
        error,
        providerId,
        attempts: n.attempts + 1,
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema__$2e$notifications$3e$__["schema"].notifications.id, id));
    return status;
}
function otpEmail(code) {
    return {
        subject: `${code} is your WonderVastra login code`,
        html: renderEmail({
            preheader: `Your code is ${code}. It expires in 10 minutes.`,
            heading: "Your login code",
            lines: [
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["codeBlock"])(code),
                "Enter this code on WonderVastra to log in. It expires in <b>10 minutes</b>.",
                `<span style="font-size:13px;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].soft}">Didn't ask for this? You can ignore this email. Your account is safe.</span>`
            ]
        }, "Never share this code with anyone, not even with us.")
    };
}
async function sendOtpMessage(identifier, code) {
    const isEmail = identifier.includes("@");
    const m = otpEmail(code);
    await dispatch(isEmail ? {
        event: "login_otp",
        email: {
            to: identifier,
            subject: m.subject,
            html: m.html
        }
    } : {
        event: "login_otp",
        whatsapp: {
            to: identifier,
            template: "vv_login_otp",
            params: [
                code
            ],
            text: `Your WonderVastra login code is ${code}`
        }
    });
}
function backInStockEmail(productName, slug, launch, p = {}, supportEmail) {
    const url = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/p/${slug}?utm_source=${launch ? "launch" : "back_in_stock"}`;
    return {
        subject: launch ? `${productName} is now available` : `Good news: ${productName} is back in stock`,
        html: renderEmail({
            eyebrow: launch ? "Just launched" : "Back in stock",
            preheader: launch ? "It's here. Stock is limited." : "The item you asked about is available again. Stock is limited.",
            heading: launch ? "It's here!" : "It's back in stock",
            lines: [
                launch ? "You asked us to tell you when this launched. It's available now:" : "You asked us to tell you when this was available again. It's back:",
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["productBlock"])({
                    name: productName,
                    image: p.image,
                    price: p.price,
                    mrp: p.mrp,
                    url
                }),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["noteBlock"])("Stock is limited and sizes go fast. Free delivery in Delhi NCR.", "warn")
            ],
            cta: {
                label: launch ? "Shop now" : "Get yours",
                url
            }
        }, launch ? "You asked us to tell you when this item launched." : "You asked us to tell you when this item returned.", {
            supportEmail
        })
    };
}
async function sendBackInStock(a, productName, slug, launch = false, p = {}) {
    const url = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["siteUrl"])()}/p/${slug}?utm_source=${launch ? "launch" : "back_in_stock"}`;
    const m = a.email ? backInStockEmail(productName, slug, launch, p, (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$settings$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])()).supportEmail) : null;
    await dispatch({
        event: launch ? "launched" : "back_in_stock",
        email: a.email && m ? {
            to: a.email,
            subject: m.subject,
            html: m.html
        } : null,
        whatsapp: a.phone ? launch ? {
            to: a.phone,
            template: "vv_launched",
            params: [
                productName,
                url
            ],
            text: `${productName} has just launched at WonderVastra: ${url}`
        } : {
            to: a.phone,
            template: "vv_back_in_stock",
            params: [
                productName,
                url
            ],
            text: `${productName} is back in stock at WonderVastra: ${url}`
        } : null
    });
}
function contactEmail(f) {
    return {
        subject: `Message from ${f.name}${f.order ? ` about ${f.order}` : ""}`,
        html: renderEmail({
            eyebrow: "Store alert · Contact form",
            preheader: f.message.slice(0, 110),
            heading: `New message from ${f.name.split(" ")[0]}`,
            lines: [
                `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="border-left:4px solid ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].gold};background:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].sand};padding:14px 16px;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:15px;line-height:1.6;color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].ink}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.message.trim()).replace(/\n/g, "<br>")}</td></tr></table>`,
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["infoBlock"])([
                    [
                        "From",
                        `<b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.name)}</b><br><a href="mailto:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.email)}" style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.email)}</a>${f.phone ? ` · <a href="tel:${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.phone)}" style="color:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$email$2d$kit$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["C"].maroon}">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.phone)}</a>` : ""}`
                    ],
                    ...f.order ? [
                        [
                            "Order",
                            `<b>${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.order)}</b>`
                        ]
                    ] : []
                ]),
                `<b>Just hit Reply</b> to answer: your reply goes straight to ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeHtml"])(f.email)}.`
            ]
        }, "Sent from the contact form on wondervastra.in.", {
            audience: "admin"
        })
    };
}
function whatsappChatLink(phone, text) {
    return `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/orders.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "CheckoutError",
    ()=>CheckoutError,
    "TRANSITIONS",
    ()=>TRANSITIONS,
    "addEvent",
    ()=>addEvent,
    "alertRestocked",
    ()=>alertRestocked,
    "changeOrderStatus",
    ()=>changeOrderStatus,
    "createOrder",
    ()=>createOrder,
    "ensureInvoiceNumber",
    ()=>ensureInvoiceNumber,
    "expireUnpaidOrders",
    ()=>expireUnpaidOrders,
    "markPaid",
    ()=>markPaid,
    "markPaymentFailed",
    ()=>markPaymentFailed,
    "pendingOrderCount",
    ()=>pendingOrderCount
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/expressions/conditions.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/drizzle-orm/sql/sql.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/db/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__ = __turbopack_context__.i("[project]/src/db/schema.ts [app-rsc] (ecmascript) <export * as schema>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cart$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/cart.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/notifications.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cart$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cart$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const { orders, orderItems, orderEvents, variants, stockMovements, coupons } = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$schema$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__schema$3e$__["schema"];
const HOLD_MINUTES = 30;
class CheckoutError extends Error {
}
function orderNumber() {
    const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
    let out = "WV";
    for(let i = 0; i < 7; i++)out += alphabet[(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomInt"])(alphabet.length)];
    return out;
}
async function addEvent(tx, orderId, type, message, opts = {}) {
    await tx.insert(orderEvents).values({
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
        orderId,
        type,
        message,
        actor: opts.actor ?? "system",
        public: opts.public ?? false,
        meta: opts.meta ?? null
    });
}
async function createOrder(input) {
    const who = {
        customerId: input.customerId,
        email: input.email,
        phone: input.phone
    };
    const quote = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$cart$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["quoteCart"])(input.items, {
        couponCode: input.couponCode,
        paymentMethod: input.paymentMethod,
        who
    });
    const lines = quote.views.filter((v)=>v.qty > 0);
    if (!lines.length) throw new CheckoutError(quote.views.find((v)=>v.issue)?.issue ?? "Your cart is empty or these items just sold out.");
    const requested = new Map(input.items.map((i)=>[
            i.variantId,
            i.qty
        ]));
    const changed = quote.views.find((v)=>v.qty !== (requested.get(v.variantId) ?? 0));
    if (changed) throw new CheckoutError(`${changed.name}: ${changed.issue ?? "quantity changed"}. Please review your cart.`);
    if (quote.minimumIssue) throw new CheckoutError(quote.minimumIssue);
    if (input.couponCode && quote.couponError) throw new CheckoutError(quote.couponError);
    if (input.paymentMethod === "cod" && !quote.codAvailable) throw new CheckoutError(quote.codReason ?? "Cash on delivery isn't available.");
    if (input.expectedTotal != null && input.expectedTotal !== quote.total) {
        throw new CheckoutError("Prices were updated just now. Please check the new total and try again.");
    }
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])();
    const number = orderNumber();
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newToken"])();
    const now = Date.now();
    const isCod = input.paymentMethod === "cod";
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].transaction(async (tx)=>{
        for (const l of lines){
            const res = await tx.update(variants).set({
                stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${variants.stock} - ${l.qty}`
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.id, l.variantId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(variants.stock, l.qty)));
            if (!res.rowsAffected) throw new CheckoutError(`${l.name} just sold out. Please review your cart.`);
            await tx.insert(stockMovements).values({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                variantId: l.variantId,
                productId: l.productId,
                delta: -l.qty,
                reason: "order_hold",
                orderId: id,
                actor: "system"
            });
        }
        if (quote.coupon) {
            const res = await tx.update(coupons).set({
                usedCount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${coupons.usedCount} + 1`
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(coupons.code, quote.coupon.code), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`(${coupons.usageLimit} IS NULL OR ${coupons.usedCount} < ${coupons.usageLimit})`));
            if (!res.rowsAffected) throw new CheckoutError("This coupon has just been fully used.");
        }
        await tx.insert(orders).values({
            id,
            number,
            accessToken,
            customerId: input.customerId ?? null,
            name: input.name,
            email: input.email,
            phone: input.phone,
            line1: input.line1,
            line2: input.line2 ?? null,
            city: input.city,
            state: input.state,
            pincode: input.pincode,
            subtotal: quote.subtotal,
            mrpTotal: quote.mrpTotal,
            offerName: quote.offer?.name ?? null,
            offerDiscount: quote.offer?.discount ?? 0,
            couponCode: quote.coupon?.code ?? null,
            couponDiscount: quote.coupon?.discount ?? 0,
            shippingTotal: quote.shipping,
            shippingNote: quote.shippingNote,
            codFee: quote.codFee,
            total: quote.total,
            paymentMethod: input.paymentMethod,
            paymentStatus: "pending",
            status: isCod ? "confirmed" : "pending_payment",
            customerNote: input.customerNote ?? null,
            whatsappOptIn: input.whatsappOptIn,
            utmSource: input.utmSource ?? null,
            utmCampaign: input.utmCampaign ?? null,
            placedAt: isCod ? now : null
        });
        await tx.insert(orderItems).values(lines.map((l)=>({
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                orderId: id,
                productId: l.productId,
                variantId: l.variantId,
                name: l.name,
                variantLabel: l.variantLabel,
                sku: l.sku,
                hsnCode: l.hsnCode,
                image: l.image,
                unitPrice: l.unitPrice,
                unitMrp: l.unitMrp,
                saleName: l.saleName,
                qty: l.qty
            })));
        if (isCod) await addEvent(tx, id, "placed", "Order placed (cash on delivery)", {
            public: true,
            actor: input.name
        });
        else await addEvent(tx, id, "created", `Checkout started, stock held for ${HOLD_MINUTES} minutes`, {
            actor: input.name
        });
    });
    if (isCod) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(id, "order_placed");
    return {
        id,
        number,
        accessToken,
        total: quote.total
    };
}
/** Puts held stock and coupon usage back. Safe to call repeatedly. */ async function releaseHold(tx, orderId, couponCode, reason, actor) {
    const claim = await tx.update(orders).set({
        stockHeld: false
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.stockHeld, true)));
    if (!claim.rowsAffected) return;
    const items = await tx.select().from(orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orderItems.orderId, orderId));
    for (const i of items){
        await tx.update(variants).set({
            stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${variants.stock} + ${i.qty}`
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.id, i.variantId));
        await tx.insert(stockMovements).values({
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
            variantId: i.variantId,
            productId: i.productId,
            delta: i.qty,
            reason,
            orderId,
            actor
        });
    }
    if (couponCode) {
        await tx.update(coupons).set({
            usedCount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`max(${coupons.usedCount} - 1, 0)`
        }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(coupons.code, couponCode));
    }
}
async function markPaid(orderId, paymentId, actor) {
    const now = Date.now();
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(orders).set({
        paymentStatus: "paid",
        razorpayPaymentId: paymentId,
        status: "confirmed",
        placedAt: now,
        updatedAt: now
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.paymentMethod, "razorpay"), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${orders.paymentStatus} IN ('pending','failed')`));
    if (!res.rowsAffected) return false;
    const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].transaction(async (tx)=>{
        await addEvent(tx, orderId, "payment", `Payment received (${paymentId})`, {
            actor
        });
        await addEvent(tx, orderId, "placed", "Order confirmed", {
            public: true
        });
        // Payment landed after the stock hold expired: take the stock again, and flag if it's gone.
        if (!o.stockHeld) {
            const items = await tx.select().from(orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orderItems.orderId, orderId));
            let short = false;
            for (const i of items){
                const r = await tx.update(variants).set({
                    stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${variants.stock} - ${i.qty}`
                }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(variants.id, i.variantId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["gte"])(variants.stock, i.qty)));
                if (!r.rowsAffected) short = true;
                else await tx.insert(stockMovements).values({
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newId"])(),
                    variantId: i.variantId,
                    productId: i.productId,
                    delta: -i.qty,
                    reason: "late_payment",
                    orderId,
                    actor: "system"
                });
            }
            await tx.update(orders).set({
                stockHeld: true
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId));
            // The expired hold gave the coupon use back; the buyer did use it, so count it again.
            if (o.couponCode) await tx.update(coupons).set({
                usedCount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${coupons.usedCount} + 1`
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(coupons.code, o.couponCode));
            await addEvent(tx, orderId, "attention", short ? "⚠ Paid after the stock hold expired and some items are short. Check stock and contact the buyer." : "Paid after the stock hold expired; stock taken again.", {
                actor: "system"
            });
        }
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(orderId, "order_placed");
    return true;
}
async function markPaymentFailed(orderId, reason) {
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(orders).set({
        paymentStatus: "failed",
        updatedAt: Date.now()
    }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.paymentStatus, "pending")));
    if (res.rowsAffected) await addEvent(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"], orderId, "payment_failed", `Payment failed: ${reason}`);
}
async function alertRestocked(orderIds) {
    if (!orderIds.length) return;
    const { processStockAlerts } = await __turbopack_context__.A("[project]/src/lib/inventory.ts [app-rsc] (ecmascript, async loader)");
    const items = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        productId: orderItems.productId
    }).from(orderItems).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["inArray"])(orderItems.orderId, orderIds));
    for (const pid of new Set(items.map((i)=>i.productId)))await processStockAlerts(pid).catch((e)=>console.error("stock alerts failed", e));
}
async function expireUnpaidOrders() {
    const cutoff = Date.now() - HOLD_MINUTES * 60_000;
    const stale = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.status, "pending_payment"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lt"])(orders.createdAt, cutoff)));
    const released = [];
    for (const o of stale){
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].transaction(async (tx)=>{
            const res = await tx.update(orders).set({
                status: "cancelled",
                updatedAt: Date.now()
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, o.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.status, "pending_payment")));
            if (!res.rowsAffected) return;
            await releaseHold(tx, o.id, o.couponCode, "payment_timeout", "system");
            await addEvent(tx, o.id, "expired", "Unpaid checkout expired, stock released");
            released.push(o.id);
        });
    }
    await alertRestocked(released);
    return stale.length;
}
const TRANSITIONS = {
    pending_payment: [
        "cancelled"
    ],
    confirmed: [
        "packed",
        "shipped",
        "cancelled"
    ],
    packed: [
        "shipped",
        "cancelled"
    ],
    shipped: [
        "out_for_delivery",
        "delivered",
        "returned"
    ],
    out_for_delivery: [
        "delivered",
        "returned"
    ],
    delivered: [
        "return_requested",
        "returned"
    ],
    return_requested: [
        "returned",
        "delivered"
    ],
    cancelled: [],
    returned: []
};
const EVENT_FOR = {
    packed: "order_packed",
    shipped: "order_shipped",
    out_for_delivery: "out_for_delivery",
    delivered: "order_delivered",
    cancelled: "order_cancelled",
    returned: "return_update"
};
const PUBLIC_MESSAGE = {
    packed: "Packed and ready to ship",
    shipped: "Handed to the courier",
    out_for_delivery: "Out for delivery",
    delivered: "Delivered",
    cancelled: "Order cancelled",
    return_requested: "Return requested",
    returned: "Return completed"
};
async function changeOrderStatus(orderId, next, opts = {
    actor: "system"
}) {
    const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select().from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId));
    if (!o) throw new Error("Order not found");
    if (!TRANSITIONS[o.status].includes(next)) {
        throw new Error(`Can't move an order from ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATUS_LABEL"][o.status]} to ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATUS_LABEL"][next]}.`);
    }
    if (next === "shipped" && !o.awb && !o.trackingUrl) {
        throw new Error("Add an AWB number or tracking link before marking as shipped.");
    }
    const now = Date.now();
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].transaction(async (tx)=>{
        const patch = {
            status: next,
            updatedAt: now
        };
        if (next === "shipped") patch.shippedAt = now;
        if (next === "delivered") {
            patch.deliveredAt = o.deliveredAt ?? now;
            // Cash collected on delivery.
            if (o.paymentMethod === "cod" && o.paymentStatus === "pending") patch.paymentStatus = "paid";
        }
        const res = await tx.update(orders).set(patch).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.status, o.status)));
        if (!res.rowsAffected) throw new Error("This order was just updated by someone else. Refresh and try again.");
        await addEvent(tx, orderId, "status", opts.note ? `${PUBLIC_MESSAGE[next] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATUS_LABEL"][next]} (${opts.note})` : PUBLIC_MESSAGE[next] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATUS_LABEL"][next], {
            actor: opts.actor,
            public: true,
            meta: {
                from: o.status,
                to: next
            }
        });
        if (next === "cancelled") await releaseHold(tx, orderId, o.couponCode, "order_cancelled", opts.actor);
        if (next === "returned" && opts.restock) await releaseHold(tx, orderId, null, "order_returned", opts.actor);
    });
    const ev = EVENT_FOR[next];
    if (next === "shipped") await ensureInvoiceNumber(orderId).catch((e)=>console.error("invoice number", e));
    if (ev && !opts.silent) await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$notifications$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOrder"])(orderId, ev);
    if (next === "cancelled" || next === "returned" && opts.restock) await alertRestocked([
        orderId
    ]);
}
async function ensureInvoiceNumber(orderId) {
    const { financialYear } = await __turbopack_context__.A("[project]/src/lib/gst.ts [app-rsc] (ecmascript, async loader)");
    for(let attempt = 0; attempt < 5; attempt++){
        const [o] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            n: orders.invoiceNumber,
            status: orders.status,
            placedAt: orders.placedAt
        }).from(orders).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId));
        if (!o) return null;
        if (o.n) return o.n;
        if (o.status === "pending_payment" || o.status === "cancelled") return null;
        const now = Date.now();
        const prefix = `WV/${financialYear(now)}/`;
        const [{ last }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
            last: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`max(${orders.invoiceNumber})`
        }).from(orders).where(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${orders.invoiceNumber} LIKE ${prefix + "%"}`);
        const next = `${prefix}${String((last ? Number(last.slice(prefix.length)) : 0) + 1).padStart(5, "0")}`;
        try {
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].update(orders).set({
                invoiceNumber: next,
                invoicedAt: now
            }).where((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["and"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$expressions$2f$conditions$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eq"])(orders.id, orderId), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${orders.invoiceNumber} IS NULL`));
            if (res.rowsAffected) return next;
        } catch  {}
    }
    throw new Error("Couldn't assign an invoice number. Please try again.");
}
async function pendingOrderCount() {
    const [{ n }] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$db$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["db"].select({
        n: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`count(*)`
    }).from(orders).where(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$drizzle$2d$orm$2f$sql$2f$sql$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sql"]`${orders.status} IN ('confirmed','packed')`);
    return Number(n);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/passwords.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hashPassword",
    ()=>hashPassword,
    "verifyPassword",
    ()=>verifyPassword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$util__$5b$external$5d$__$28$node$3a$util$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:util [external] (node:util, cjs)");
;
;
const scrypt = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$util__$5b$external$5d$__$28$node$3a$util$2c$__cjs$29$__["promisify"])(__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["scrypt"]);
async function hashPassword(password) {
    const salt = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(16);
    const key = await scrypt(password, salt, 64);
    return `${salt.toString("hex")}:${key.toString("hex")}`;
}
async function verifyPassword(password, stored) {
    const [saltHex, keyHex] = stored.split(":");
    if (!saltHex || !keyHex) return false;
    const key = await scrypt(password, Buffer.from(saltHex, "hex"), 64);
    const expected = Buffer.from(keyHex, "hex");
    return key.length === expected.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(key, expected);
}
}),
"[project]/src/lib/razorpay.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createRazorpayOrder",
    ()=>createRazorpayOrder,
    "onlinePaymentsAvailable",
    ()=>onlinePaymentsAvailable,
    "razorpayConfigured",
    ()=>razorpayConfigured,
    "razorpayKeyId",
    ()=>razorpayKeyId,
    "razorpayTestMode",
    ()=>razorpayTestMode,
    "refundPayment",
    ()=>refundPayment,
    "simulationAllowed",
    ()=>simulationAllowed,
    "verifyPaymentSignature",
    ()=>verifyPaymentSignature,
    "verifyWebhookSignature",
    ()=>verifyWebhookSignature
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-rsc] (ecmascript)");
;
;
const API = "https://api.razorpay.com/v1";
function razorpayConfigured() {
    return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}
function simulationAllowed() {
    return !razorpayConfigured() && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["devConveniences"])();
}
function onlinePaymentsAvailable() {
    return razorpayConfigured() || simulationAllowed();
}
function razorpayTestMode() {
    return razorpayConfigured() && (process.env.RAZORPAY_KEY_ID ?? "").startsWith("rzp_test_");
}
function razorpayKeyId() {
    return process.env.RAZORPAY_KEY_ID ?? "";
}
async function call(path, body) {
    const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
    const res = await fetch(`${API}${path}`, {
        method: "POST",
        headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15_000)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(json?.error?.description || `Razorpay error ${res.status}`);
    return json;
}
function createRazorpayOrder(amount, receipt, notes) {
    return call("/orders", {
        amount,
        currency: "INR",
        receipt,
        notes,
        payment_capture: 1
    });
}
function refundPayment(paymentId, amount, notes) {
    return call(`/payments/${paymentId}/refund`, {
        amount,
        notes
    });
}
function safeEqualHex(a, b) {
    const x = Buffer.from(a);
    const y = Buffer.from(b);
    return x.length === y.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["timingSafeEqual"])(x, y);
}
function verifyPaymentSignature(orderId, paymentId, signature, secret = process.env.RAZORPAY_KEY_SECRET ?? "") {
    if (!secret) return false;
    const expected = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHmac"])("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
    return safeEqualHex(expected, signature);
}
function verifyWebhookSignature(rawBody, signature, secret = process.env.RAZORPAY_WEBHOOK_SECRET ?? "") {
    if (!secret) return false;
    const expected = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["createHmac"])("sha256", secret).update(rawBody).digest("hex");
    return safeEqualHex(expected, signature);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__04jeh4rldrdk6._.js.map