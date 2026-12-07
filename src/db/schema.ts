import { sqliteTable, text, integer, index, uniqueIndex } from "drizzle-orm/sqlite-core";

/** All money is stored in paise (integers). All timestamps are epoch ms. */
const ts = (name: string) => integer(name, { mode: "number" });
const bool = (name: string) => integer(name, { mode: "boolean" });
const created = () => ts("created_at").notNull().$defaultFn(() => Date.now());
const updated = () => ts("updated_at").notNull().$defaultFn(() => Date.now());

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value", { mode: "json" }).notNull(),
  updatedAt: updated(),
});

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tagline: text("tagline"),
  description: text("description"),
  image: text("image"),
  accent: text("accent").notNull().default("#FFC21A"),
  /** A sub-range sits under a main range (Socks → Ankle socks); null for a main range. One level deep. */
  parentId: text("parent_id"),
  /** Who it's for, which menu(s) it sits under: "men", "women", "kids", "all", or several joined by commas ("men,women"). */
  audience: text("audience"),
  /** The sizes listings in this range come in ("2–3 Y", "S"...), offered as taps on the listing form. Sub-ranges use their main range's when empty. */
  sizes: text("sizes", { mode: "json" }).$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
  active: bool("active").notNull().default(true),
  /** Show the category as "Coming soon" even before it has any listings (e.g. a range that's launching next). */
  comingSoon: bool("coming_soon").notNull().default(false),
  createdAt: created(),
  updatedAt: updated(),
});

/** Labels sold in the store: partner brands (Lux, Amul…) and the store's own label. */
export const brands = sqliteTable("brands", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  tagline: text("tagline"),
  logo: text("logo"),
  /** Banner / tile photo for the brand page. */
  image: text("image"),
  /** The store's own label (e.g. hoodies), merchandised separately from partner brands. */
  isHouse: bool("is_house").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  active: bool("active").notNull().default(true),
  createdAt: created(),
  updatedAt: updated(),
});

export const products = sqliteTable(
  "products",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    shortDescription: text("short_description"),
    description: text("description"),
    categoryId: text("category_id").notNull(),
    brandId: text("brand_id"),
    status: text("status", { enum: ["draft", "active", "archived"] }).notNull().default("draft"),
    price: integer("price").notNull(),
    /** MRP / crossed-out price. */
    compareAtPrice: integer("compare_at_price"),
    tags: text("tags", { mode: "json" }).$type<string[]>().notNull().default([]),
    featured: bool("featured").notNull().default(false),
    material: text("material"),
    care: text("care"),
    sizeGuide: text("size_guide"),
    /** Size chart tables shown in the size guide: [{ title, columns, rows }]. */
    sizeChart: text("size_chart", { mode: "json" }).$type<{ title: string; columns: string[]; rows: string[][] }[]>().notNull().default([]),
    /** Body height for each size, shown next to it: { "4–6 Y": "104–116" } (cm). */
    sizeHeights: text("size_heights", { mode: "json" }).$type<Record<string, string>>().notNull().default({}),
    option1Label: text("option1_label").notNull().default("Size"),
    option2Label: text("option2_label").notNull().default("Colour"),
    deliveryMode: text("delivery_mode", { enum: ["free", "flat"] }).notNull().default("flat"),
    deliveryCharge: integer("delivery_charge").notNull().default(0),
    codAllowed: bool("cod_allowed").notNull().default(true),
    returnable: bool("returnable").notNull().default(true),
    /** Seller "mark as out of stock" switch, regardless of stock count. */
    forceOutOfStock: bool("force_out_of_stock").notNull().default(false),
    /** Listed in the store but not on sale yet. Buyers can ask to be told when it launches. */
    comingSoon: bool("coming_soon").notNull().default(false),
    /** Optional line shown with it, e.g. "Launching in December". */
    launchNote: text("launch_note"),
    /** Show exact pieces left on the listing. */
    showStockCount: bool("show_stock_count").notNull().default(true),
    maxPerOrder: integer("max_per_order"),
    maxPerCustomer: integer("max_per_customer"),
    lowStockThreshold: integer("low_stock_threshold").notNull().default(5),
    /** Sold in sets (kids' wear): fewest pieces of this listing per order, waived when the whole cart is above `comboAbove`. `comboFrom` is unused. */
    minPieces: integer("min_pieces").notNull().default(1),
    /**
     * Make-your-own packs: the buyer picks how many pieces, then a colour for each. Each pack size has its
     * own price; its MRP is its pieces' MRPs added up. Empty for listings sold as single pieces or ready-made combos.
     */
    packs: text("packs", { mode: "json" }).$type<{ pieces: number; price: number }[]>().notNull().default([]),
    comboFrom: integer("combo_from"),
    comboAbove: integer("combo_above"),
    hsnCode: text("hsn_code"),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [index("products_cat").on(t.categoryId), index("products_brand").on(t.brandId), index("products_status").on(t.status)],
);

export const productImages = sqliteTable(
  "product_images",
  {
    id: text("id").primaryKey(),
    productId: text("product_id").notNull(),
    url: text("url").notNull(),
    alt: text("alt"),
    /** The colour or piece this photo shows (a variant's option2, e.g. "Top (Black)"); null = the whole listing. */
    forOption: text("for_option"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [index("images_product").on(t.productId)],
);

export const variants = sqliteTable(
  "variants",
  {
    id: text("id").primaryKey(),
    productId: text("product_id").notNull(),
    sku: text("sku"),
    option1: text("option1").notNull().default("Free size"),
    option2: text("option2").notNull().default("Default"),
    colorHex: text("color_hex"),
    /** Optional price override for this variant. */
    price: integer("price"),
    /** Optional MRP for this variant, when the printed MRP differs by size. Falls back to the listing's MRP. */
    mrp: integer("mrp"),
    /** The lowest price this size may sell at. Used only by a "minimum price" sale the seller switches on (e.g. a weekend sale). */
    minPrice: integer("combo_price"),
    stock: integer("stock").notNull().default(0),
    /**
     * Linked stock (combos): this option is made of other options, e.g. "White + Black" = 1 White + 1 Black.
     * Its stock is worked out from those, and selling it takes the pieces from them. Empty for a normal option.
     */
    parts: text("parts", { mode: "json" }).$type<{ variantId: string; qty: number }[]>().notNull().default([]),
    active: bool("active").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [index("variants_product").on(t.productId)],
);

export const stockMovements = sqliteTable(
  "stock_movements",
  {
    id: text("id").primaryKey(),
    variantId: text("variant_id").notNull(),
    productId: text("product_id").notNull(),
    delta: integer("delta").notNull(),
    resultingStock: integer("resulting_stock"),
    reason: text("reason").notNull(),
    orderId: text("order_id"),
    actor: text("actor").notNull().default("system"),
    createdAt: created(),
  },
  (t) => [index("stock_variant").on(t.variantId)],
);

/** "Tell me when it's back" subscriptions. */
export const stockAlerts = sqliteTable(
  "stock_alerts",
  {
    id: text("id").primaryKey(),
    productId: text("product_id").notNull(),
    variantId: text("variant_id"),
    email: text("email"),
    phone: text("phone"),
    /** to_message = back in stock, but only a phone number was left and WhatsApp isn't connected: the owner messages them. */
    status: text("status", { enum: ["waiting", "to_message", "notified", "cancelled"] }).notNull().default("waiting"),
    notifiedAt: ts("notified_at"),
    createdAt: created(),
  },
  (t) => [index("alerts_product").on(t.productId, t.status)],
);

export const customers = sqliteTable("customers", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email").unique(),
  phone: text("phone").unique(),
  /** Set only after the customer proved the email with a code; null = code or Google login only. */
  passwordHash: text("password_hash"),
  /** Google account id ("sub"), linked automatically when Google confirms the same email. */
  googleSub: text("google_sub").unique(),
  whatsappOptIn: bool("whatsapp_opt_in").notNull().default(true),
  blocked: bool("blocked").notNull().default(false),
  adminNote: text("admin_note"),
  createdAt: created(),
  lastLoginAt: ts("last_login_at"),
});

export const addresses = sqliteTable(
  "addresses",
  {
    id: text("id").primaryKey(),
    customerId: text("customer_id").notNull(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    line1: text("line1").notNull(),
    line2: text("line2"),
    city: text("city").notNull(),
    state: text("state").notNull(),
    pincode: text("pincode").notNull(),
    isDefault: bool("is_default").notNull().default(false),
    createdAt: created(),
  },
  (t) => [index("addr_customer").on(t.customerId)],
);

export const wishlist = sqliteTable(
  "wishlist",
  {
    customerId: text("customer_id").notNull(),
    productId: text("product_id").notNull(),
    createdAt: created(),
  },
  (t) => [uniqueIndex("wishlist_uniq").on(t.customerId, t.productId)],
);

export const otpCodes = sqliteTable(
  "otp_codes",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    codeHash: text("code_hash").notNull(),
    expiresAt: ts("expires_at").notNull(),
    attempts: integer("attempts").notNull().default(0),
    consumedAt: ts("consumed_at"),
    createdAt: created(),
  },
  (t) => [index("otp_identifier").on(t.identifier)],
);

export const sessions = sqliteTable("sessions", {
  tokenHash: text("token_hash").primaryKey(),
  subjectType: text("subject_type", { enum: ["customer", "admin"] }).notNull(),
  subjectId: text("subject_id").notNull(),
  expiresAt: ts("expires_at").notNull(),
  createdAt: created(),
});

export const admins = sqliteTable("admins", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["owner", "staff"] }).notNull().default("staff"),
  active: bool("active").notNull().default(true),
  lastLoginAt: ts("last_login_at"),
  createdAt: created(),
});

export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: ts("window_start").notNull(),
});

export const ORDER_STATUSES = [
  "pending_payment",
  "confirmed",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
  "return_requested",
  "returned",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded", "partially_refunded"] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const orders = sqliteTable(
  "orders",
  {
    id: text("id").primaryKey(),
    number: text("number").notNull().unique(),
    /** Unguessable token for the public tracking and feedback links. */
    accessToken: text("access_token").notNull().unique(),
    customerId: text("customer_id"),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    line1: text("line1").notNull(),
    line2: text("line2"),
    city: text("city").notNull(),
    state: text("state").notNull(),
    pincode: text("pincode").notNull(),
    subtotal: integer("subtotal").notNull(),
    mrpTotal: integer("mrp_total").notNull().default(0),
    offerName: text("offer_name"),
    offerDiscount: integer("offer_discount").notNull().default(0),
    couponCode: text("coupon_code"),
    couponDiscount: integer("coupon_discount").notNull().default(0),
    shippingTotal: integer("shipping_total").notNull().default(0),
    shippingNote: text("shipping_note"),
    codFee: integer("cod_fee").notNull().default(0),
    total: integer("total").notNull(),
    refundedTotal: integer("refunded_total").notNull().default(0),
    paymentMethod: text("payment_method", { enum: ["razorpay", "cod"] }).notNull(),
    paymentStatus: text("payment_status", { enum: PAYMENT_STATUSES }).notNull().default("pending"),
    status: text("status", { enum: ORDER_STATUSES }).notNull().default("pending_payment"),
    razorpayOrderId: text("razorpay_order_id"),
    razorpayPaymentId: text("razorpay_payment_id"),
    courier: text("courier"),
    awb: text("awb"),
    trackingUrl: text("tracking_url"),
    /** Latest courier scan ("In Transit at Delhi hub"), when it happened, the courier's expected delivery date, and what shipping cost us. */
    courierStatus: text("courier_status"),
    courierStatusAt: ts("courier_status_at"),
    etaAt: ts("eta_at"),
    shippingCost: integer("shipping_cost"),
    customerNote: text("customer_note"),
    adminNote: text("admin_note"),
    utmSource: text("utm_source"),
    utmCampaign: text("utm_campaign"),
    whatsappOptIn: bool("whatsapp_opt_in").notNull().default(true),
    stockHeld: bool("stock_held").notNull().default(true),
    placedAt: ts("placed_at"),
    /** Sequential GST invoice number (e.g. WV/2026-27/00001), given when the invoice is first issued. */
    invoiceNumber: text("invoice_number").unique(),
    invoicedAt: ts("invoiced_at"),
    shippedAt: ts("shipped_at"),
    deliveredAt: ts("delivered_at"),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [
    index("orders_customer").on(t.customerId),
    index("orders_status").on(t.status),
    index("orders_email").on(t.email),
    index("orders_phone").on(t.phone),
    index("orders_created").on(t.createdAt),
  ],
);

export const orderItems = sqliteTable(
  "order_items",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id").notNull(),
    productId: text("product_id").notNull(),
    variantId: text("variant_id").notNull(),
    name: text("name").notNull(),
    variantLabel: text("variant_label"),
    sku: text("sku"),
    hsnCode: text("hsn_code"),
    image: text("image"),
    unitPrice: integer("unit_price").notNull(),
    unitMrp: integer("unit_mrp").notNull(),
    /** This line's share of a make-your-own pack saving (paise, whole line), so refunds and GST give it to the right pieces. */
    packDiscount: integer("pack_discount").notNull().default(0),
    saleName: text("sale_name"),
    qty: integer("qty").notNull(),
  },
  (t) => [index("items_order").on(t.orderId), index("items_product").on(t.productId)],
);

/** Per-order timeline: the full history of what happened and who did it. */
export const orderEvents = sqliteTable(
  "order_events",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id").notNull(),
    type: text("type").notNull(),
    message: text("message").notNull(),
    actor: text("actor").notNull().default("system"),
    /** Shown on the customer's tracking timeline. */
    public: bool("public").notNull().default(false),
    meta: text("meta", { mode: "json" }),
    createdAt: created(),
  },
  (t) => [index("events_order").on(t.orderId)],
);

/** Store-wide audit trail: every seller action, with before and after values. */
export const auditLogs = sqliteTable(
  "audit_logs",
  {
    id: text("id").primaryKey(),
    actorId: text("actor_id"),
    actorName: text("actor_name").notNull(),
    action: text("action").notNull(),
    entity: text("entity").notNull(),
    entityId: text("entity_id"),
    summary: text("summary"),
    before: text("before", { mode: "json" }),
    after: text("after", { mode: "json" }),
    ip: text("ip"),
    createdAt: created(),
  },
  (t) => [index("audit_entity").on(t.entity, t.entityId), index("audit_created").on(t.createdAt)],
);

export const notifications = sqliteTable(
  "notifications",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id"),
    event: text("event").notNull(),
    channel: text("channel", { enum: ["email", "whatsapp"] }).notNull(),
    recipient: text("recipient").notNull(),
    subject: text("subject"),
    body: text("body"),
    template: text("template"),
    params: text("params", { mode: "json" }).$type<string[]>(),
    status: text("status", { enum: ["sent", "failed", "not_configured"] }).notNull(),
    providerId: text("provider_id"),
    error: text("error"),
    attempts: integer("attempts").notNull().default(1),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [index("notif_order").on(t.orderId), index("notif_status").on(t.status)],
);

/** "Tell me when you deliver to my pincode": buyers outside the delivery area. */
export const areaRequests = sqliteTable(
  "area_requests",
  {
    id: text("id").primaryKey(),
    pincode: text("pincode").notNull(),
    place: text("place"),
    email: text("email"),
    phone: text("phone"),
    createdAt: created(),
  },
  (t) => [index("area_requests_pin").on(t.pincode), uniqueIndex("area_requests_contact").on(t.pincode, t.email, t.phone)],
);

export const coupons = sqliteTable("coupons", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(),
  description: text("description"),
  type: text("type", { enum: ["percent", "flat", "free_shipping"] }).notNull(),
  /** Percent (1-100) or paise, depending on type. */
  value: integer("value").notNull().default(0),
  minSubtotal: integer("min_subtotal").notNull().default(0),
  maxDiscount: integer("max_discount"),
  startsAt: ts("starts_at"),
  endsAt: ts("ends_at"),
  usageLimit: integer("usage_limit"),
  perCustomerLimit: integer("per_customer_limit"),
  usedCount: integer("used_count").notNull().default(0),
  firstOrderOnly: bool("first_order_only").notNull().default(false),
  excludeSaleItems: bool("exclude_sale_items").notNull().default(false),
  active: bool("active").notNull().default(true),
  createdAt: created(),
});

/** Limited-time price drops on listings. */
export const sales = sqliteTable("sales", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  badge: text("badge"),
  /** min_price: each size drops to its own minimum price. */
  type: text("type", { enum: ["percent", "flat", "min_price"] }).notNull(),
  value: integer("value").notNull(),
  scope: text("scope", { enum: ["all", "category", "brand", "products"] }).notNull().default("all"),
  targetIds: text("target_ids", { mode: "json" }).$type<string[]>().notNull().default([]),
  startsAt: ts("starts_at").notNull(),
  endsAt: ts("ends_at").notNull(),
  showBanner: bool("show_banner").notNull().default(true),
  active: bool("active").notNull().default(true),
  createdAt: created(),
});

/** Automatic cart rules: "above Rs X, free delivery / Y% off / Rs Z off". */
export const cartOffers = sqliteTable("cart_offers", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type", { enum: ["free_shipping", "percent", "flat"] }).notNull(),
  value: integer("value").notNull().default(0),
  minSubtotal: integer("min_subtotal").notNull(),
  /** "Pick any 3": pieces in the cart needed for this offer. 0 = cart value only. */
  minPieces: integer("min_pieces").notNull().default(0),
  maxDiscount: integer("max_discount"),
  combinesWithCoupons: bool("combines_with_coupons").notNull().default(true),
  startsAt: ts("starts_at"),
  endsAt: ts("ends_at"),
  active: bool("active").notNull().default(true),
  createdAt: created(),
});

export const reviews = sqliteTable(
  "reviews",
  {
    id: text("id").primaryKey(),
    productId: text("product_id").notNull(),
    orderId: text("order_id").notNull(),
    name: text("name").notNull(),
    rating: integer("rating").notNull(),
    body: text("body"),
    status: text("status", { enum: ["pending", "approved", "rejected"] }).notNull().default("pending"),
    createdAt: created(),
  },
  (t) => [
    index("reviews_product").on(t.productId, t.status),
    uniqueIndex("reviews_uniq").on(t.orderId, t.productId),
  ],
);

/**
 * Customer stories: feedback anyone can post (no order needed, for people who bought at the shop too),
 * plus order reviews the owner picks for the home page. Nothing shows until the owner approves it, and the
 * home page carousel shows only the ones ticked "Show on home page". Phone is private, never shown.
 */
export const stories = sqliteTable(
  "stories",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    city: text("city"),
    phone: text("phone"),
    rating: integer("rating").notNull(),
    title: text("title"),
    body: text("body").notNull(),
    /** What they bought, in their words or the listing's name. */
    product: text("product"),
    productId: text("product_id"),
    photo: text("photo"),
    /** "shop": bought at our shop; "online": says they bought online; "order": copied from a real order's review. */
    boughtAt: text("bought_at", { enum: ["shop", "online", "order"] }).notNull().default("shop"),
    /** Who wrote it in: the customer on the form, or the owner from a WhatsApp message or a chat at the shop. */
    source: text("source", { enum: ["form", "admin", "review"] }).notNull().default("form"),
    status: text("status", { enum: ["pending", "approved", "rejected"] }).notNull().default("pending"),
    featured: bool("featured").notNull().default(false),
    /** Higher shows first in the carousel. */
    sort: integer("sort").notNull().default(0),
    createdAt: created(),
  },
  (t) => [index("stories_home").on(t.status, t.featured, t.sort)],
);

/** Two touchpoints: right after ordering ("order") and after delivery ("delivery"). */
export const feedback = sqliteTable(
  "feedback",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id").notNull(),
    type: text("type", { enum: ["order", "delivery"] }).notNull(),
    rating: integer("rating").notNull(),
    comment: text("comment"),
    createdAt: created(),
  },
  (t) => [uniqueIndex("feedback_uniq").on(t.orderId, t.type)],
);

export const returnRequests = sqliteTable(
  "return_requests",
  {
    id: text("id").primaryKey(),
    orderId: text("order_id").notNull(),
    reason: text("reason").notNull(),
    details: text("details"),
    /** requested → approved (pickup booked) → picked_up → received → completed (refunded); or rejected. */
    status: text("status", { enum: ["requested", "approved", "rejected", "picked_up", "received", "completed"] }).notNull().default("requested"),
    /** What's coming back: order item id and how many. */
    items: text("items", { mode: "json" }).$type<{ itemId: string; qty: number }[]>().notNull().default([]),
    photos: text("photos", { mode: "json" }).$type<string[]>().notNull().default([]),
    /** The customer ticked "unused, unwashed, undamaged, in original packaging". */
    confirmedCondition: bool("confirmed_condition").notNull().default(false),
    /** Shown to the customer: why it was rejected, or a note on approval. */
    adminNote: text("admin_note"),
    pickupAwb: text("pickup_awb"),
    pickupStatus: text("pickup_status"),
    decidedAt: ts("decided_at"),
    receivedAt: ts("received_at"),
    createdAt: created(),
    updatedAt: updated(),
  },
  (t) => [index("returns_order").on(t.orderId)],
);


/** First-party analytics: one row per page view (with time spent), no personal data. */
export const pageViews = sqliteTable(
  "page_views",
  {
    id: text("id").primaryKey(),
    sessionId: text("session_id").notNull(),
    path: text("path").notNull(),
    productId: text("product_id"),
    referrer: text("referrer"),
    source: text("source"),
    device: text("device"),
    city: text("city"),
    /** Time the page was visible, and how far down it was scrolled (0–100). */
    durationMs: integer("duration_ms").notNull().default(0),
    scrollPct: integer("scroll_pct").notNull().default(0),
    createdAt: created(),
  },
  (t) => [index("pv_created").on(t.createdAt), index("pv_session").on(t.sessionId), index("pv_product").on(t.productId)],
);

/** Clicks and shopping steps: add to cart, search, size guide, checkout, purchase. */
export const siteEvents = sqliteTable(
  "site_events",
  {
    id: text("id").primaryKey(),
    sessionId: text("session_id").notNull(),
    type: text("type").notNull(),
    path: text("path"),
    label: text("label"),
    productId: text("product_id"),
    createdAt: created(),
  },
  (t) => [index("ev_created").on(t.createdAt), index("ev_type").on(t.type)],
);
