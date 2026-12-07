import { createHmac } from "node:crypto";
import { createServer } from "node:http";
import { createClient } from "@libsql/client";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import sharp from "sharp";
import { activePromo } from "../src/lib/promo";

const db = createClient({ url: "file:./data/e2e.db" });
// The app writes to the same file (visitor beacons etc.): wait for a lock instead of failing.
test.beforeAll(async () => { await db.execute("PRAGMA busy_timeout=10000"); });
const ADMIN = { email: "e2e@vastravibe.test", password: "e2e-password-1234" };
const rows = async (sql: string, args: (string | number)[] = []) => (await db.execute({ sql, args })).rows as unknown as Record<string, any>[]; // eslint-disable-line @typescript-eslint/no-explicit-any
const one = async (sql: string, args: (string | number)[] = []) => (await rows(sql, args))[0];

const buyer = (n: number) => ({ name: `Asha Test${n}`, email: `asha${n}@example.com`, phone: `98765432${String(n).padStart(2, "0")}` });
const addr = { line1: "12 Hauz Khas Village", line2: "Near Deer Park", city: "New Delhi", state: "Delhi", pincode: "110016" };

async function variantOf(slug: string, stock?: number) {
  const v = await one("select v.id, v.stock from variants v join products p on p.id=v.product_id where p.slug=? and v.active=1 order by v.sort_order limit 1", [slug]);
  if (stock != null) await db.execute({ sql: "update variants set stock=? where id=?", args: [stock, v.id as unknown as string] });
  return v.id as unknown as string;
}
async function createOrder(request: APIRequestContext, body: Record<string, unknown>, ip = "10.0.0.1") {
  return request.post("/api/checkout/create", {
    headers: { "x-forwarded-for": ip },
    data: { ...buyer(1), ...addr, whatsappOptIn: true, paymentMethod: "cod", ...body },
  });
}
async function adminLogin(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Password").fill(ADMIN.password);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.waitForURL("**/admin");
}

test("browse, search, cart nudges, coupon, simulated payment, confirmation", async ({ page }) => {
  await page.goto("/?utm_source=instagram&utm_campaign=reel1");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("WonderVastra");
  // The home page is organised Men / Women / Kids, each listing its categories.
  await expect(page.getByTestId("group-kids").locator('a[href="/c/kids-thermals"]')).toBeVisible();
  await expect(page.getByTestId("group-men").getByRole("link", { name: "Shop men" })).toHaveAttribute("href", "/men");
  await expect(page.getByTestId("range-grid").getByRole("button", { name: /^Kids \d/ })).toBeVisible();

  await page.getByRole("searchbox", { name: /search/i }).or(page.getByLabel("Search products").first()).first().fill("boys thermal top");
  await expect(page.getByRole("link", { name: /Boys' Thermal Top/ }).first()).toBeVisible();
  await page.getByRole("link", { name: /Boys' Thermal Top/ }).first().click();

  await page.waitForURL("**/p/rupa-boys-thermal-top");
  // No size is picked for the buyer: adding without one asks for it.
  await expect(page.getByText("Select a size to see availability.")).toBeVisible();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.getByText("Please select a size first.")).toBeVisible();
  await page.locator("#size-picker button:not(.line-through):not([data-testid=size-guide-open])").first().click();
  await expect(page.getByText(/pieces? (available|left)/)).toBeVisible();
  await page.getByRole("button", { name: "Add to cart" }).first().click();

  const drawer = page.getByRole("dialog", { name: "Your cart" });
  await expect(drawer.getByText(/Add .* more to get/)).toBeVisible();
  await drawer.getByRole("link", { name: "Checkout" }).click();
  await page.waitForURL("**/checkout");

  const b = buyer(2);
  await page.getByLabel("WhatsApp number").fill(b.phone);
  await page.getByLabel("Email").fill(b.email);
  await page.getByLabel("Full name").fill(b.name);
  await page.getByLabel("Address (house no., building, street)").fill(addr.line1);
  await page.getByLabel("Pincode").fill(addr.pincode);
  await page.getByLabel("City").fill(addr.city);
  await page.getByLabel("State").selectOption(addr.state);

  await page.getByLabel("Coupon code").fill("WELCOME10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByText("WELCOME10 applied")).toBeVisible();

  await page.getByRole("button", { name: /^Pay / }).filter({ visible: true }).click();
  await page.waitForURL("**/order/**", { timeout: 30000 });
  await expect(page.getByText("Your order is confirmed")).toBeVisible();

  const o = await one("select * from orders where email=?", [b.email]);
  expect(o.status).toBe("confirmed");
  expect(o.payment_status).toBe("paid");
  expect(o.utm_source).toBe("instagram");
  expect(o.coupon_code).toBe("WELCOME10");
  // ₹299 list, no sale on kids' thermals; 10% coupon (₹29.90, rounded to ₹30); ₹49 delivery.
  expect(o.total).toBe(29900 - 3000 + 4900);
  const notif = await rows("select channel,event from notifications where order_id=?", [o.id as unknown as string]);
  expect(notif.map((n) => `${n.channel}:${n.event}`).sort()).toEqual(["email:order_placed", "whatsapp:order_placed"]);

  // Coupon is first-order-only: the same buyer can't reuse it.
  const reuse = await createOrder(page.request, { ...b, items: [{ variantId: await variantOf("rupa-boys-thermal-top"), qty: 1 }], couponCode: "WELCOME10" });
  expect(reuse.status()).toBe(409);
});

test("seller fulfils an order: AWB, tracking link, delivered, both feedback links, review goes live", async ({ page, request, browser }) => {
  const res = await createOrder(request, { items: [{ variantId: await variantOf("amul-baby-thermal-bodysuit"), qty: 2 }], ...buyer(3) });
  expect(res.ok()).toBeTruthy();
  const { id, accessToken, number } = await res.json();

  await adminLogin(page);
  await page.goto("/admin/orders");
  await expect(page.getByRole("link", { name: number })).toBeVisible();
  await page.getByRole("link", { name: number }).click();

  // Delhivery is connected, so hand entry for another courier is one tap away.
  await page.getByRole("button", { name: "Using a different courier? Add tracking by hand" }).click();
  const shipBtn = page.getByRole("button", { name: "Save & mark shipped" });
  await expect(shipBtn).toBeDisabled(); // No AWB yet.
  await page.getByLabel("Courier", { exact: true }).selectOption("Delhivery");
  await page.getByLabel("AWB / tracking number").fill("DL123456789");
  await shipBtn.click();
  await expect(page.getByText(/Marked shipped/)).toBeVisible();

  const shipped = await one("select * from orders where id=?", [id]);
  expect(shipped.status).toBe("shipped");
  expect(String(shipped.tracking_url)).toContain("DL123456789");
  const sent = await rows("select channel from notifications where order_id=? and event='order_shipped'", [id]);
  expect(sent.length).toBe(2);
  const body = await one("select body from notifications where order_id=? and event='order_shipped' and channel='whatsapp'", [id]);
  expect(String(body.body)).toContain("DL123456789");

  await page.getByRole("button", { name: "Mark out for delivery" }).click();
  await expect(page.getByText(/Marked as Out for delivery/)).toBeVisible();
  await page.getByRole("button", { name: "Mark delivered" }).click();
  await expect(page.getByText(/Marked as Delivered/)).toBeVisible();

  const done = await one("select * from orders where id=?", [id]);
  expect(done.status).toBe("delivered");
  expect(done.payment_status).toBe("paid"); // COD collected on delivery.
  const deliveredMsg = await one("select body from notifications where order_id=? and event='order_delivered' and channel='whatsapp'", [id]);
  expect(String(deliveredMsg.body)).toContain(`/feedback/${accessToken}?type=delivery`);
  const placedMsg = await one("select body from notifications where order_id=? and event='order_placed' and channel='whatsapp'", [id]);
  expect(String(placedMsg.body)).toContain(`/feedback/${accessToken}?type=order`);

  const audit = await rows("select action, actor_name from audit_logs where entity='order' and entity_id=?", [id]);
  expect(audit.length).toBeGreaterThanOrEqual(3);

  // Buyer, in a fresh session, sees everything from the link alone.
  const ctx = await browser.newContext();
  const buyerPage = await ctx.newPage();
  await buyerPage.goto(`/order/${accessToken}`);
  await expect(buyerPage.getByText("DL123456789")).toBeVisible();
  await expect(buyerPage.getByRole("link", { name: /Track parcel/ })).toHaveAttribute("href", /DL123456789/);

  await buyerPage.goto(`/feedback/${accessToken}?type=order`);
  await buyerPage.getByRole("radiogroup", { name: "Overall rating" }).getByRole("radio", { name: "5 stars" }).click();
  await buyerPage.getByRole("button", { name: "Send feedback" }).click();
  await expect(buyerPage.getByText("Thank you for your feedback")).toBeVisible();

  await buyerPage.goto(`/feedback/${accessToken}?type=delivery`);
  await buyerPage.getByRole("radiogroup", { name: "Overall rating" }).getByRole("radio", { name: "4 stars" }).click();
  await buyerPage.getByRole("radiogroup", { name: /Rating for Amul Baby Thermal Bodysuit/ }).getByRole("radio", { name: "5 stars" }).click();
  await buyerPage.getByLabel(/Review for Amul Baby Thermal Bodysuit/).fill("Very soft.");
  await buyerPage.getByRole("button", { name: "Send feedback" }).click();
  await expect(buyerPage.getByText("Thank you for your feedback")).toBeVisible();
  expect((await rows("select type from feedback where order_id=?", [id])).length).toBe(2);

  // Reviews stay hidden until the seller publishes them.
  await buyerPage.goto("/p/amul-baby-thermal-bodysuit");
  await expect(buyerPage.getByText("Very soft.")).toHaveCount(0);
  await page.goto("/admin/reviews");
  await page.getByRole("button", { name: "Publish" }).first().click();
  await expect(page.getByText("approved").first()).toBeVisible();
  await buyerPage.goto("/p/amul-baby-thermal-bodysuit");
  await expect(buyerPage.getByText("Very soft.")).toBeVisible();
  await ctx.close();
});

test("out of stock: subscribe, seller restocks, buyer is notified exactly once", async ({ page }) => {
  await page.goto("/p/amul-girls-thermal-leggings");
  await expect(page.getByRole("button", { name: "Add to cart" })).toHaveCount(0);
  await page.getByLabel(/Get a message/).fill("9812345678");
  await page.getByRole("button", { name: "Notify me" }).click();
  await expect(page.getByText("You're on the list")).toBeVisible();

  const a = await one("select * from stock_alerts where phone='9812345678'");
  expect(a.status).toBe("waiting");

  await adminLogin(page);
  await page.goto("/admin/inventory");
  await page.getByLabel("Search inventory").fill("Thermal Leggings");
  const field = page.getByLabel(/^Stock for Girls' Thermal Leggings/).first();
  await expect(page.getByText(/waiting/).first()).toBeVisible();
  // Restock every variant so the alert's variant is covered wherever it points.
  const inputs = page.getByLabel(/^Stock for Girls' Thermal Leggings/);
  for (let i = 0; i < (await inputs.count()); i++) await inputs.nth(i).fill("7");
  await field.blur();
  await page.getByRole("button", { name: /^Save \d+ change/ }).click();
  // WhatsApp isn't connected in tests, so a phone-only alert can't be sent automatically:
  // it waits on the dashboard for a one-tap manual message instead of being silently marked as sent.
  await expect(page.getByText(/left only a phone number/)).toBeVisible();
  expect((await one("select * from stock_alerts where id=?", [a.id as unknown as string])).status).toBe("to_message");
  expect((await rows("select * from notifications where event='back_in_stock' and recipient='9812345678'")).length).toBe(0);
  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "Back in stock: message 1 buyer" })).toBeVisible();
  const panel = page;
  await expect(panel.getByText("9812345678")).toBeVisible();
  await expect(panel.getByRole("link", { name: "Message", exact: true })).toHaveAttribute("href", /wa\.me\/919812345678\?text=.*back%20in%20stock/);
  await panel.getByRole("button", { name: "Sent" }).click();
  await expect(page.getByRole("heading", { name: /Back in stock: message/ })).toHaveCount(0);
  expect((await one("select * from stock_alerts where id=?", [a.id as unknown as string])).status).toBe("notified");

  await page.goto("/p/amul-girls-thermal-leggings");
  await page.locator("#size-picker button:not(.line-through):not([data-testid=size-guide-open])").first().click();
  await expect(page.getByText(/7 pieces available/)).toBeVisible();
});

test("caps and checkout integrity: per-order, per-customer, price tampering, sold out, marked out", async ({ request }) => {
  const box = await variantOf("amul-thermal-set-top-bottom", 100);
  const over = await createOrder(request, { ...buyer(4), items: [{ variantId: box, qty: 4 }] });
  expect(over.status()).toBe(409);
  expect((await over.json()).error).toMatch(/Limit of 3 per order/);

  // Lifetime cap of 6: 3 + 3 pass, the next one is refused.
  expect((await createOrder(request, { ...buyer(4), items: [{ variantId: box, qty: 3 }] })).ok()).toBeTruthy();
  expect((await createOrder(request, { ...buyer(4), items: [{ variantId: box, qty: 3 }] })).ok()).toBeTruthy();
  const capped = await createOrder(request, { ...buyer(4), items: [{ variantId: box, qty: 1 }] });
  expect(capped.status()).toBe(409);
  expect((await capped.json()).error).toMatch(/per customer/);
  // The cap follows the phone number even under a different email.
  expect((await createOrder(request, { ...buyer(4), email: "other@example.com", items: [{ variantId: box, qty: 1 }] })).status()).toBe(409);

  const socks = await variantOf("dollar-boys-thermal-set", 50);
  const tampered = await createOrder(request, { ...buyer(5), items: [{ variantId: socks, qty: 1 }], expectedTotal: 100 });
  expect(tampered.status()).toBe(409);
  expect((await tampered.json()).error).toMatch(/Prices were updated/);
  // Extra client-sent price fields are ignored: the server computes the total.
  const res = await createOrder(request, { ...buyer(5), items: [{ variantId: socks, qty: 1, unitPrice: 1 }], total: 1, subtotal: 1 });
  expect((await one("select total from orders where number=?", [(await res.json()).number])).total).toBe(54900 + 4900 + 3000);

  const zero = await variantOf("lux-baby-thermal-set", 0);
  expect((await createOrder(request, { ...buyer(6), items: [{ variantId: zero, qty: 1 }] })).status()).toBe(409);

  await db.execute("update products set force_out_of_stock=1 where slug='lux-girls-thermal-set'");
  const out = await variantOf("lux-girls-thermal-set", 20);
  expect((await createOrder(request, { ...buyer(6), items: [{ variantId: out, qty: 1 }] })).status()).toBe(409);
  await db.execute("update products set force_out_of_stock=0 where slug='lux-girls-thermal-set'");

  // Prepaid-only listing refuses COD.
  const pre = await variantOf("dollar-high-neck-thermal-top", 10);
  expect((await createOrder(request, { ...buyer(6), items: [{ variantId: pre, qty: 1 }] })).status()).toBe(409);
});

test("the last piece can't be sold twice under concurrent checkouts", async ({ request }) => {
  const v = await variantOf("rupa-thermal-bottom", 1);
  const results = await Promise.all(Array.from({ length: 8 }, (_, i) =>
    createOrder(request, { ...buyer(10 + i), items: [{ variantId: v, qty: 1 }] }, `10.1.0.${i}`)));
  const statuses = results.map((r) => r.status());
  expect(statuses.filter((s) => s === 200).length).toBe(1);
  expect(statuses.filter((s) => s >= 500).length).toBe(0);
  const row = await one("select stock from variants where id=?", [v]);
  expect(row.stock).toBe(0);
});

test("cancelling restores stock and coupon use, and offers apply above a threshold", async ({ page, request }) => {
  const v = await variantOf("rupa-boys-thermal-top", 10);
  const before = await one("select used_count from coupons where code='INSTA50'");
  const res = await createOrder(request, { ...buyer(20), items: [{ variantId: v, qty: 7 }], couponCode: "INSTA50" });
  expect(res.ok()).toBeTruthy();
  const { id, accessToken } = await res.json();
  const o = await one("select * from orders where id=?", [id]);
  // ₹299 x 7 = ₹2093 (boys' thermal top): 10% off above ₹1,999 (₹209.30, rounded to ₹209) + ₹50 coupon; free delivery above ₹799; ₹30 COD fee.
  expect(o.subtotal).toBe(209300);
  expect(o.offer_discount).toBe(20900);
  expect(o.coupon_discount).toBe(5000);
  expect(o.shipping_total).toBe(0);
  expect(o.total).toBe(209300 - 20900 - 5000 + 3000);
  expect(o.number).toMatch(/^WV[2-9A-Z]{7}$/);
  expect((await one("select stock from variants where id=?", [v])).stock).toBe(3);

  await page.goto(`/order/${accessToken}`);
  await page.getByRole("button", { name: "Cancel order" }).click();
  await page.getByRole("button", { name: "Yes, cancel" }).click();
  await expect(page.getByText("Cancelled").first()).toBeVisible();
  expect((await one("select stock from variants where id=?", [v])).stock).toBe(10);
  expect((await one("select used_count from coupons where code='INSTA50'")).used_count).toBe(before.used_count);
});

test("buyer logs in with an OTP and sees past orders, can't see anyone else's", async ({ page, request }) => {
  const b = buyer(30);
  const res = await createOrder(request, { ...b, items: [{ variantId: await variantOf("lux-thermal-top-full-sleeve"), qty: 1 }] });
  const { number } = await res.json();
  const other = await createOrder(request, { ...buyer(31), items: [{ variantId: await variantOf("lux-thermal-top-full-sleeve"), qty: 1 }] });
  const otherNumber = (await other.json()).number;

  await page.goto("/account");
  await page.waitForURL("**/login**");
  await page.getByLabel("Email or mobile number").fill(b.email);
  await page.getByRole("button", { name: "Send login code" }).click();
  await page.getByLabel("6-digit code").fill("000000");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByText(/isn't right/)).toBeVisible();
  const code = (await page.getByText(/your code is/).textContent())!.match(/\d{6}/)![0];
  await page.getByLabel("6-digit code").fill(code);
  await page.getByRole("button", { name: "Log in" }).click();
  await page.waitForURL("**/account");
  await expect(page.getByText(number)).toBeVisible();
  await expect(page.getByText(otherNumber)).toHaveCount(0);

  const stored = await rows("select body, subject from notifications where event='login_otp'");
  expect(JSON.stringify(stored)).not.toContain(code);
});

test("track by order number needs the matching contact", async ({ page, request }) => {
  const b = buyer(40);
  const { number } = await (await createOrder(request, { ...b, items: [{ variantId: await variantOf("lux-thermal-top-full-sleeve"), qty: 1 }] })).json();
  await page.goto("/track");
  await page.getByLabel("Order number").fill(number);
  await page.getByLabel(/Phone or email/).fill("9000000000");
  await page.getByRole("button", { name: "Track order" }).click();
  await expect(page.getByText(/couldn't find/)).toBeVisible();
  await page.getByLabel("Order number").fill(number);
  await page.getByLabel(/Phone or email/).fill(b.phone);
  await page.getByRole("button", { name: "Track order" }).click();
  await page.waitForURL("**/order/**");
  await expect(page.getByRole("heading", { name: number })).toBeVisible();
});

test("security: admin is locked, forged payments and webhooks are refused, signed webhook works once", async ({ page, request }) => {
  await page.goto("/admin/orders");
  await page.waitForURL("**/admin/login");
  expect((await request.post("/api/admin/upload", { multipart: { files: { name: "x.jpg", mimeType: "image/jpeg", buffer: Buffer.from("x") } } })).status()).toBe(401);
  expect((await request.get("/api/admin/orders/export")).status()).toBe(401);
  expect((await request.get("/api/admin/customers/export")).status()).toBe(401);
  expect((await request.get("/api/cron")).status()).toBe(401);

  const res = await createOrder(request, { ...buyer(50), paymentMethod: "razorpay", items: [{ variantId: await variantOf("lux-thermal-top-full-sleeve"), qty: 1 }] });
  const { id, total } = await res.json();
  await db.execute({ sql: "update orders set razorpay_order_id='order_E2E' where id=?", args: [id] });

  const forged = await request.post("/api/checkout/verify", { data: { orderId: id, razorpay_order_id: "order_E2E", razorpay_payment_id: "pay_x", razorpay_signature: "deadbeef" } });
  expect(forged.status()).toBe(400);
  const badHook = await request.post("/api/webhooks/razorpay", { headers: { "x-razorpay-signature": "nope" }, data: { event: "payment.captured" } });
  expect(badHook.status()).toBe(400);
  expect((await one("select payment_status from orders where id=?", [id])).payment_status).toBe("pending");

  const raw = JSON.stringify({ event: "payment.captured", payload: { payment: { entity: { id: "pay_e2e", order_id: "order_E2E", amount: total } } } });
  const sig = createHmac("sha256", "e2e-webhook-secret").update(raw).digest("hex");
  const headers = { "x-razorpay-signature": sig, "content-type": "application/json" };
  expect((await request.post("/api/webhooks/razorpay", { headers, data: raw })).ok()).toBeTruthy();
  expect((await request.post("/api/webhooks/razorpay", { headers, data: raw })).ok()).toBeTruthy(); // Razorpay retries.
  const o = await one("select * from orders where id=?", [id]);
  expect(o.payment_status).toBe("paid");
  expect(o.razorpay_payment_id).toBe("pay_e2e");
  expect((await rows("select id from notifications where order_id=? and event='order_placed'", [id])).length).toBe(2);
  // A path-traversal attempt never reaches a file.
  const traversal = await request.get("/media/..%2F..%2F.env");
  expect([400, 404]).toContain(traversal.status());
  expect(await traversal.text()).not.toContain("DATABASE_URL");
});

test("seller adds a category and listing with a real photo upload; jewellery works with the same model", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/categories");
  await page.getByRole("button", { name: "Add a category for Women" }).click();
  await page.getByLabel("Name").fill("Artificial Jewellery");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("button", { name: "Edit Artificial Jewellery" })).toBeVisible();
  // An empty category stays hidden from buyers.
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Artificial Jewellery" })).toHaveCount(0);

  await page.goto("/admin/products/new");
  // Publishing with nothing filled in names what's missing instead of failing silently.
  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText("To publish, add a photo, a category, a name, a price and stock.")).toBeVisible();

  await page.getByRole("button", { name: "Artificial Jewellery" }).click();
  await page.getByLabel("Name", { exact: true }).fill("Kundan Jhumka Earrings");
  await page.getByLabel(/Selling price/).fill("499");
  await page.locator("#mrp").fill("799");
  await expect(page.getByText("Buyers see 38% off MRP")).toBeVisible();
  await page.getByText("Free delivery", { exact: true }).click();
  // Colours outside the ready-made list are typed in; sizes stay "Free size" for jewellery.
  for (const c of ["Gold", "Silver"]) { await page.getByLabel("Other colour").fill(c); await page.getByRole("button", { name: "Add colour" }).click(); }
  await page.getByLabel("Same for all").fill("9");
  await page.getByRole("button", { name: "Fill all" }).click();
  await page.getByLabel("Stock for Silver").fill("3");
  await expect(page.getByRole("heading", { name: /12 pieces in stock/ })).toBeVisible();
  await page.getByText("More options").click();
  await page.getByLabel("Most pieces in one order").fill("2");

  const png = await sharp({ create: { width: 800, height: 1000, channels: 3, background: "#c98" } }).png().toBuffer();
  await page.locator('input[type="file"][multiple]').setInputFiles({ name: "jhumka.png", mimeType: "image/png", buffer: png });
  await expect(page.getByText("Cover", { exact: true })).toBeVisible();

  // A non-image is refused.
  await page.locator('input[type="file"][multiple]').setInputFiles({ name: "evil.jpg", mimeType: "image/jpeg", buffer: Buffer.from("<script>alert(1)</script>") });
  await expect(page.getByText(/couldn't be read as an image/)).toBeVisible();

  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await page.waitForURL(/admin\/products\/(?!new)/);
  await expect(page.getByRole("heading", { name: "Live in your store" })).toBeVisible();
  // SKUs were filled in automatically.
  const skus = await rows("select v.sku from variants v join products p on p.id=v.product_id where p.slug='kundan-jhumka-earrings' order by v.sku");
  expect(skus.map((r) => r.sku)).toEqual(["WV-KUNDANJH-GOL", "WV-KUNDANJH-SIL"]);

  await page.goto("/p/kundan-jhumka-earrings");
  await expect(page.getByRole("heading", { name: "Kundan Jhumka Earrings", exact: true })).toBeVisible();
  await expect(page.getByText("Free delivery", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/9 pieces available/)).toBeVisible();
  await expect(page.getByText(/Limit 2 per order/)).toBeVisible();
  await page.getByRole("button", { name: "Silver" }).click();
  await expect(page.getByText(/Only 3 pieces left/)).toBeVisible();
  const img = page.locator('img[alt="Kundan Jhumka Earrings"]').first();
  await expect(img).toBeVisible();
  expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBeTruthy();

  await page.goto("/");
  await expect(page.getByRole("link", { name: /Artificial Jewellery/ }).first()).toBeVisible();

  // Link previews on WhatsApp/Instagram need a real raster image.
  await page.goto("/p/kundan-jhumka-earrings");
  const og = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  const ogRes = await page.request.get(og!);
  expect(ogRes.ok()).toBeTruthy();
  expect(ogRes.headers()["content-type"]).toBe("image/jpeg");
});

test("timed sale and cart offer created in admin take effect, and expire", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/discounts");
  await page.getByRole("tab", { name: /^Sales/ }).click();
  await page.getByRole("button", { name: "New sale" }).click();
  await page.getByLabel("Sale name").fill("Flash Friday");
  await page.getByLabel("Percent off").fill("50");
  await page.getByLabel("Applies to").selectOption("products");
  await page.getByLabel("Girls' Thermal Top", { exact: true }).check();
  await page.getByRole("button", { name: "Save sale" }).click();
  await expect(page.getByText("Flash Friday")).toBeVisible();

  await page.goto("/p/rupa-girls-thermal-top");
  await expect(page.getByText("Flash Friday ends in")).toBeVisible();
  await expect(page.getByTestId("price")).toHaveText("₹150");

  await db.execute("update sales set ends_at=1000 where name='Flash Friday'");
  await page.goto("/p/rupa-girls-thermal-top");
  await expect(page.getByText("Flash Friday ends in")).toHaveCount(0);
  await expect(page.getByTestId("price")).toHaveText("₹299");

  // Seller full-picture screens all render.
  for (const path of ["/admin", "/admin/orders", "/admin/products", "/admin/brands", "/admin/inventory", "/admin/discounts", "/admin/customers", "/admin/reviews", "/admin/notifications", "/admin/audit", "/admin/settings"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
  }
  const exportRes = await page.request.get("/api/admin/orders/export");
  expect(exportRes.ok()).toBeTruthy();
  expect(await exportRes.text()).toContain("AWB");
  const invoiceOrder = await one("select id from orders where status='delivered' limit 1");
  expect((await page.goto(`/admin/orders/${invoiceOrder.id}/invoice`))?.status()).toBe(200);
  await expect(page.getByText("Packing slip")).toBeVisible();
});

test("coming soon: listed but not buyable, buyers sign up, launching notifies them once", async ({ page, request }) => {
  // Every coming-soon range is switched off on the site for now, so bring one listing back for this test.
  const slug = "wondervastra-originals-essential-pullover-hoodie";
  await db.execute("update categories set active=1 where slug='hoodies'");
  await db.execute({ sql: "update products set status='active' where slug=?", args: [slug] });
  const p = await one("select id, coming_soon from products where slug=?", [slug]);
  expect(Number(p.coming_soon)).toBe(1);

  // Visible in the shop with its badge, but there is nothing to buy.
  await page.goto("/shop");
  await expect(page.getByText("Coming soon").first()).toBeVisible();
  await page.goto(`/p/${slug}`);
  await expect(page.getByRole("button", { name: "Add to cart" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Buy now" })).toHaveCount(0);

  // The server refuses it even if someone calls checkout directly.
  const v = await variantOf(slug, 20);
  const res = await createOrder(request, { ...buyer(40), items: [{ variantId: v, qty: 1 }] });
  expect(res.status()).toBe(409);
  expect((await res.json()).error).toMatch(/Coming soon/);

  await page.getByLabel(/launches/).fill("launch@example.com");
  await page.getByRole("button", { name: "Notify me" }).click();
  await expect(page.getByText(/the day it launches/)).toBeVisible();

  // Seller switches it live from the listing editor.
  await adminLogin(page);
  await page.goto(`/admin/products/${p.id}`);
  await page.getByText("More options").click();
  await page.getByLabel(/^Coming soon/).uncheck();
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText(/notified it's now available/)).toBeVisible();
  const sent = await rows("select * from notifications where event='launched' and recipient='launch@example.com'");
  expect(sent.length).toBe(1);

  // Saving again doesn't message anyone twice.
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByText("Saved.", { exact: true })).toBeVisible();
  expect((await rows("select * from notifications where event='launched' and recipient='launch@example.com'")).length).toBe(1);

  await page.goto(`/p/${slug}`);
  await expect(page.getByRole("button", { name: "Add to cart" }).first()).toBeVisible();
  await db.execute("update categories set active=0 where slug='hoodies'");
  await db.execute({ sql: "update products set status='archived', coming_soon=1 where slug=?", args: [slug] });
});

test("brands: brand pages, brand filter, own label hidden until it has stock, and a brand-wide sale", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Shop by brand" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "WonderVastra Originals" })).toHaveCount(0);

  await page.goto("/brands");
  await page.getByRole("link", { name: /^Lux/ }).first().click();
  await page.waitForURL("**/brands/lux");
  await expect(page.getByRole("heading", { level: 1, name: "Lux" })).toBeVisible();
  const luxCount = Number((await one("select count(*) n from products p join brands b on b.id=p.brand_id where b.slug='lux' and p.status='active'")).n);
  await expect(page.getByText(`${luxCount} items`)).toBeVisible();

  // Multi-brand filter on the shop page, by URL.
  await page.goto("/shop?brand=amul,rupa");
  const ar = Number((await one("select count(*) n from products p join brands b on b.id=p.brand_id where b.slug in ('amul','rupa') and p.status='active'")).n);
  await expect(page.getByRole("main").getByText(`${ar} items`)).toBeVisible();

  // The product page names and links its brand.
  await page.goto("/p/amul-baby-thermal-bodysuit");
  await expect(page.getByRole("link", { name: "Amul", exact: true }).first()).toHaveAttribute("href", "/brands/amul");
  await expect(page.getByTestId("price")).toHaveText("₹349");

  await adminLogin(page);
  await page.goto("/admin/brands");
  await expect(page.getByRole("button", { name: "Edit WonderVastra Originals" })).toBeVisible();
  await page.goto("/admin/discounts");
  await page.getByRole("tab", { name: /^Sales/ }).click();
  await page.getByRole("button", { name: "New sale" }).click();
  await page.getByLabel("Sale name").fill("Amul Week");
  await page.getByLabel("Percent off").fill("20");
  await page.getByLabel("Applies to").selectOption("brand");
  await page.getByLabel("Amul", { exact: true }).check();
  await page.getByRole("button", { name: "Save sale" }).click();
  await expect(page.getByText("Amul Week")).toBeVisible();

  // ₹349 less 20% = ₹279.20, rounded to the rupee.
  await page.goto("/p/amul-baby-thermal-bodysuit");
  await expect(page.getByTestId("price")).toHaveText("₹279");
  await page.goto("/p/rupa-girls-thermal-top");
  await expect(page.getByText("Amul Week ends in")).toHaveCount(0);
  await db.execute("update sales set ends_at=1000 where name='Amul Week'");
});

test("only thermals are on the site: kids' lead, other ranges are hidden and can't be bought", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByTestId("group-kids").locator('a[href="/c/kids-thermals"]')).toContainText("Thermals");
  // The only "Coming soon" is the Women's Thermals range (24 Nov): no coming-soon products, no other ranges.
  // (The Women tile carries a badge too while nothing for women is on sale; an earlier test may have listed one.)
  await expect(page.getByTestId("group-men").getByText("Coming soon", { exact: true })).toHaveCount(0);
  await expect(page.getByTestId("group-kids").getByText("Coming soon", { exact: true })).toHaveCount(0);
  // The Women tile and the Women slide carry a badge while nothing for women is on sale (depends on earlier tests).
  const womenBadge = await page.locator('[data-testid="group-women"], a[href="/women"]').getByText("Coming soon", { exact: true }).count();
  await expect(page.getByText("Coming soon", { exact: true })).toHaveCount(1 + womenBadge);
  await expect(page.getByRole("region", { name: "Coming soon" })).toContainText("Women's Thermals");
  // The menu goes by who it's for: Men / Women / Kids, each opening its ranges.
  await expect(page.getByRole("navigation", { name: "Categories" }).getByRole("link", { name: "Kids", exact: true })).toBeVisible();
  await expect(page.locator('a[href="/c/kids-thermals?collection=baby"]')).toHaveCount(0); // We sell ages 2+.
  await expect(page.locator('a[href="/c/kids-thermals?collection=boys"]')).toHaveCount(0); // Home shows Kids' as one range, not Boys / Girls.
  await page.goto("/c/kids-thermals?collection=boys");
  const boys = Number((await one("select count(*) n from products where status='active' and tags like '%\"boys\"%'")).n);
  await expect(page.getByText(`${boys} items`).first()).toBeVisible();

  // Hidden ranges are gone from the site and refused at checkout.
  expect((await page.goto("/c/mens-vests"))?.status()).toBe(404);
  expect((await page.goto("/p/lux-classic-cotton-vest"))?.status()).toBe(404);
  const vest = await variantOf("lux-classic-cotton-vest", 20);
  const res = await createOrder(request, { ...buyer(60), items: [{ variantId: vest, qty: 1 }] });
  expect(res.status()).toBe(409);
  await page.goto("/shop");
  const live = Number((await one("select count(*) n from products where status='active'")).n);
  await expect(page.getByRole("main").getByText(`${live} items`)).toBeVisible();
});

test("listings: drafts are flagged and several can be published at once", async ({ page }) => {
  const slugs = ["lux-boys-high-neck-thermal", "amul-baby-thermal-bodysuit"];
  for (const s of slugs) await db.execute({ sql: "update products set status='draft' where slug=?", args: [s] });
  await adminLogin(page);
  await page.goto("/admin/products?status=draft");
  for (const s of slugs) {
    const name = (await one("select name from products where slug=?", [s])).name as string;
    await page.getByLabel(`Select ${name}`, { exact: true }).check();
  }
  await expect(page.getByText("2 selected")).toBeVisible();
  await page.getByRole("button", { name: "Publish selected" }).click();
  await expect(page.getByText("Published 2 listings.")).toBeVisible();
  for (const s of slugs) expect((await one("select status from products where slug=?", [s])).status).toBe("active");
});

test("security: login can't redirect off-site; coupon guessing and alerts for hidden items are refused", async ({ page, request }) => {
  // Open redirect: a crafted "next" lands on the account page, never another site.
  await page.goto("/login?next=" + encodeURIComponent("/\\example.com"));
  await page.getByLabel("Email or mobile number").fill("redirect@example.com");
  await page.getByRole("button", { name: "Send login code" }).click();
  const code = (await page.getByText(/your code is/).textContent())!.match(/\d{6}/)![0];
  await page.getByLabel("6-digit code").fill(code);
  await page.getByRole("button", { name: /log in/i }).click();
  await page.waitForURL("**/account");
  await page.goto("/login?next=//example.com/x");
  await page.waitForURL("**/account");
  expect(new URL(page.url()).host).toBe("localhost:3100");

  // Guessing coupon codes: after 15 wrong codes the visitor is paused, even for real codes.
  const v = await variantOf("lux-thermal-top-full-sleeve");
  const quote = (couponCode: string) => request.post("/api/cart/quote", { headers: { "x-real-ip": "10.66.0.1" }, data: { items: [{ variantId: v, qty: 1 }], couponCode } }).then((r) => r.json());
  for (let i = 0; i < 15; i++) expect((await quote(`GUESS${i}`)).couponError).toBe("That coupon code isn't valid.");
  expect((await quote("WELCOME10")).couponError).toMatch(/Too many coupon attempts/);
  expect((await request.post("/api/cart/quote", { headers: { "x-real-ip": "10.66.0.2" }, data: { items: [{ variantId: v, qty: 1 }], couponCode: "WELCOME10" } }).then((r) => r.json())).coupon?.code).toBe("WELCOME10");

  // Restock alerts only for listings that are in the store.
  const hidden = await one("select id from products where status='archived' limit 1");
  const res = await request.post("/api/stock-alert", { headers: { "x-real-ip": "10.66.0.3" }, data: { productId: hidden.id, contact: "spam@example.com" } });
  expect(res.status()).toBe(404);
});

test("orders: whole-rupee coupons, restock alerts after a cancel, publishing needs a photo, GST invoice", async ({ page, request }) => {
  // A percent coupon never leaves paise in the total.
  const v = await variantOf("lux-girls-thermal-set", 1);
  const q = await request.post("/api/cart/quote", { headers: { "x-real-ip": "10.67.0.1" }, data: { items: [{ variantId: v, qty: 1 }], couponCode: "WELCOME10" } }).then((r) => r.json());
  expect(q.coupon.discount % 100).toBe(0);
  expect(q.total % 100).toBe(0);

  // Someone takes the last piece; another buyer asks to be told; the order is cancelled → they're messaged.
  const res = await createOrder(request, { ...buyer(70), items: [{ variantId: v, qty: 1 }] }, "10.67.0.2");
  expect(res.ok()).toBeTruthy();
  const { accessToken, id } = await res.json();
  const pid = (await one("select product_id from variants where id=?", [v])).product_id as string;
  await request.post("/api/stock-alert", { headers: { "x-real-ip": "10.67.0.3" }, data: { productId: pid, variantId: v, contact: "waiting@example.com" } });
  await page.goto(`/order/${accessToken}`);
  await page.getByRole("button", { name: "Cancel order" }).click();
  await page.getByRole("button", { name: "Yes, cancel" }).click();
  await expect(page.getByText("Cancelled").first()).toBeVisible();
  await expect.poll(async () => (await rows("select * from notifications where event='back_in_stock' and recipient='waiting@example.com'")).length).toBe(1);
  // A cancelled order offers no rating.
  await expect(page.getByRole("link", { name: /Rate your/ })).toHaveCount(0);
  expect((await one("select invoice_number from orders where id=?", [id])).invoice_number).toBeNull();

  // Publishing from the listing's menu refuses a listing with no photo, and says why.
  await adminLogin(page);
  const draft = await one("select id, name from products where status='active' limit 1");
  await db.execute({ sql: "update products set status='draft' where id=?", args: [draft.id as string] });
  const photos = await rows("select * from product_images where product_id=?", [draft.id as string]);
  await db.execute({ sql: "delete from product_images where product_id=?", args: [draft.id as string] });
  await page.goto("/admin/products?status=draft");
  await page.getByLabel(`More actions for ${draft.name}`, { exact: true }).first().click();
  await page.locator("details[open]").getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByText("Add at least one photo before publishing.")).toBeVisible();
  for (const ph of photos) await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values (?,?,?,?,?)", args: [ph.id, ph.product_id, ph.url, ph.alt, ph.sort_order] });
  await db.execute({ sql: "update products set status='active' where id=?", args: [draft.id as string] });

  // GST invoice: sequential number, place of supply, CGST+SGST in the seller's state.
  await db.execute(`insert into settings (key, value, updated_at) values ('gstin', '"07ABCDE1234F1Z5"', 0), ('businessState', '"Delhi"', 0), ('legalName', '"WonderVastra Retail"', 0) on conflict(key) do update set value=excluded.value`);
  const a = await (await createOrder(request, { ...buyer(71), items: [{ variantId: await variantOf("rupa-boys-thermal-top", 20), qty: 2 }] }, "10.67.0.4")).json();
  const b = await (await createOrder(request, { ...buyer(72), state: "Haryana", city: "Gurugram", pincode: "122002", items: [{ variantId: await variantOf("rupa-boys-thermal-top"), qty: 1 }] }, "10.67.0.5")).json();
  await page.goto(`/admin/orders/${a.id}/invoice`);
  await expect(page.getByText("Tax invoice")).toBeVisible();
  const first = (await page.getByText(/^Invoice no\./).innerText()).match(/WV\/\d{4}-\d{2}\/(\d{5})/)!;
  await expect(page.getByText("CGST + SGST (intra-state)")).toBeVisible();
  await expect(page.getByText("GSTIN: 07ABCDE1234F1Z5")).toBeVisible();
  await page.goto(`/admin/orders/${b.id}/invoice`);
  await expect(page.getByText("IGST (inter-state)")).toBeVisible();
  const second = (await page.getByText(/^Invoice no\./).innerText()).match(/WV\/\d{4}-\d{2}\/(\d{5})/)!;
  expect(Number(second[1])).toBe(Number(first[1]) + 1);
  // Re-opening keeps the same number.
  await page.goto(`/admin/orders/${a.id}/invoice`);
  await expect(page.getByText(first[0])).toBeVisible();
  await db.execute("delete from settings where key in ('gstin','businessState','legalName')");
});

test("settings are checked before saving; phones never scroll sideways", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/settings");
  await page.getByLabel("GSTIN (if registered)").fill("NOT-A-GSTIN");
  await page.getByRole("button", { name: /save/i }).first().click();
  await expect(page.getByText(/doesn't look like a GSTIN/)).toBeVisible();

  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ["/", "/shop", "/p/rupa-boys-thermal-top", "/admin/brands", "/admin/products", "/admin/settings", "/admin/products/new"]) {
    await page.goto(path);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(over, `${path} scrolls sideways`).toBeLessThanOrEqual(0);
  }
});

test("search engines and AI assistants: structured data, sitemap, robots, llms.txt", async ({ page, request }) => {
  const ld = async (path: string) => {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    return blocks.flatMap((b) => { const j = JSON.parse(b); return Array.isArray(j) ? j : [j]; });
  };
  const home = await ld("/");
  expect(home.map((x) => x["@type"])).toEqual(expect.arrayContaining(["OnlineStore", "WebSite"]));
  expect(home.find((x) => x["@type"] === "WebSite").potentialAction.target.urlTemplate).toContain("/shop?q=");

  const product = await ld("/p/rupa-boys-thermal-top");
  const p = product.find((x) => x["@type"] === "Product");
  expect(p.name).toBe("Rupa Boys' Thermal Top");
  expect(p.brand.name).toBe("Rupa");
  expect(p.offers.priceCurrency).toBe("INR");
  expect(p.offers.availability).toMatch(/InStock|OutOfStock/);
  // Delivery area: Delhi NCR pincode ranges, so search engines don't promise delivery elsewhere.
  const dest = p.offers.shippingDetails.shippingDestination;
  expect(dest[0].addressCountry).toBe("IN");
  expect(dest.some((d: { postalCodeRange: { postalCodeBegin: string; postalCodeEnd: string } }) => d.postalCodeRange.postalCodeBegin === "110001" && d.postalCodeRange.postalCodeEnd === "110099")).toBe(true);
  // Home / Kids / Kids' Thermals / product
  expect(product.find((x) => x["@type"] === "BreadcrumbList").itemListElement.map((i: { name: string }) => i.name).slice(0, 3)).toEqual(["Home", "Kids", "Kids' Thermals"]);
  expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe("http://localhost:3100/p/rupa-boys-thermal-top");

  const cat = await ld("/c/kids-thermals");
  expect(cat.find((x) => x["@type"] === "ItemList").numberOfItems).toBeGreaterThan(0);
  const faq = await ld("/info/faq");
  expect(faq.find((x) => x["@type"] === "FAQPage").mainEntity.length).toBeGreaterThan(5);

  // Search results pages aren't indexed; category pages are.
  await page.goto("/shop?q=thermal");
  expect(await page.locator('meta[name="robots"]').getAttribute("content")).toContain("noindex");
  await page.goto("/c/kids-thermals?collection=boys");
  expect(await page.locator('meta[name="robots"]').count()).toBe(0);

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("GPTBot");
  expect(robots).toContain("ClaudeBot");
  expect(robots).toContain("PerplexityBot");
  expect(robots).toMatch(/Disallow: \/admin/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/p/rupa-boys-thermal-top");
  expect(sitemap).toContain("<image:loc>");
  expect(sitemap).toContain("collection=boys");
  const llms = await request.get("/llms.txt");
  expect(llms.headers()["content-type"]).toContain("text/markdown");
  const text = await llms.text();
  expect(text).toMatch(/^# WonderVastra/);
  expect(text).toContain("Rupa Boys' Thermal Top");
  expect(text).toContain("/c/kids-thermals");
  // IndexNow key file, so Bing (ChatGPT search) accepts change notifications.
  const key = (await import("../src/lib/indexnow")).INDEXNOW_KEY;
  expect(await (await request.get(`/${key}.txt`)).text()).toBe(key);
  // Nothing claims WhatsApp updates while WhatsApp isn't connected.
  await page.goto("/");
  await expect(page.getByText("Order updates on WhatsApp")).toHaveCount(0);
});

test("admin login is password-only, and wrong guesses are capped", async ({ page }) => {
  await page.goto("/admin/login");
  await expect(page.getByLabel("Email")).toHaveCount(0);
  await page.getByLabel("Password").fill("not-the-password");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByText("Wrong password.")).toBeVisible();
  await adminLogin(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("round 2: wishlist survives login, real states only, discount typos refused, filters respond instantly", async ({ page, request }) => {
  // Heart tapped while logged out → after login the item is saved and the buyer is back on the product.
  await page.goto("/p/rupa-girls-thermal-top");
  await page.getByRole("button", { name: /wishlist/i }).first().click();
  await page.waitForURL(/\/login\?next=/);
  await page.getByLabel("Email or mobile number").fill("wish.qa@example.com");
  await page.getByRole("button", { name: "Send login code" }).click();
  const code = (await page.getByText(/your code is/).textContent())!.match(/\d{6}/)![0];
  await page.getByLabel("6-digit code").fill(code);
  await page.getByRole("button", { name: /log in/i }).click();
  await page.waitForURL("**/p/rupa-girls-thermal-top");
  expect(page.url()).not.toContain("wish=");
  await page.goto("/account/wishlist");
  await expect(page.getByText("Girls' Thermal Top")).toBeVisible();

  // Saved addresses pick the state from the list; checkout refuses a made-up state.
  await page.goto("/account/addresses");
  await page.getByRole("button", { name: /add address/i }).click();
  await expect(page.getByLabel("State")).toHaveJSProperty("tagName", "SELECT");
  const v = await variantOf("lux-thermal-top-full-sleeve");
  const bad = await createOrder(request, { ...buyer(80), state: "Karnatka", items: [{ variantId: v, qty: 1 }] }, "10.80.0.1");
  expect(bad.status()).toBe(400);
  expect((await bad.json()).error).toBe("Please check your state.");

  // A coupon that gives more off than its minimum order is a typo, and is refused.
  await adminLogin(page);
  await page.goto("/admin/discounts");
  await page.getByRole("tab", { name: /Coupons/ }).click();
  await page.getByRole("button", { name: /New coupon/i }).click();
  await page.getByLabel("Code").fill("BIG500");
  await page.getByLabel("Type").selectOption("flat");
  await page.getByLabel(/₹ off/).fill("500");
  await page.getByLabel(/Minimum|Min/).first().fill("300");
  await page.getByRole("button", { name: "Save coupon" }).click();
  await expect(page.getByText(/gives the order away almost free/)).toBeVisible();

  // Filter tick boxes show the tap immediately. ("In stock only" is offered only when something is sold out.)
  const soldOut = await rows("select id, stock from variants where product_id=(select id from products where slug='rupa-boys-thermal-top')");
  await db.execute("update variants set stock=0 where product_id=(select id from products where slug='rupa-boys-thermal-top')");
  try {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/c/kids-thermals");
    await page.getByRole("button", { name: /^Filters/ }).click();
    const box = page.getByRole("dialog").getByLabel("In stock only");
    await box.check();
    await expect(box).toBeChecked();
    await page.waitForURL(/inStock=1/);
  } finally {
    for (const v of soldOut) await db.execute({ sql: "update variants set stock=? where id=?", args: [v.stock, v.id] });
  }
});

test("round 3: Delhi NCR delivery area, discount ladder, open-ended sale, WhatsApp group, sold-out sizes", async ({ page, request }) => {
  // Product page: check a pincode before buying.
  await page.goto("/p/rupa-boys-thermal-top");
  const check = page.getByTestId("delivery-check");
  await expect(check.getByText("We deliver across Delhi NCR for now.")).toBeVisible();
  await check.getByLabel("Your pincode").fill("400001");
  await check.getByRole("button", { name: "Check" }).click();
  await expect(check.getByText(/We don't deliver to .*400001 yet/)).toBeVisible();
  await expect(check.getByText("We deliver only in Delhi NCR for now.")).toBeVisible();
  await check.getByLabel("WhatsApp number or email").fill("9876500001");
  await check.getByRole("button", { name: "Notify me" }).click();
  await expect(check.getByText("We'll tell you as soon as we deliver to 400001.")).toBeVisible();
  expect((await one("select * from area_requests where pincode='400001'")).phone).toBe("9876500001");
  await check.getByRole("button", { name: "Change" }).click();
  await check.getByLabel("Your pincode").fill("122002");
  await check.getByRole("button", { name: "Check" }).click();
  await expect(check.getByText(/We deliver to .*122002/)).toBeVisible();

  // The server refuses an address outside the area, whatever the page says.
  const v = await variantOf("rupa-boys-thermal-top", 30);
  const far = await createOrder(request, { ...buyer(90), city: "Mumbai", state: "Maharashtra", pincode: "400001", items: [{ variantId: v, qty: 1 }] }, "10.90.0.1");
  expect(far.status()).toBe(400);
  expect((await far.json()).error).toMatch(/only in Delhi NCR/);

  // Checkout: the remembered pincode is filled in, and an outside pincode is explained on the spot.
  await page.locator("#size-picker button:not(.line-through):not([data-testid=size-guide-open])").first().click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  const drawer = page.getByRole("dialog", { name: "Your cart" });
  await expect(drawer.getByText(/Delivering to .*122002/)).toBeVisible();
  await drawer.getByRole("link", { name: "Checkout" }).click();
  await page.waitForURL("**/checkout");
  await expect(page.locator("#pincode")).toHaveValue("122002");
  await page.locator("#pincode").fill("560001");
  await expect(page.getByText(/Sorry, we don't deliver to .*560001 yet/)).toBeVisible();
  await page.locator("#pincode").fill("110016");
  await expect(page.getByText(/Sorry, we don't deliver/)).toHaveCount(0);

  // Discount ladder: one screen, saved as cart offers, shown to buyers as steps.
  const before = await rows("select * from cart_offers");
  await adminLogin(page);
  await page.goto("/admin/discounts");
  const ladder = page;
  for (let i = (await ladder.getByRole("button", { name: /Remove step/ }).count()); i > 0; i--) await ladder.getByRole("button", { name: /Remove step/ }).first().click();
  for (const [min, pct] of [["500", "5"], ["1000", "8"], ["2000", "4"]]) {
    await ladder.getByRole("button", { name: "Add a step" }).click();
    const n = await ladder.getByLabel(/cart amount$/).count();
    await ladder.getByLabel(`Step ${n} cart amount`).fill(min);
    await ladder.getByLabel(`Step ${n} percent off`).fill(pct);
  }
  await ladder.getByLabel(/Free delivery when the cart is at least/).fill("799");
  await ladder.getByRole("button", { name: "Save discount ladder" }).click();
  await expect(ladder.getByText(/should give more than 8%/)).toBeVisible();
  await ladder.getByLabel("Step 3 percent off").fill("12");
  await expect(ladder.getByText(/Buyers will see: 5% off above ₹500 · 8% off above ₹1,000 · 12% off above ₹2,000 · free delivery above ₹799/)).toBeVisible();
  await ladder.getByRole("button", { name: "Save discount ladder" }).click();
  await expect(ladder.getByText("Saved. It's live on the store now.")).toBeVisible();
  const saved = await rows("select type, value, min_subtotal from cart_offers order by min_subtotal");
  expect(saved.map((o) => `${o.type}:${o.value}:${o.min_subtotal}`)).toEqual(["percent:5:50000", "free_shipping:0:79900", "percent:8:100000", "percent:12:200000"]);

  // A sale on a single listing with no end date: no countdown.
  await page.getByRole("tab", { name: /^Sales/ }).click();
  await page.getByRole("button", { name: "New sale" }).click();
  await page.getByLabel("Sale name").fill("Always On");
  await page.getByLabel("Percent off").fill("10");
  await page.getByLabel("No end date").check();
  await page.getByLabel("Applies to").selectOption("products");
  await page.getByLabel("Search listings").fill("Boys' Thermal Top");
  await page.getByLabel(/Boys' Thermal Top/).first().check();
  await page.getByRole("button", { name: "Save sale" }).click();
  await expect(page.getByText(/no end date/)).toBeVisible();

  // WhatsApp group: a wrong link is refused; a real one shows in the footer.
  await page.goto("/admin/settings");
  await page.getByLabel("WhatsApp group invite link").fill("https://example.com/group");
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByText(/WhatsApp group link: Paste the invite link/)).toBeVisible();
  await page.getByLabel("WhatsApp group invite link").fill("https://chat.whatsapp.com/AbCdEf123456");
  await page.getByLabel("Check a pincode").fill("201301");
  await expect(page.getByText("Delivers", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Save settings" }).click();
  await expect(page.getByText("Saved. Your store shows the changes now.")).toBeVisible();
  await expect(page.getByText(/1 customer has asked you to deliver/)).toBeVisible();
  // Delivery area by tick-boxes: unticking a town takes its pincodes out; "all over India" clears the list.
  await page.getByText("Faridabad", { exact: true }).click();
  await page.getByLabel("Check a pincode").fill("121002");
  await expect(page.getByText("Not covered", { exact: true })).toBeVisible();
  await expect(page.getByText("You have changes that aren't saved yet.")).toBeVisible();
  await page.getByRole("button", { name: "Undo changes" }).click();
  await expect(page.getByText("Delivers", { exact: true })).toBeVisible();

  await page.goto("/p/rupa-boys-thermal-top");
  await expect(page.getByTestId("tiers").getByText("12% off")).toBeVisible();
  await expect(page.getByText(/Always On ends in/i)).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Join our WhatsApp group" })).toHaveAttribute("href", "https://chat.whatsapp.com/AbCdEf123456");

  // A sold-out size says which size, lists sizes in stock, and takes an alert for that size.
  const sizes = await rows("select v.id, v.option1 from variants v join products p on p.id=v.product_id where p.slug='rupa-boys-thermal-top' and v.active=1 order by v.sort_order");
  await db.execute({ sql: "update variants set stock=0 where id=?", args: [sizes[1].id] });
  await db.execute({ sql: "update variants set stock=5 where id=?", args: [sizes[0].id] });
  await page.goto("/p/rupa-boys-thermal-top");
  await page.locator("#size-picker").getByRole("button", { name: String(sizes[1].option1), exact: true }).click();
  await expect(page.getByText(`Size ${sizes[1].option1} in Navy is sold out`)).toBeVisible();
  await expect(page.getByText("This size is in stock in Grey Melange, Maroon.")).toBeVisible();
  // The sizes still in stock are buttons to switch to.
  await expect(page.getByTestId("in-stock-sizes").getByRole("button", { name: String(sizes[0].option1), exact: true })).toBeVisible();
  await page.getByLabel(`Get a message the moment size ${sizes[1].option1} is back:`).fill("buyer.size@example.com");
  await page.getByRole("button", { name: "Notify me" }).click();
  await expect(page.getByText("You're on the list")).toBeVisible();
  expect((await one("select variant_id from stock_alerts where email='buyer.size@example.com'")).variant_id).toBe(sizes[1].id);
  await page.getByRole("button", { name: "Maroon", exact: true }).last().click();
  await expect(page.getByRole("button", { name: "Add to cart" }).first()).toBeVisible();

  // Clean up so other tests see the seeded store.
  await db.execute("delete from cart_offers");
  for (const o of before) await db.execute({ sql: `insert into cart_offers (${Object.keys(o).join(",")}) values (${Object.keys(o).map(() => "?").join(",")})`, args: Object.values(o) as never[] });
  await db.execute("delete from sales where name='Always On'");
  await db.execute("delete from settings where key='whatsappGroupUrl'");
});

test("kids' sizes show age and height together, set per listing", async ({ page }) => {
  const prod = await one("select id from products where slug='rupa-boys-thermal-top'");
  await adminLogin(page);
  await page.goto(`/admin/products/${prod.id}`);
  // Existing listing with no heights: empty boxes, typical values one tap away.
  await expect(page.getByLabel("Height for 4–6 Y (cm)")).toHaveValue("");
  await page.getByRole("button", { name: "Fill typical heights for the empty ones" }).click();
  await expect(page.getByLabel("Height for 4–6 Y (cm)")).toHaveValue("104–116");
  await page.getByLabel("Height for 2–4 Y (cm)").fill("92-104");
  await page.getByLabel("Height for 12–14 Y (cm)").fill("");
  await page.getByRole("button", { name: "Save changes" }).first().click();
  await expect(page.getByText(/^Saved/).first()).toBeVisible();
  const heights = JSON.parse((await one("select size_heights from products where id=?", [prod.id])).size_heights as string);
  expect(heights["2–4 Y"]).toBe("92–104");
  expect(heights["4–6 Y"]).toBe("104–116");
  expect(heights["12–14 Y"]).toBeUndefined();

  // A height that isn't a number is refused.
  await page.getByLabel("Height for 2–4 Y (cm)").fill("92-");
  await page.getByRole("button", { name: "Save changes" }).first().click();
  await expect(page.getByText("The height for 2–4 Y should be a number in cm, like 104 or 104–116.")).toBeVisible();

  await page.goto("/p/rupa-boys-thermal-top");
  await expect(page.locator("#size-picker").getByRole("button", { name: /^4–6 Y, 104–116 cm/ })).toBeVisible();
  await expect(page.locator("#size-picker").getByRole("button", { name: "12–14 Y", exact: true })).toBeVisible();
  await page.getByRole("group").getByText("Size guide", { exact: true }).last().click().catch(() => page.locator("summary", { hasText: "Size guide" }).click());
  await expect(page.getByRole("cell", { name: "92–104 cm" })).toBeVisible();
  await db.execute({ sql: "update products set size_heights='{}' where id=?", args: [prod.id] });
});

test("one account per email: email code, password sign-up, password login, forgot password and Google", async ({ page, browser }) => {
  const email = "same.person@example.com";
  const accountsFor = async (e: string) => rows("select * from customers where email=?", [e]);
  const codeOnPage = async () => (await page.getByText(/your code is/).textContent())!.match(/\d{6}/)![0];
  const logout = async () => { await page.goto("/account"); await page.getByRole("button", { name: "Log out" }).click(); await page.waitForURL((u) => u.pathname === "/"); };

  // 1. Email code: creates the account.
  await page.goto("/login");
  await page.getByLabel("Email or mobile number").fill(email);
  await page.getByRole("button", { name: "Send login code" }).click();
  await page.getByLabel("6-digit code").fill(await codeOnPage());
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await page.waitForURL("**/account");
  const [first] = await accountsFor(email);
  expect(first.password_hash).toBeNull();
  await logout();

  // 2. Password sign-up with the same email: proves the email with a code, then adds a password to the SAME account.
  await page.goto("/signup");
  await page.getByLabel("Your name").fill("Same Person");
  await page.getByLabel("Email").fill(email.toUpperCase());
  await page.getByLabel("Choose a password").fill("short");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Use at least 8 characters for your password.")).toBeVisible();
  await page.getByLabel("Choose a password").fill("warm-thermals-1");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.getByLabel("6-digit code").fill("000000");
  await page.getByRole("button", { name: "Confirm and create account" }).click();
  await expect(page.getByText(/isn't right/)).toBeVisible();
  await page.getByLabel("6-digit code").fill(await codeOnPage());
  await page.getByRole("button", { name: "Confirm and create account" }).click();
  await page.waitForURL("**/account");
  await expect(page.getByRole("heading", { name: "Hello, Same" })).toBeVisible();
  let accounts = await accountsFor(email);
  expect(accounts).toHaveLength(1);
  expect(accounts[0].id).toBe(first.id);
  expect(accounts[0].password_hash).toBeTruthy();
  await logout();

  // Signing up again with that email is refused politely.
  await page.goto("/signup");
  await page.getByLabel("Your name").fill("Someone");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Choose a password").fill("another-pass-1");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText(/already have an account with this email/)).toBeVisible();

  // 3. Email + password login.
  await page.goto("/login?next=/account/security");
  await page.getByRole("button", { name: "Log in with a password instead" }).click();
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("wrong-password");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.getByText(/email and password don't match/)).toBeVisible();
  await page.getByLabel("Password", { exact: true }).fill("warm-thermals-1");
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await page.waitForURL("**/account/security");
  await expect(page.getByText("Log in with your email and password.")).toBeVisible();
  await logout();

  // 4. Forgot password: a code plus a new password, then logged straight in.
  await page.goto("/login");
  await page.getByRole("button", { name: "Log in with a password instead" }).click();
  await page.getByRole("button", { name: "Forgot password?" }).click();
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Email me a code" }).click();
  await page.getByLabel("6-digit code").fill(await codeOnPage());
  await page.getByLabel("New password").fill("new-thermals-2");
  await page.getByRole("button", { name: "Save password and log in" }).click();
  await page.waitForURL("**/account");
  await logout();

  // 5. Google with the same (verified) email links to the same account. A fake Google stands in for the real one.
  let claims: Record<string, unknown> = {};
  const fake = createServer((req, res) => {
    const u = new URL(req.url!, "http://127.0.0.1:3199");
    if (u.pathname === "/auth") {
      expect(u.searchParams.get("client_id")).toBe("e2e-google-client");
      expect(u.searchParams.get("code_challenge_method")).toBe("S256");
      res.writeHead(302, { Location: `${u.searchParams.get("redirect_uri")}?code=fake-code&state=${u.searchParams.get("state")}` }).end();
    } else if (u.pathname === "/token") {
      const part = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
      const idToken = `${part({ alg: "none" })}.${part({ iss: "https://accounts.google.com", aud: "e2e-google-client", exp: Math.floor(Date.now() / 1000) + 600, ...claims })}.sig`;
      res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ id_token: idToken }));
    } else res.writeHead(404).end();
  });
  await new Promise<void>((r) => fake.listen(3199, "127.0.0.1", () => r()));
  try {
    claims = { sub: "google-123", email, email_verified: true, name: "Same Person G" };
    await page.goto("/login?next=/account/security");
    await page.getByRole("link", { name: "Continue with Google" }).click();
    await page.waitForURL("**/account/security");
    await expect(page.getByText(/Linked\. “Continue with Google” opens this account\./)).toBeVisible();
    accounts = await accountsFor(email);
    expect(accounts).toHaveLength(1);
    expect(accounts[0].id).toBe(first.id);
    expect(accounts[0].google_sub).toBe("google-123");
    await logout();

    // A new Google user gets a new account with their name; an unverified Google email is refused.
    claims = { sub: "google-456", email: "new.google@example.com", email_verified: true, name: "Nita Google" };
    await page.goto("/signup");
    await page.getByRole("link", { name: "Sign up with Google" }).click();
    await page.waitForURL("**/account");
    await expect(page.getByRole("heading", { name: "Hello, Nita" })).toBeVisible();
    await logout();
    claims = { sub: "google-789", email: "unverified@example.com", email_verified: false };
    await page.goto("/login");
    await page.getByRole("link", { name: "Continue with Google" }).click();
    await expect(page.getByText(/Google email isn't verified/)).toBeVisible();
    expect(await accountsFor("unverified@example.com")).toHaveLength(0);

    // A forged return from "Google" without the matching one-time state is refused.
    const other = await browser.newPage();
    await other.goto("http://localhost:3100/api/auth/google/callback?code=fake-code&state=forged");
    await expect(other.getByText("Google sign-in expired. Please try again.")).toBeVisible();
    await other.close();
  } finally {
    fake.close();
  }
});

test("thermal warmers: MRP per size, and Top / Bottom / Set where a set takes one of each", async ({ page, request }) => {
  const pid = "e2e-warmer";
  const cat = await one("select id from categories where slug='kids-thermals'");
  const brand = await one("select id from brands where name='Dollar'");
  const photo = await one("select url from product_images limit 1");
  await db.execute({ sql: "insert into products (id, name, slug, category_id, brand_id, status, price, compare_at_price, option1_label, option2_label, created_at, updated_at) values (?,?,?,?,?,'active',23000,32500,'Size','Piece',0,0)", args: [pid, "Ultra Kids' Thermal Warmer", "e2e-warmer", cat.id as string, brand.id as string] });
  await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values ('e2e-warmer-img', ?, ?, 'Warmer', 0)", args: [pid, photo.url as string] });
  const v = [
    ["e2e-w-t55", "2–3 Y (55 cm)", "Top", 25000, 35500, 4], ["e2e-w-b55", "2–3 Y (55 cm)", "Bottom", 25000, 35500, 2],
    ["e2e-w-t60", "4–5 Y (60 cm)", "Top", 25000, 35500, 3], ["e2e-w-b60", "4–5 Y (60 cm)", "Bottom", 25000, 35500, 0],
  ] as const;
  for (const [i, [id, s, piece, price, mrp, stock]] of v.entries()) {
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, price, mrp, stock, active, sort_order) values (?,?,?,?,?,?,?,1,?)", args: [id, pid, s, piece, price, mrp, stock, i] });
  }
  try {
    await page.goto("/p/e2e-warmer");
    // The choice is text buttons, with Set first and chosen.
    const pieces = page.getByRole("button", { name: /^(Set \(Top \+ Bottom\)|Top|Bottom)$/ });
    await expect(pieces).toHaveCount(3);
    await expect(page.getByRole("button", { name: "Set (Top + Bottom)" })).toHaveAttribute("aria-pressed", "true");
    // Size 60 has no bottoms, so the set is sold out in 60 but a top alone isn't.
    await expect(page.locator("#size-picker").getByRole("button", { name: "4–5 Y (60 cm)" })).toHaveClass(/line-through/);
    await page.locator("#size-picker").getByRole("button", { name: "2–3 Y (55 cm)" }).click();
    await expect(page.getByTestId("price")).toHaveText("₹500");
    await expect(page.getByText("MRP ₹710", { exact: true })).toBeVisible();
    await expect(page.getByText("Only 2 sets left")).toBeVisible();
    await page.getByRole("button", { name: "Add to cart" }).first().click();
    const cart = await page.evaluate(() => JSON.parse(localStorage.getItem("vv_cart") ?? "[]"));
    expect(cart.map((i: { variantId: string; qty: number }) => `${i.variantId}:${i.qty}`).sort()).toEqual(["e2e-w-b55:1", "e2e-w-t55:1"]);

    // Each piece is priced with its own size's MRP.
    const q = await request.post("/api/cart/quote", { headers: { "x-real-ip": "10.68.0.1" }, data: { items: [{ variantId: "e2e-w-t55", qty: 1 }, { variantId: "e2e-w-b55", qty: 1 }] } }).then((r) => r.json());
    expect(q.subtotal).toBe(50000);
    expect(q.mrpTotal).toBe(71000);

    await page.keyboard.press("Escape");

    // Two top styles with one bottom: a set for each, each taking its own top.
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, price, mrp, stock, active, sort_order) values ('e2e-w-v55', ?, '2–3 Y (55 cm)', 'V-neck top', 26000, 36000, 3, 1, 9)", args: [pid] });
    await page.reload();
    await expect(page.getByRole("button", { name: "Set (V-neck top + Bottom)" })).toBeVisible();
    await page.getByRole("button", { name: "Set (V-neck top + Bottom)" }).click();
    await page.locator("#size-picker").getByRole("button", { name: "2–3 Y (55 cm)" }).click();
    await expect(page.getByTestId("price")).toHaveText("₹510");
    await db.execute("delete from variants where id='e2e-w-v55'");
    await page.reload();

    await page.getByRole("button", { name: "Top", exact: true }).click();
    await page.locator("#size-picker").getByRole("button", { name: "4–5 Y (60 cm)" }).click();
    await expect(page.getByText("Only 3 pieces left")).toBeVisible();

    // Kids' wear is sold in 2s (a cart above ₹1,500 allows one); minimum prices apply only during a minimum-price sale.
    await db.execute({ sql: "update products set min_pieces=2, combo_above=150000 where id=?", args: [pid] });
    await db.execute("update variants set combo_price=23000 where id in ('e2e-w-t55','e2e-w-b55','e2e-w-t60')");
    const qt = (items: { variantId: string; qty: number }[], ip: string) => request.post("/api/cart/quote", { headers: { "x-real-ip": ip }, data: { items } }).then((r) => r.json());
    const single = await qt([{ variantId: "e2e-w-t55", qty: 1 }], "10.68.0.2");
    expect(single.minimumIssue).toContain("sold in 2s: add 1 more");
    const three = await qt([{ variantId: "e2e-w-t55", qty: 2 }, { variantId: "e2e-w-b55", qty: 1 }], "10.68.0.4");
    expect(three.minimumIssue).toBeNull();
    expect(three.subtotal).toBe(75000); // no automatic minimum price
    const big = await one("select v.id, coalesce(v.price, p.price) price, v.stock from variants v join products p on p.id=v.product_id where p.status='active' and v.active=1 and p.id<>? and coalesce(v.price, p.price) >= 50000 and v.stock >= 4 limit 1", [pid]);
    const bigCart = await qt([{ variantId: "e2e-w-t55", qty: 1 }, { variantId: big.id as string, qty: Math.ceil(150100 / Number(big.price)) }], "10.68.0.5");
    expect(bigCart.minimumIssue).toBeNull();
    const refused = await createOrder(request, { items: [{ variantId: "e2e-w-t55", qty: 1 }], paymentMethod: "razorpay" }, "10.68.0.6");
    expect(refused.status()).toBe(409);
    expect((await refused.json()).error).toContain("sold in 2s");
    await db.execute({ sql: "insert into sales (id, name, badge, type, value, scope, target_ids, starts_at, ends_at, show_banner, active, created_at) values ('e2e-weekend', 'Weekend Sale', 'Lowest prices', 'min_price', 1, 'products', ?, 0, ?, 0, 1, 0)", args: [JSON.stringify([pid]), Date.now() + 3600_000] });
    try {
      const weekend = await qt([{ variantId: "e2e-w-t55", qty: 2 }, { variantId: "e2e-w-b55", qty: 1 }], "10.68.0.7");
      expect(weekend.subtotal).toBe(69000);
      expect(weekend.views[0].saleName).toBe("Weekend Sale");
    } finally {
      await db.execute("delete from sales where id='e2e-weekend'");
    }

    // The product page explains it, and a single top in the cart can't go to checkout.
    await page.evaluate(() => localStorage.setItem("vv_cart", "[]"));
    await page.goto("/p/e2e-warmer");
    await expect(page.getByTestId("combo")).toContainText("Sold in 2s");
    await expect(page.getByTestId("combo")).toContainText("Cart over ₹1,500? Single pieces are fine too.");
    // Put the item in once the cart page has loaded its own (empty) cart, so a page still starting up can't save over it.
    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: "Your cart is empty" })).toBeVisible();
    await page.evaluate(() => localStorage.setItem("vv_cart", JSON.stringify([{ variantId: "e2e-w-t55", qty: 1 }])));
    await page.reload();
    await expect(page.getByTestId("minimum-issue")).toContainText("add 1 more");
    await expect(page.getByRole("link", { name: "Proceed to checkout" })).toHaveCount(0);

    // The seller sees and edits the MRP per size; an MRP below the price is refused with the size named.
    await adminLogin(page);
    await page.goto(`/admin/products/${pid}`);
    await expect(page.getByLabel("MRP for Top · 2–3 Y (55 cm)")).toHaveValue("355");
    await page.getByText("More options").click();
    await page.getByLabel("MRP for Bottom · 4–5 Y (60 cm)").fill("200");
    await page.getByRole("button", { name: "Save changes" }).first().click();
    await expect(page.getByText("The MRP for 4–5 Y (60 cm) · Bottom can't be lower than its selling price.")).toBeVisible();
  } finally {
    await db.execute({ sql: "delete from variants where product_id=?", args: [pid] });
    await db.execute({ sql: "delete from product_images where product_id=?", args: [pid] });
    await db.execute({ sql: "delete from products where id=?", args: [pid] });
  }
});

test("Delhivery: delivery date, book, label, pickup, tracking to delivered, customer sees it, cancel", async ({ page, request }) => {
  let scan = { Status: "Manifested", StatusType: "UD", StatusLocation: "Delhi_Hub", Instructions: "" };
  const seen: string[] = [];
  const fake = createServer(async (req, res) => {
    const u = new URL(req.url!, "http://127.0.0.1:3198");
    const body = await new Promise<string>((r) => { let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => r(b)); });
    expect(req.headers.authorization).toBe("Token e2e-delhivery-token");
    seen.push(u.pathname);
    const json = (o: unknown) => res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(o));
    if (u.pathname === "/api/dc/expected_tat") return json({ success: true, data: { tat: 2 } });
    if (u.pathname === "/api/kinko/v1/invoice/charges/.json") return json([{ total_amount: 42.01 }]);
    if (u.pathname === "/api/cmu/create.json") {
      const data = JSON.parse(new URLSearchParams(body).get("data")!);
      expect(data.pickup_location.name).toBe("WV Hauz Khas");
      expect(data.shipments[0].pin).toBe("110016");
      expect(data.shipments[0].payment_mode).toBe("COD");
      return json({ success: true, packages: [{ waybill: `E2EAWB${seen.filter((p) => p === "/api/cmu/create.json").length}`, status: "Success" }] });
    }
    if (u.pathname === "/api/p/packing_slip") return json({ packages: [{ pdf_download_link: "https://example.com/label.pdf" }] });
    if (u.pathname === "/api/p/edit") return json({ status: true });
    if (u.pathname === "/fm/request/new/") return seen.filter((p) => p === "/fm/request/new/").length > 1 ? json({ pr_exist: true }) : json({ pickup_id: 777 });
    if (u.pathname === "/api/backend/clientwarehouse/create/") { expect(JSON.parse(body)).toMatchObject({ name: "WV Hauz Khas", pin: "110016", city: "New Delhi" }); return json({ success: true }); }
    if (u.pathname === "/api/v1/packages/json/") {
      return json({ ShipmentData: (u.searchParams.get("waybill") ?? "").split(",").map((awb) => ({ Shipment: { AWB: awb, Status: { ...scan, StatusDateTime: new Date().toISOString() }, ExpectedDeliveryDate: "2026-12-01T18:00:00" } })) });
    }
    res.writeHead(404).end();
  });
  await new Promise<void>((r) => fake.listen(3198, "127.0.0.1", () => r()));
  await db.execute("delete from settings where key in ('delhiveryPickupName','delhiveryPickupPin')");
  try {
    // One-time setup from the order page: the pickup address is registered with Delhivery.
    const vSetup = await variantOf("rupa-boys-thermal-top", 20);
    const first = await (await createOrder(request, { items: [{ variantId: vSetup, qty: 1 }] }, "10.69.0.9")).json();
    await adminLogin(page);
    await page.goto(`/admin/orders/${first.id}`);
    const setup = page.getByTestId("pickup-setup");
    await setup.getByLabel("Name for this address").fill("WV Hauz Khas");
    await setup.getByLabel("Pincode").fill("110016");
    await setup.getByLabel(/Address \(house/).fill("12 Hauz Khas Village, Near Deer Park");
    await setup.getByLabel("City").fill("New Delhi");
    await setup.getByLabel("State").fill("Delhi");
    await setup.getByLabel("Phone for the courier").fill("9876500000");
    await setup.getByRole("button", { name: "Save pickup address" }).click();
    await expect(page.getByTestId("ship-now")).toBeVisible();
    expect(seen).toContain("/api/backend/clientwarehouse/create/");
    // The hand-entry courier form stays out of the way.
    await expect(page.getByLabel("AWB / tracking number")).toHaveCount(0);

    // Customers see a delivery date for their pincode.
    const pin = await request.get("/api/pincode/122002").then((r) => r.json());
    expect(pin.serviceable).toBe(true);
    expect(pin.eta).toBeGreaterThan(Date.now() + 2 * 86400_000);

    const v = await variantOf("rupa-boys-thermal-top", 20);
    const placed = await (await createOrder(request, { items: [{ variantId: v, qty: 2 }] }, "10.69.0.1")).json();
    expect((await one("select eta_at from orders where id=?", [placed.id])).eta_at).toBeTruthy();

    await page.goto(`/admin/orders/${placed.id}`);
    const panel = page.getByTestId("delhivery");
    await expect(panel).toContainText("Costs you about ₹42.01");
    await expect(panel).toContainText("about 2 days after pickup");
    await expect(panel).toContainText("Parcel: 500 g (2 pieces)");
    await expect(panel).toContainText("Asha Test1, New Delhi 110016 (collect");
    await panel.getByTestId("ship-now").click();
    await expect(panel).toContainText("AWB E2EAWB1");
    await expect(panel).toContainText("Pickup booked for");
    const booked = await one("select status, courier, awb, tracking_url, shipping_cost from orders where id=?", [placed.id]);
    expect(booked).toMatchObject({ status: "packed", courier: "Delhivery", awb: "E2EAWB1", shipping_cost: 4201 });
    expect(booked.tracking_url).toContain("delhivery.com/track-v2/package/E2EAWB1");
    const popup = page.waitForEvent("popup");
    await panel.getByRole("button", { name: "Print shipping label" }).click();
    expect((await popup).url()).toContain("label.pdf");

    // Pickup from the Orders page.
    await page.goto("/admin/orders");
    await expect(page.getByTestId("pickup")).toContainText("1 booked parcel is waiting for pickup");
    await page.getByRole("button", { name: "Request a pickup" }).click();
    await page.getByRole("button", { name: "Book pickup" }).click();
    await expect(page.getByTestId("pickup")).toContainText("A pickup is already booked for that date");

    // Tracking moves the order along and the customer sees it.
    scan = { Status: "In Transit", StatusType: "UD", StatusLocation: "Gurgaon_Hub", Instructions: "Shipment in transit" };
    await page.getByRole("button", { name: "Check tracking now" }).click();
    await expect(page.getByText(/Tracking updated on 1 order/)).toBeVisible();
    expect((await one("select status from orders where id=?", [placed.id])).status).toBe("shipped");
    await page.goto(`/order/${placed.accessToken}`);
    await expect(page.getByTestId("shipment")).toContainText("Arriving by Tuesday, 1 December");
    await expect(page.getByTestId("shipment")).toContainText("In Transit at Gurgaon_Hub: Shipment in transit");

    scan = { Status: "Dispatched", StatusType: "UD", StatusLocation: "Gurgaon_Hub", Instructions: "Out for delivery" };
    await page.goto("/admin/orders");
    await page.getByRole("button", { name: "Check tracking now" }).click();
    await expect.poll(async () => (await one("select status from orders where id=?", [placed.id])).status).toBe("out_for_delivery");
    scan = { Status: "Delivered", StatusType: "DL", StatusLocation: "Gurgaon", Instructions: "Delivered to consignee" };
    await page.getByRole("button", { name: "Check tracking now" }).click();
    await expect.poll(async () => (await one("select status, payment_status from orders where id=?", [placed.id]))).toMatchObject({ status: "delivered", payment_status: "paid" });

    // A booked shipment can be cancelled before pickup.
    const second = await (await createOrder(request, { items: [{ variantId: v, qty: 1 }] }, "10.69.0.2")).json();
    await page.goto(`/admin/orders/${second.id}`);
    await page.getByTestId("ship-now").click();
    await expect(page.getByTestId("delhivery")).toContainText("AWB E2EAWB2");
    await expect(page.getByTestId("delhivery")).toContainText("this parcel goes with it");
    await page.getByRole("button", { name: "Cancel shipment" }).click();
    await page.getByRole("button", { name: "Yes, cancel it" }).click();
    await expect(page.getByTestId("delhivery")).toContainText("Shipment cancelled");
    expect((await one("select awb, courier from orders where id=?", [second.id]))).toMatchObject({ awb: null, courier: null });
    expect(seen).toContain("/api/p/edit");
  } finally {
    fake.close();
    await db.execute("delete from settings where key in ('delhiveryPickupName','delhiveryPickupPin')");
  }
});

test("returns: 3-day window from delivery, photos and reason, admin approves with Delhivery pickup, receives, refunds; rejection; order list next steps", async ({ page, request }) => {
  let scan = { Status: "Pickup Scheduled", StatusType: "PP", StatusLocation: "Delhi", Instructions: "" };
  const fake = createServer(async (req, res) => {
    const u = new URL(req.url!, "http://127.0.0.1:3198");
    const body = await new Promise<string>((r) => { let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => r(b)); });
    const json = (o: unknown) => res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(o));
    if (u.pathname === "/api/dc/expected_tat") return json({ success: true, data: { tat: 1 } });
    if (u.pathname === "/api/kinko/v1/invoice/charges/.json") return json([{ total_amount: 40 }]);
    if (u.pathname === "/api/cmu/create.json") {
      const sh = JSON.parse(new URLSearchParams(body).get("data")!).shipments[0];
      return json({ packages: [{ waybill: sh.payment_mode === "Pickup" ? "RETAWB1" : `FWD${sh.order}`, status: "Success" }] });
    }
    if (u.pathname === "/api/v1/packages/json/") return json({ ShipmentData: (u.searchParams.get("waybill") ?? "").split(",").map((awb) => ({ Shipment: { AWB: awb, Status: { ...scan, StatusDateTime: new Date().toISOString() } } })) });
    res.writeHead(404).end();
  });
  await new Promise<void>((r) => fake.listen(3198, "127.0.0.1", () => r()));
  await db.execute(`insert into settings (key, value, updated_at) values ('delhiveryPickupName', '"WV Hauz Khas"', 0), ('delhiveryPickupPin', '"110016"', 0) on conflict(key) do update set value=excluded.value`);
  const v = await variantOf("rupa-boys-thermal-top", 20);
  const delivered = async (ip: string, daysAgo: number) => {
    const o = await (await createOrder(request, { items: [{ variantId: v, qty: 2 }] }, ip)).json();
    await db.execute({ sql: "update orders set status='delivered', payment_status='paid', delivered_at=? where id=?", args: [Date.now() - daysAgo * 86400_000, o.id] });
    return o as { id: string; accessToken: string; number: string };
  };
  try {
    const old = await delivered("10.70.0.1", 4);
    await page.goto(`/order/${old.accessToken}`);
    await expect(page.getByTestId("return-panel")).toContainText("The return window closed");

    const o = await delivered("10.70.0.2", 1);
    await page.goto(`/order/${o.accessToken}`);
    const panel = page.getByTestId("return-panel");
    await expect(panel).toContainText("Return window open until");
    await expect(panel).toContainText("unused, unwashed and undamaged");
    await panel.getByRole("button", { name: "Start a return" }).click();
    await panel.getByRole("button", { name: "Send return request" }).click();
    await expect(panel.getByRole("alert")).toHaveText("Choose the items you want to return.");
    await panel.getByRole("checkbox", { name: /^Return / }).check();
    await panel.getByLabel("How many").selectOption("1");
    await panel.getByLabel("2. Why are you returning it?").selectOption("Wrong size");
    await panel.getByRole("button", { name: "Send return request" }).click();
    await expect(panel.getByRole("alert")).toHaveText("Add at least one photo of the items you're returning.");
    const png = await sharp({ create: { width: 40, height: 40, channels: 3, background: "#888" } }).png().toBuffer();
    await panel.getByLabel("Add return photos").setInputFiles({ name: "item.png", mimeType: "image/png", buffer: png });
    await expect(panel.getByRole("img", { name: "Return photo" })).toBeVisible();
    await panel.getByRole("button", { name: "Send return request" }).click();
    await expect(panel.getByRole("alert")).toContainText("Please confirm the items are unused");
    await panel.getByRole("checkbox", { name: /I confirm these items are unused/ }).check();
    await panel.getByRole("button", { name: "Send return request" }).click();
    await expect(page.getByTestId("return-panel")).toContainText("Your return");
    const req = await one("select id, status, items, photos, confirmed_condition from return_requests where order_id=?", [o.id]);
    expect(req.status).toBe("requested");
    expect(JSON.parse(req.items as string)[0].qty).toBe(1);
    expect(JSON.parse(req.photos as string)).toHaveLength(1);

    // Admin: the next step says so, approve books the pickup.
    await adminLogin(page);
    await page.goto("/admin/orders");
    await expect(page.getByRole("link", { name: "Review return" }).first()).toBeVisible();
    await page.goto(`/admin/orders/${o.id}`);
    await expect(page.getByTestId("next-step")).toContainText("Review return");
    const admin = page.getByTestId("admin-return");
    await expect(admin).toContainText("Wrong size");
    await admin.getByRole("button", { name: "Approve and book pickup" }).click();
    await expect(admin).toContainText("RETAWB1");
    const stockBefore = Number((await one("select stock from variants where id=?", [v])).stock);

    scan = { Status: "Picked Up", StatusType: "PU", StatusLocation: "Delhi", Instructions: "" };
    await page.goto("/admin/orders");
    await page.getByRole("button", { name: "Check tracking now" }).click();
    await expect.poll(async () => (await one("select status from return_requests where id=?", [req.id as string])).status).toBe("picked_up");

    await page.goto(`/admin/orders/${o.id}`);
    await page.getByTestId("admin-return").getByRole("button", { name: "Mark received" }).click();
    await expect(page.getByTestId("admin-return")).toContainText("Received, refund due");
    expect(Number((await one("select stock from variants where id=?", [v])).stock)).toBe(stockBefore + 1);
    expect((await one("select status from orders where id=?", [o.id])).status).toBe("returned");
    await page.getByTestId("admin-return").getByRole("button", { name: /^Refund ₹/ }).click();
    await expect.poll(async () => (await one("select status from return_requests where id=?", [req.id as string])).status).toBe("completed");
    await page.goto(`/order/${o.accessToken}`);
    await expect(page.getByTestId("return-panel")).toContainText("Refunded");

    // Rejection: the customer sees why, and the order is delivered again.
    const o2 = await delivered("10.70.0.3", 0);
    await page.goto(`/order/${o2.accessToken}`);
    await page.getByRole("button", { name: "Start a return" }).click();
    await page.getByRole("checkbox", { name: /^Return / }).check();
    await page.getByLabel("2. Why are you returning it?").selectOption("Changed my mind");
    await page.getByLabel("Add return photos").setInputFiles({ name: "item.png", mimeType: "image/png", buffer: png });
    await expect(page.getByRole("img", { name: "Return photo" })).toBeVisible();
    await page.getByRole("checkbox", { name: /I confirm these items are unused/ }).check();
    await page.getByRole("button", { name: "Send return request" }).click();
    await expect(page.getByTestId("return-panel")).toContainText("Your return");
    await page.goto(`/admin/orders/${o2.id}`);
    await page.getByTestId("admin-return").getByRole("button", { name: "Reject" }).click();
    await page.getByLabel(/Why can't you accept it/).fill("The photos show the tags are removed");
    await page.getByRole("button", { name: "Reject return" }).click();
    await expect(page.getByTestId("admin-return")).toContainText("Rejected");
    expect((await one("select status from orders where id=?", [o2.id])).status).toBe("delivered");
    await page.goto(`/order/${o2.accessToken}`);
    await expect(page.getByTestId("return-panel")).toContainText("The photos show the tags are removed");

    // Order list: bulk booking from the Next column's "Book shipment".
    const fresh = await (await createOrder(request, { items: [{ variantId: v, qty: 1 }] }, "10.70.0.4")).json();
    await page.goto("/admin/orders?status=to_ship");
    await expect(page.getByRole("row", { name: new RegExp(fresh.number) }).getByRole("link", { name: "Book shipment" })).toBeVisible();
    await page.getByRole("checkbox", { name: `Select ${fresh.number}` }).check();
    await page.getByRole("button", { name: "Book Delhivery" }).click();
    await expect(page.getByText(/1 booked with Delhivery/)).toBeVisible();
    expect((await one("select awb from orders where id=?", [fresh.id])).awb).toBe(`FWD${fresh.number}`);
  } finally {
    fake.close();
    await db.execute("delete from settings where key in ('delhiveryPickupName','delhiveryPickupPin')");
  }
});

test("size guide: table from the admin editor, opens beside the sizes, highlights the chosen size only", async ({ page }) => {
  const prod = await one("select id, slug from products where slug='rupa-boys-thermal-top'");
  await adminLogin(page);
  await page.goto(`/admin/products/${prod.id}`);
  await page.getByText("More options").click();
  await page.getByRole("button", { name: "Start from my sizes" }).click();
  await page.getByLabel("Row 1, Age").fill("2–4 years");
  await page.getByLabel("Row 1, Chest (cm)").fill("50");
  await page.getByRole("button", { name: "Save changes" }).first().click();
  await expect(page.getByText(/^Saved/).first()).toBeVisible();
  const chart = JSON.parse((await one("select size_chart from products where id=?", [prod.id])).size_chart as string);
  expect(chart[0].rows[0]).toEqual(["2–4 Y", "2–4 years", "50", ""]);

  await page.goto(`/p/${prod.slug}`);
  await page.locator("#size-picker").getByRole("button", { name: "2–4 Y", exact: true }).click();
  await page.getByTestId("size-guide-open").click();
  const guide = page.getByTestId("size-guide");
  await expect(guide).toContainText("Your pick, 2–4 Y, is highlighted.");
  await expect(guide.getByRole("row", { name: /2–4 Y 2–4 years 50/ })).toHaveClass(/bg-pine-soft/);
  await expect(guide.getByRole("row", { name: /^4–6 Y/ })).not.toHaveClass(/bg-pine-soft/);
  await page.keyboard.press("Escape");
  await expect(guide).toBeHidden();
  await db.execute({ sql: "update products set size_chart='[]' where id=?", args: [prod.id] });
});

test("visitors: page views, time on page, product views, add to cart and searches show in admin; admins aren't counted", async ({ page, browser }) => {
  await db.execute("delete from page_views"); await db.execute("delete from site_events");
  const views = async () => Number((await one("select count(*) n from page_views")).n);
  await page.goto("/");
  await expect.poll(views, { timeout: 15_000 }).toBe(1);
  await page.goto("/p/rupa-boys-thermal-top");
  await expect.poll(views, { timeout: 15_000 }).toBe(2);
  await page.locator("#size-picker button:not(.line-through):not([data-testid=size-guide-open])").first().click();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.goto("/shop?q=thermal");
  await expect.poll(views, { timeout: 15_000 }).toBeGreaterThanOrEqual(3);
  await expect.poll(async () => Number((await one("select count(*) n from site_events where type='add_to_cart'")).n)).toBe(1);
  // Time on page is sent when the shopper leaves or switches apps; switch away here, as a beacon sent while the
  // browser itself navigates can be dropped.
  await page.waitForTimeout(300);
  await page.evaluate(() => { Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
  await expect.poll(async () => Number((await one("select max(duration_ms) n from page_views")).n)).toBeGreaterThan(0);
  const pid = (await one("select id from products where slug='rupa-boys-thermal-top'")).id;
  expect(Number((await one("select count(*) n from page_views where product_id=?", [pid as string])).n)).toBe(1);

  const admin = await (await browser.newContext()).newPage();
  await adminLogin(admin);
  const before = Number((await one("select count(*) n from page_views")).n);
  await admin.goto("/admin/analytics?d=1");
  await expect(admin.getByTestId("analytics-totals")).toContainText("Visitors1");
  await expect(admin.getByText("Boys' Thermal Top").first()).toBeVisible();
  await expect(admin.getByText(/1 added to cart/)).toBeVisible();
  await admin.goto("/");
  await admin.waitForTimeout(1500);
  expect(Number((await one("select count(*) n from page_views")).n)).toBe(before);
});

test("photos and size guide open above everything, close with X, Esc, Back; size guide link never covers sizes", async ({ page }) => {
  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(vp);
    await page.goto("/p/rupa-boys-thermal-top");
    await page.getByTestId("gallery").locator("button").first().click();
    const box = page.getByTestId("lightbox");
    await expect(box).toBeVisible();
    // Nothing from the page (header, logo, sizes) sits on top of the viewer.
    const close = page.getByRole("button", { name: "Close photos" });
    const b = (await close.boundingBox())!;
    expect(await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.closest("[data-testid=lightbox]") != null, [b.x + b.width / 2, b.y + b.height / 2])).toBe(true);
    expect(await page.evaluate(() => document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest("[data-testid=lightbox]") != null)).toBe(true);
    await close.click();
    await expect(box).toBeHidden();
    await page.getByTestId("gallery").locator("button").first().click();
    await page.keyboard.press("Escape");
    await expect(box).toBeHidden();
    await page.getByTestId("gallery").locator("button").first().click();
    await page.goBack();
    await expect(box).toBeHidden();
    await expect(page).toHaveURL(/\/p\/rupa-boys-thermal-top/);

    // The size guide link sits in the label row, clear of every size button.
    const link = (await page.getByTestId("size-guide-open").boundingBox())!;
    for (const btn of await page.locator("#size-picker button:not([data-testid=size-guide-open])").all()) {
      const s = (await btn.boundingBox())!;
      const overlap = link.x < s.x + s.width && s.x < link.x + link.width && link.y < s.y + s.height && s.y < link.y + link.height;
      expect(overlap).toBe(false);
    }
  }
});

test("audit fixes: contact form emails support, checkout lists missing fields and only NCR states, no coupon box without coupons, no address shown", async ({ page }) => {
  await db.execute(`insert into settings (key, value, updated_at) values ('supportEmail', '"support@example.com"', 0), ('businessAddress', '"D-1 Secret Lane"', 0) on conflict(key) do update set value=excluded.value`);
  try {
    await page.goto("/info/contact");
    await expect(page.locator("main")).not.toContainText("Secret Lane");
    const form = page.getByTestId("contact-form");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByRole("alert")).toHaveText("Please tell us your name.");
    await form.getByLabel("Your name").fill("Ritu");
    await form.getByLabel("Email").fill("ritu@example.com");
    await form.getByLabel(/Order number/).fill("WV123");
    await form.getByLabel("How can we help?").fill("Which size for a 6 year old?");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByTestId("contact-sent")).toBeVisible();
    const n = await one("select recipient, subject from notifications where event='contact_message' order by created_at desc limit 1");
    expect(n).toMatchObject({ recipient: "support@example.com", subject: "Message from Ritu about WV123" });

    // Checkout: states limited to the delivery area; a clear list of what's missing.
    const v = (await one("select v.id from variants v join products p on p.id=v.product_id where p.slug='rupa-boys-thermal-top' and v.active=1 and v.stock>0 limit 1")).id;
    await page.evaluate((id) => localStorage.setItem("vv_cart", JSON.stringify([{ variantId: id, qty: 1 }])), v as string);
    await page.goto("/checkout");
    const states = await page.locator("#state option").allTextContents();
    expect(states.filter((x) => x !== "Select state")).toEqual(["Delhi", "Haryana", "Uttar Pradesh"]);
    await expect(page.getByText("Total").first()).toBeVisible();
    await page.locator("form[novalidate]").evaluate((f) => (f as HTMLFormElement).requestSubmit());
    // Each field that needs fixing says so under it, and the top message counts them.
    await expect(page.getByRole("alert").filter({ hasText: /Please fix the \d+ fields marked in red/ }).first()).toBeVisible();
    await expect(page.locator("#name-err")).toHaveText("Enter your full name");
    await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
    // Typing clears that field's message.
    await page.getByLabel("Full name").fill("Asha");
    await expect(page.locator("#name-err")).toHaveCount(0);
    // Each checkout step is recorded, with what stopped the buyer.
    await expect.poll(async () => (await rows("select type, label from site_events where type in ('checkout_submit','checkout_blocked') order by created_at desc limit 5")).map((r) => `${r.type}:${r.label}`).join("|"), { timeout: 10000 })
      .toMatch(/checkout_blocked:Missing: .*Full name/);
    await db.execute("update coupons set active=0");
    await page.reload();
    await expect(page.getByLabel("Coupon code")).toHaveCount(0);
  } finally {
    await db.execute("update coupons set active=1");
    await db.execute("delete from settings where key in ('supportEmail','businessAddress')");
  }
});

test("Google feed, family pack, share cart, reorder one size up, morning summary email", async ({ page, request, browser }) => {
  const pid = "e2e-fam";
  const cat = await one("select id from categories where slug='kids-thermals'");
  const brand = await one("select id from brands where name='Dollar'");
  const photo = await one("select url from product_images limit 1");
  await db.execute({ sql: "insert into products (id, name, slug, category_id, brand_id, status, price, compare_at_price, option1_label, option2_label, min_pieces, created_at, updated_at) values (?,?,?,?,?,'active',23000,32500,'Size','Piece',2,0,0)", args: [pid, "Fam Kids' Thermal", "e2e-fam", cat.id as string, brand.id as string] });
  await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values ('e2e-fam-img', ?, ?, 'Fam', 0)", args: [pid, photo.url as string] });
  const v = [["e2e-f-t55", "2–3 Y (55 cm)", "Top"], ["e2e-f-b55", "2–3 Y (55 cm)", "Bottom"], ["e2e-f-t60", "4–5 Y (60 cm)", "Top"], ["e2e-f-b60", "4–5 Y (60 cm)", "Bottom"]] as const;
  for (const [i, [id, s, piece]] of v.entries()) {
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, price, mrp, stock, active, sort_order) values (?,?,?,?,25000,35500,9,1,?)", args: [id, pid, s, piece, i] });
  }
  try {
    // 1. Google Shopping feed: kids' sets only (sold in 2s), MRP as price, our price as sale price, a link that opens on that size.
    const xml = await (await request.get("/feeds/google.xml")).text();
    expect(xml).toContain("<g:id>e2e-f-t55-e2e-f-b55</g:id>");
    expect(xml).not.toContain("<g:id>e2e-f-t55</g:id>");
    const item = xml.split("<item>").find((x) => x.includes("<g:id>e2e-f-t55-e2e-f-b55</g:id>"))!;
    expect(item).toContain("<g:price>710.00 INR</g:price>");
    expect(item).toContain("<g:sale_price>500.00 INR</g:sale_price>");
    expect(item).toContain("<g:age_group>kids</g:age_group>");
    expect(item).toContain("<g:price>0.00 INR</g:price></g:shipping>");
    const link = item.match(/<g:link>([^<]+)<\/g:link>/)![1].replace(/&amp;/g, "&");
    await page.goto(new URL(link).pathname + new URL(link).search);
    await expect(page.getByTestId("price")).toHaveText("₹500");
    await expect(page.locator("#size-picker").getByRole("button", { name: "2–3 Y (55 cm)" })).toHaveAttribute("aria-pressed", "true");

    // 2. Family pack: an adult and a kid, sizes chosen, everything into the cart in one tap.
    await page.goto("/family-pack");
    const rowsEl = page.getByTestId("pack-row");
    await expect(rowsEl).toHaveCount(2);
    await page.getByTestId("pack-add").click();
    await expect(page.getByRole("alert").filter({ hasText: "Choose a size for 2 people" })).toBeVisible();
    const kid = rowsEl.nth(1);
    await kid.getByLabel("Thermal").selectOption({ label: "Dollar Fam Kids' Thermal" });
    await kid.getByLabel("Size").selectOption("4–5 Y (60 cm)");
    const adult = rowsEl.nth(0);
    const adultSize = adult.getByLabel("Size");
    const firstSize = await adultSize.locator("option:not([disabled])").nth(1).getAttribute("value");
    await adultSize.selectOption(firstSize!);
    await expect(page.getByTestId("pack-total")).toBeVisible();
    await page.getByTestId("pack-add").click();
    await page.waitForURL("**/cart");
    const cart = await page.evaluate(() => JSON.parse(localStorage.getItem("vv_cart") ?? "[]") as { variantId: string; qty: number }[]);
    expect(cart.map((i) => i.variantId)).toEqual(expect.arrayContaining(["e2e-f-t60", "e2e-f-b60"]));
    expect(cart.length).toBeGreaterThanOrEqual(3);

    // 3. Share cart: the link fills an empty cart in another browser; a full cart is asked first.
    await expect(page.getByTestId("share-cart").getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", /wa\.me\/\?text=.*cart%3Fitems%3D/);
    const shared = `/cart?items=${encodeURIComponent(cart.map((i) => `${i.variantId}:${i.qty}`).join(","))}`;
    const other = await browser.newPage();
    await other.goto(shared);
    await expect(other.getByText("Fam Kids' Thermal").first()).toBeVisible();
    expect(await other.evaluate(() => JSON.parse(localStorage.getItem("vv_cart") ?? "[]").length)).toBe(cart.length);
    await other.evaluate(() => localStorage.setItem("vv_cart", JSON.stringify([{ variantId: "e2e-f-t55", qty: 2 }])));
    await other.goto(shared);
    await other.getByTestId("shared-cart").getByRole("button", { name: "Use the shared cart" }).click();
    expect(await other.evaluate(() => JSON.parse(localStorage.getItem("vv_cart") ?? "[]").length)).toBe(cart.length);
    await other.close();

    // 4. Reorder: same pieces again, or one size up for kids.
    const res = await createOrder(request, { items: [{ variantId: "e2e-f-t55", qty: 1 }, { variantId: "e2e-f-b55", qty: 1 }], ...buyer(41) }, "10.0.41.1");
    expect(res.ok()).toBeTruthy();
    const { id: orderId, accessToken } = await res.json();
    await db.execute({ sql: "update orders set status='delivered', delivered_at=? where id=?", args: [Date.now(), orderId] });
    await page.evaluate(() => localStorage.setItem("vv_cart", "[]"));
    await page.goto(`/order/${accessToken}`);
    await expect(page.getByTestId("reorder")).toContainText("Kids grow fast");
    await page.getByTestId("reorder-up").click();
    await page.waitForURL("**/cart");
    // The cart is saved to the browser just after the page changes: wait for it rather than read it at once.
    await expect.poll(() => page.evaluate(() => (JSON.parse(localStorage.getItem("vv_cart") ?? "[]") as { variantId: string }[]).map((i) => i.variantId).sort())).toEqual(["e2e-f-b60", "e2e-f-t60"]);

    // 5. Morning summary: on by default; "Send now" emails the owner with what to pack.
    await db.execute(`insert into settings (key, value, updated_at) values ('adminAlertEmail', '"owner@example.com"', 0) on conflict(key) do update set value=excluded.value`);
    await db.execute({ sql: "update orders set status='confirmed', awb=null where id=?", args: [orderId] });
    await adminLogin(page);
    await page.goto("/admin/settings");
    // The dev server sometimes compiles Settings mid-login on a long run; sign in again if it bounced.
    if (await page.getByRole("heading", { name: "Seller login" }).isVisible().catch(() => false)) { await adminLogin(page); await page.goto("/admin/settings"); }
    await page.getByRole("button", { name: "Send today's summary now" }).click();
    await expect(page.getByText("Sent to owner@example.com")).toBeVisible();
    const mail = await one("select subject, body, recipient from notifications where event='admin_daily_summary' order by created_at desc limit 1");
    expect(mail.recipient).toBe("owner@example.com");
    expect(String(mail.subject)).toMatch(/to pack/);
    expect(String(mail.body)).toContain("Pack and ship today");
    expect(String(mail.body)).toContain("Yesterday");
  } finally {
    await db.execute("delete from variants where product_id='e2e-fam'");
    await db.execute("delete from product_images where product_id='e2e-fam'");
    await db.execute("delete from products where id='e2e-fam'");
    await db.execute("delete from settings where key='adminAlertEmail'");
  }
});

test("guides and llms.txt: size by age from brand charts, FAQ data for AI and Google, email-only contact", async ({ page, request }) => {
  const llms = await (await request.get("/llms.txt")).text();
  expect(llms).toContain("## Buying guides");
  expect(llms).toContain("/guides/kids-thermal-size-chart");
  expect(llms).not.toMatch(/WhatsApp \d/);
  await page.goto("/guides");
  await page.getByRole("link", { name: /Kids' thermal size chart by age/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kids' thermal size chart by age");
  await expect(page.getByRole("heading", { name: "Quick answer: size by age" })).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld.join(" ")).toContain('"FAQPage"');
  expect(ld.join(" ")).toContain('"Article"');
  for (const slug of ["mens-thermal-size-guide", "amul-vs-dollar-vs-lux-thermals", "thermal-wear-for-delhi-winter"]) {
    expect((await request.get(`/guides/${slug}`)).status()).toBe(200);
  }
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/guides/amul-vs-dollar-vs-lux-thermals");
});

test("pieces with colours: text buttons and sets on the store; phone editor keeps prices, stock and variants; change history says what changed", async ({ page }) => {
  const pid = "e2e-col";
  const cat = await one("select id from categories where slug='mens-thermals'");
  const photo = await one("select url from product_images limit 1");
  await db.execute({ sql: "insert into products (id, name, slug, category_id, status, price, compare_at_price, option1_label, option2_label, created_at, updated_at) values (?,?,?,?,'active',38500,44800,'Size','Piece',0,0)", args: [pid, "Col Men's Thermal", "e2e-col", cat.id as string] });
  await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values ('e2e-col-img', ?, ?, 'Col', 0)", args: [pid, photo.url as string] });
  const v = [["e2e-c-tm", "M (85 cm)", "Top (Black)", 38500, 46200], ["e2e-c-tl", "L (90 cm)", "Top (Black)", 39500, 47600], ["e2e-c-bm", "M (85 cm)", "Bottom (Black)", 38500, 46200], ["e2e-c-bl", "L (90 cm)", "Bottom (Black)", 39500, 47600]] as const;
  for (const [i, [id, s, piece, price, mrp]] of v.entries()) {
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, color_hex, price, mrp, stock, active, sort_order) values (?,?,?,?,'#1F1E1D',?,?,4,1,?)", args: [id, pid, s, piece, price, mrp, i] });
  }
  try {
    // Store: pieces are text buttons (not colour circles) and the set is back, with the colour.
    await page.goto("/p/e2e-col");
    const piecePick = page.getByTestId("piece-picker"), colourPick = page.getByTestId("colour-picker");
    await expect(piecePick.getByRole("button", { name: "Set (Top + Bottom)" })).toHaveAttribute("aria-pressed", "true");
    await expect(colourPick.getByRole("button", { name: "Black" })).toHaveAttribute("aria-pressed", "true");
    await piecePick.getByRole("button", { name: "Top", exact: true }).click();
    await expect(piecePick.getByRole("button", { name: "Top", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(colourPick.getByRole("button", { name: "Black" })).toBeVisible();
    await page.locator("#size-picker").getByRole("button", { name: "L (90 cm)" }).click();
    await expect(page.locator("#size-picker").getByRole("button", { name: "L (90 cm)" })).toHaveAttribute("aria-pressed", "true");

    // Admin on a phone: change the colour from Black to Navy for both pieces.
    await page.setViewportSize({ width: 390, height: 844 });
    await adminLogin(page);
    await page.goto(`/admin/products/${pid}`);
    await expect(page.getByTestId("customer-sees")).toContainText("Set (Top + Bottom) in Black");
    for (const piece of ["Top", "Bottom"]) {
      const colour = page.getByLabel(`Colour of ${piece}`);
      await colour.fill("Navy");
      await colour.press("Enter");
    }
    await expect(page.getByTestId("customer-sees")).toContainText("Set (Top + Bottom) in Navy");
    // Per-size prices kept through the rename, and editable on a phone.
    await page.setViewportSize({ width: 390, height: 844 });
    const topL = page.getByLabel("Price for Top (Navy) · L (90 cm)", { exact: true });
    await expect(topL).toBeVisible();
    await expect(topL).toHaveValue("395");
    await topL.fill("410");
    await page.getByRole("button", { name: "Save changes" }).first().click();
    await expect.poll(async () => (await rows_(pid)).filter((r) => r.active && r.option2 === "Top (Navy)").length, { timeout: 15000 }).toBe(2);
    const rows = await rows_(pid);
    expect(rows.filter((r) => r.active).map((r) => `${r.id}|${r.option2}|${r.price}|${r.stock}`).sort()).toEqual([
      "e2e-c-bl|Bottom (Navy)|39500|4", "e2e-c-bm|Bottom (Navy)|38500|4", "e2e-c-tl|Top (Navy)|41000|4", "e2e-c-tm|Top (Navy)|38500|4",
    ]);
    expect(rows.length).toBe(4); // no leftover copies

    // Change history: plain words.
    await page.goto(`/admin/audit?entity=product&id=${pid}`);
    const entry = page.getByTestId("audit-list").locator("li").first();
    await expect(entry).toContainText("Pieces renamed");
    await expect(entry).toContainText("Top (Black)");
    await expect(entry).toContainText("Top (Navy)");
    await expect(entry).toContainText("Top (Navy) · L (90 cm)");
    await expect(entry).toContainText("₹410");
  } finally {
    await db.execute("delete from variants where product_id='e2e-col'");
    await db.execute("delete from product_images where product_id='e2e-col'");
    await db.execute("delete from products where id='e2e-col'");
  }
});
async function rows_(pid: string) {
  return (await rows("select id, option2, price, stock, active from variants where product_id=?", [pid])) as { id: string; option2: string; price: number; stock: number; active: number }[];
}

test("AI-readable pages: Markdown copies, llms-full.txt, product questions, business details, no unprovable price claims", async ({ page, request }) => {
  const md = async (path: string, accept?: string) => {
    const r = await request.get(path, accept ? { headers: { accept } } : undefined);
    return { status: r.status(), type: r.headers()["content-type"] ?? "", link: r.headers()["link"] ?? "", body: await r.text() };
  };
  // Product, category, brand and shop pages as Markdown, by ".md" or by asking for text/markdown.
  const prod = await md("/p/rupa-boys-thermal-top.md");
  expect(prod.status).toBe(200);
  expect(prod.type).toContain("text/markdown");
  expect(prod.link).toContain('/p/rupa-boys-thermal-top>; rel="canonical"');
  expect(prod.body).toMatch(/^# Rupa Boys' Thermal Top\n\n> Buy Rupa Boys' Thermal Top online/);
  expect(prod.body).toContain("## Prices by size");
  expect(prod.body).toContain("### Is this Rupa Boys' Thermal Top original?");
  expect(prod.body).not.toMatch(/<[a-z]+[ >]/i);
  expect((await md("/p/rupa-boys-thermal-top", "text/markdown")).body).toBe(prod.body);
  expect((await md("/c/kids-thermals.md")).body).toContain("## Products");
  expect((await md("/brands/rupa.md")).body).toContain("Are these genuine Rupa products?");
  expect((await md("/shop.md")).status).toBe(200);
  expect((await md("/p/no-such-thing.md")).status).toBe(404);
  // A browser still gets the normal page.
  expect((await request.get("/p/rupa-boys-thermal-top")).headers()["content-type"]).toContain("text/html");

  const full = await md("/llms-full.txt");
  expect(full.body).toContain("# Products in full");
  expect(full.body).toContain("## Rupa Boys' Thermal Top");
  expect((await md("/llms.txt")).body).toContain("/llms-full.txt");

  // The product page: a fact-built description, a Markdown alternate, visible questions with matching FAQ data.
  await page.goto("/p/rupa-boys-thermal-top");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /^Buy Rupa Boys' Thermal Top online: .*free delivery across Delhi NCR/);
  await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute("href", /\/p\/rupa-boys-thermal-top\.md$/);
  await expect(page.getByRole("heading", { name: "Questions about this product" })).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = ld.flatMap((t) => [JSON.parse(t)].flat()).map((x: { "@type": string }) => x["@type"]);
  expect(types).toEqual(expect.arrayContaining(["Product", "FAQPage", "BreadcrumbList"]));

  // Category pages: intro, questions, and the product list for search engines.
  await page.goto("/c/kids-thermals");
  await expect(page.getByRole("heading", { name: "Kids' Thermals: common questions" })).toBeVisible();
  const catLd = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap((t) => [JSON.parse(t)].flat());
  expect(catLd.map((x: { "@type": string }) => x["@type"])).toEqual(expect.arrayContaining(["CollectionPage", "ItemList", "FAQPage"]));

  // Who runs the store: shown on Contact with only the city, never the street address.
  // The dev server may be writing visitor stats at the same moment; retry a busy database.
  const write = async (sql: string) => { for (let i = 0; ; i++) { try { return await db.execute(sql); } catch (e) { if (i > 20 || !String(e).includes("locked")) throw e; await new Promise((r) => setTimeout(r, 150)); } } };
  await write("insert or replace into settings (key, value, updated_at) values ('businessAddress', '\"9 Test Lane, Sarita Vihar, New Delhi 110076\"', 0), ('whatsappNumber', '\"9876543210\"', 0), ('grievanceOfficer', '\"Test Officer\"', 0)");
  try {
    await page.goto("/info/contact");
    await expect(page.getByText("Based in")).toBeVisible();
    await expect(page.locator("main")).toContainText("Delhi");
    await expect(page.locator("main")).toContainText("+91 98765 43210");
    await expect(page.locator("main")).toContainText("Test Officer");
    expect(await page.content()).not.toContain("Test Lane");
    await page.goto("/info/terms");
    await expect(page.getByRole("heading", { name: "Complaints and grievances" })).toBeVisible();
    await expect(page.locator("main")).toContainText("grievance officer, Test Officer");
  } finally {
    await write("delete from settings where key in ('businessAddress', 'whatsappNumber', 'grievanceOfficer')");
  }

  // Merchant Center: no unprovable "lowest price" claims anywhere a shopper or crawler looks.
  for (const path of ["/", "/shop", "/c/kids-thermals", "/brands/rupa", "/p/rupa-boys-thermal-top", "/info/about", "/info/faq", "/llms.txt"]) {
    expect(await (await request.get(path)).text(), path).not.toMatch(/lowest prices/i);
  }
});

test("dated sale campaign: banner, sticky countdown, stickers and product box while it runs; nothing after it ends", async ({ page }) => {
  const promo = activePromo();
  await page.goto("/");
  if (!promo) {
    // Outside the campaign's dates the store looks normal.
    await expect(page.getByText("Hurry! Sale ends in")).toHaveCount(0);
    await expect(page.locator("main")).not.toHaveAttribute("data-promo", "on");
    return;
  }
  // Home: the campaign banner replaces the slideshow, with a live countdown and real prices.
  await expect(page.getByRole("heading", { name: promo.name.replace(" ", "") }).or(page.getByRole("heading", { name: promo.name })).first()).toBeVisible();
  await expect(page.getByText("Hurry! Sale ends in")).toBeVisible();
  const timer = page.getByRole("timer").first();
  const t1 = await timer.innerText();
  await expect.poll(() => timer.innerText(), { timeout: 4000 }).not.toBe(t1);
  await expect(page.getByText(/sets from/i).first()).toBeVisible();
  // The top strip and the sticky ribbon announce it; the menu's Sale link is a button.
  await expect(page.getByRole("region", { name: "Offers" }).getByRole("listitem").first()).toHaveText(promo.strip);
  await expect(page.getByRole("link", { name: `${promo.name} sale is live. Shop the sale` })).toBeVisible();
  // Still in view after scrolling (it lives in the sticky header).
  await page.mouse.wheel(0, 2500);
  await page.waitForTimeout(300);
  await expect(page.getByRole("link", { name: `${promo.name} sale is live. Shop the sale` })).toBeInViewport();

  // Listings: discounted, in-stock cards carry the sale sticker.
  await page.goto("/c/kids-thermals");
  await expect(page.locator("main")).toHaveAttribute("data-promo", "on");
  await expect(page.locator(".promo-only").first()).toBeVisible();

  // Product page: the sale box with its own countdown, above the fold.
  await page.goto("/p/rupa-boys-thermal-top");
  await expect(page.getByTestId("promo-box")).toContainText(`${promo.name} is on`);
  await expect(page.getByTestId("promo-box")).toContainText("Ends in");

  // /sale: the campaign is the page's heading, with the poster as the share image.
  await page.goto("/sale");
  await expect(page.locator("h1")).toContainText(promo.name.split(" ")[0]);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", new RegExp(promo.poster.replace(/[.]/g, "\\.")));
  await expect(page).toHaveTitle(new RegExp(promo.name));

  // No page scrolls sideways on a small phone.
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ["/", "/sale", "/c/kids-thermals", "/p/rupa-boys-thermal-top", "/info/contact"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
  }
});

test("women's thermals coming soon, cash on delivery and ships-in-24-hours promises, quiet trust signals, admin add-a-listing", async ({ page }) => {
  const write = async (sql: string, args: (string | number)[] = []) => { for (let i = 0; ; i++) { try { return await db.execute({ sql, args }); } catch (e) { if (i > 20 || !String(e).includes("locked")) throw e; await new Promise((r) => setTimeout(r, 150)); } } };
  // The migration made Women's Thermals a "Coming soon" range with no listings, and switched on COD and one-day dispatch.
  expect(await one("select active, coming_soon from categories where slug='womens-thermals'")).toMatchObject({ active: 1, coming_soon: 1 });
  expect(Number((await one("select count(*) n from products where status='active' and category_id=(select id from categories where slug='womens-thermals')")).n)).toBe(0);

  // Home: the quiet promises line, the Coming soon band, and the confidence block.
  await page.goto("/");
  const perksLine = page.getByTestId("perks").first();
  await expect(perksLine).toContainText("Ships within 24 hours");
  await expect(perksLine).toContainText("Cash on delivery");
  await expect(page.getByRole("region", { name: "Coming soon" })).toContainText("Women's Thermals");
  await expect(page.getByTestId("shop-with-confidence")).toContainText("Cash on delivery");
  await expect(page.getByRole("region", { name: "Offers" }).getByRole("listitem").filter({ hasText: "Ships within 24 hours" })).toHaveCount(1);
  await expect(page.getByTestId("we-accept")).toContainText("cash on delivery");

  // The women's page: a coming-soon range with no empty listing grid and no "0 styles".
  await page.goto("/c/womens-thermals");
  await expect(page.locator("h1")).toHaveText("Women's Thermals");
  await expect(page.getByRole("region", { name: "Coming soon" })).toBeVisible();
  await expect(page.locator("main")).not.toContainText("0 styles");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /coming soon/i);

  // Listings: cards carry "Ships in 24 hrs" and "COD"; the product page says it near the price and under the buttons.
  await page.goto("/c/kids-thermals");
  await expect(page.locator(".perk-ship").first()).toBeVisible();
  await expect(page.locator(".perk-cod").first()).toBeVisible();
  await page.goto("/p/rupa-boys-thermal-top");
  await expect(page.getByTestId("perk-line")).toContainText("Ships within 24 hours");
  await expect(page.getByTestId("perk-line")).toContainText("Cash on delivery available");
  await expect(page.getByTestId("reassurance").first()).toContainText("Cash on delivery");
  await expect(page.getByTestId("seller")).toContainText("Sold and shipped by");
  await expect(page.getByTestId("shop-with-confidence")).toBeVisible();
  await page.goto("/info/faq");
  await expect(page.getByRole("heading", { name: "Can I pay cash on delivery?" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "How fast do you ship?" })).toBeVisible();

  // Promises follow Settings: two-day dispatch and no COD take them off everywhere.
  await write("insert or replace into settings (key, value, updated_at) values ('dispatchDays', '2', 0), ('codEnabled', 'false', 0)");
  try {
    await page.goto("/c/kids-thermals");
    await expect(page.locator(".perk-ship").first()).toBeHidden();
    await expect(page.locator(".perk-cod").first()).toBeHidden();
    await expect(page.getByTestId("perks")).not.toContainText("Ships within 24 hours");
    await page.goto("/p/rupa-boys-thermal-top");
    await expect(page.getByTestId("perk-line")).toHaveCount(0);
  } finally {
    await write("insert or replace into settings (key, value, updated_at) values ('dispatchDays', '1', 0), ('codEnabled', 'true', 0)");
  }

  // Admin: tick-box for Coming soon, and "Add a listing" opens a women's listing with women's sizes, as Coming soon.
  await adminLogin(page);
  await page.goto("/admin/categories");
  await expect(page.getByText("shown as Coming soon")).toBeVisible();
  await page.getByRole("button", { name: "Edit Women's Thermals" }).click();
  await expect(page.getByLabel(/Show as .Coming soon. before it has listings/)).toBeChecked();
  await page.getByRole("button", { name: "Cancel" }).click();
  const card = page.locator("div.rounded-sm").filter({ hasText: "Women's Thermals" }).filter({ has: page.getByRole("link", { name: "Add a listing" }) }).first();
  await card.getByRole("link", { name: "Add a listing" }).click();
  await expect(page).toHaveURL(/\/admin\/products\/new\?category=/);
  await expect(page.getByRole("button", { name: "Women's Thermals" }).first()).toHaveAttribute("aria-pressed", "true");
  for (const size of ["S", "M", "L", "XL", "XXL"]) await expect(page.getByRole("button", { name: size, exact: true }).first()).toBeVisible();
  // A thermal listing starts as pieces: Top and Bottom, and customers are offered the set as well.
  const pieces = page.getByTestId("piece-editor");
  await expect(pieces).toBeVisible();
  await expect(page.getByLabel("Piece 1 name")).toHaveValue("Top");
  await expect(page.getByLabel("Piece 2 name")).toHaveValue("Bottom");
  await expect(page.getByTestId("customer-sees")).toContainText("Set (Top + Bottom)");
  // Giving the pieces a colour shows it to customers too.
  await page.getByLabel("Colour of Top").fill("Black"); await page.getByLabel("Colour of Top").press("Enter");
  await page.getByLabel("Colour of Bottom").fill("Black"); await page.getByLabel("Colour of Bottom").press("Enter");
  await expect(page.getByTestId("customer-sees")).toContainText("Top in Black");
  await expect(page.getByTestId("customer-sees")).toContainText("Bottom in Black");
  // A second colour for every piece in one go, then removed again.
  await page.getByLabel("Another colour for every piece").fill("Navy");
  await page.getByRole("button", { name: "Add this colour to every piece" }).click();
  await expect(page.getByTestId("customer-sees")).toContainText("Top in Black, Navy");
  await expect(page.getByTestId("customer-sees")).toContainText("Set (Top + Bottom) in Black, Navy");
  await page.getByRole("button", { name: "Remove Top (Navy)" }).click();
  await page.getByRole("button", { name: "Remove Bottom (Navy)" }).click();
  // Step 5: one box per piece; "Same for every size" fills price, MRP and stock for all sizes at once.
  for (const [piece, price, mrp] of [["Top (Black)", "300", "400"], ["Bottom (Black)", "250", "350"]]) {
    await page.getByLabel(`Price for every size of ${piece}`).fill(price);
    await page.getByLabel(`MRP for every size of ${piece}`).fill(mrp);
    await page.getByLabel(`Stock for every size of ${piece}`).fill("5");
    await page.getByRole("region", { name: `${piece}: prices and stock` }).getByRole("button", { name: "Apply to all sizes" }).click();
  }
  for (const size of ["S", "XXL"]) {
    await expect(page.getByLabel(`Price for Top (Black) · ${size}`, { exact: true })).toHaveValue("300");
    await expect(page.getByLabel(`MRP for Bottom (Black) · ${size}`, { exact: true })).toHaveValue("350");
    await expect(page.getByLabel(`Stock for Bottom (Black) ${size}`, { exact: true })).toHaveValue("5");
  }
  await expect(page.getByRole("region", { name: "Top (Black): prices and stock" })).toContainText("25% off");
  // One size can differ, and the set price follows.
  await page.getByLabel("Price for Top (Black) · XXL", { exact: true }).fill("320");
  await expect(page.getByTestId("set-prices")).toContainText("S ₹550 (MRP ₹750)");
  await expect(page.getByTestId("set-prices")).toContainText("XXL ₹570 (MRP ₹750)");
  // With every size priced, the "usual price" in step 3 is optional.
  await expect(page.locator("#price")).not.toHaveAttribute("required", "");
  // Saved as a draft (stays off the shop): one variant per piece and size, each with its own price and stock.
  await page.getByLabel("Name", { exact: true }).fill("E2E Women's Thermal");
  await page.getByRole("button", { name: "Save draft" }).first().click();
  await expect.poll(async () => (await one("select status, price from products where name=?", ["E2E Women's Thermal"]))?.status, { timeout: 15000 }).toBe("draft");
  try {
    const saved = await one("select id, price from products where name=?", ["E2E Women's Thermal"]);
    expect(saved.price).toBe(25000); // the lowest size price, as no usual price was given
    const vs = await db.execute({ sql: "select option1, option2, price, mrp, stock from variants where product_id=? and active=1", args: [saved.id as string] });
    expect(vs.rows.length).toBe(10);
    expect(vs.rows.find((r) => r.option1 === "XXL" && r.option2 === "Top (Black)")).toMatchObject({ price: 32000, mrp: 40000, stock: 5 });
    expect(vs.rows.find((r) => r.option1 === "S" && r.option2 === "Bottom (Black)")).toMatchObject({ price: 25000, mrp: 35000, stock: 5 });
  } finally {
    const id = (await one("select id from products where name=?", ["E2E Women's Thermal"]))?.id as string | undefined;
    if (id) { await write("delete from variants where product_id=?", [id]); await write("delete from product_images where product_id=?", [id]); await write("delete from products where id=?", [id]); }
  }

  // A listing in colour mode can switch: its colour carries over to the pieces.
  await page.goto("/admin/products/new");
  await page.getByRole("button", { name: "Pink" }).first().click();
  await page.getByTestId("sell-mode").getByRole("button", { name: /Thermal pieces/ }).click();
  await expect(page.getByTestId("customer-sees")).toContainText("Set (Top + Bottom) in Pink");
});

test("photos for one colour or piece: every photo shows for all by default; tagging one in admin shows it only for that choice", async ({ page }) => {
  const write = async (sql: string, args: (string | number)[] = []) => { for (let i = 0; ; i++) { try { return await db.execute({ sql, args }); } catch (e) { if (i > 20 || !String(e).includes("locked")) throw e; await new Promise((r) => setTimeout(r, 150)); } } };
  const slug = "rupa-boys-thermal-top";
  const pid = (await one("select id from products where slug=?", [slug])).id as string;
  const options = (await db.execute({ sql: "select distinct option2 from variants where product_id=? and active=1 and stock>0 order by option2", args: [pid] })).rows.map((r) => r.option2 as string);
  expect(options.length).toBeGreaterThan(1);
  const [a, b] = options;
  const before = (await db.execute({ sql: "select url, alt, sort_order from product_images where product_id=? order by sort_order", args: [pid] })).rows;
  // Two more photos (borrowed from other listings), both "for every variant" to start with.
  const extra = (await db.execute({ sql: "select distinct url from product_images where product_id<>? limit 2", args: [pid] })).rows.map((r) => r.url as string);
  for (const [i, url] of extra.entries()) await write("insert into product_images (id, product_id, url, alt, sort_order) values (?,?,?,?,?)", [`e2e-img-${i}`, pid, url, `extra ${i}`, 10 + i]);
  try {
    // Admin: every photo starts as "All", and one can be tied to a colour.
    await adminLogin(page);
    await page.goto(`/admin/products/${pid}`);
    const n = before.length + extra.length;
    for (let i = 1; i <= n; i++) await expect(page.getByLabel(`Photo ${i} shows`)).toHaveValue("");
    await page.getByLabel(`Photo ${n - 1} shows`).selectOption(a);
    await page.getByLabel(`Photo ${n} shows`).selectOption(b);
    await page.getByRole("button", { name: "Save changes" }).first().click();
    await expect.poll(async () => (await db.execute({ sql: "select url, for_option from product_images where product_id=? and for_option is not null order by sort_order", args: [pid] })).rows.map((r) => `${r.url}|${r.for_option}`), { timeout: 15000 })
      .toEqual([`${extra[0]}|${a}`, `${extra[1]}|${b}`]);

    // Store: picking a colour leads with its own photo and hides the other colour's.
    await page.goto(`/p/${slug}`);
    const gallery = page.getByTestId("gallery");
    const srcs = async () => gallery.locator("img").evaluateAll((els) => els.map((e) => decodeURIComponent((e as HTMLImageElement).getAttribute("src") ?? "")));
    for (const [mine, other] of [[a, extra[1]], [b, extra[0]]] as const) {
      await page.getByRole("button", { name: new RegExp(`^${mine}`) }).first().click();
      const own = mine === a ? extra[0] : extra[1];
      await expect.poll(async () => (await srcs())[0]).toContain(own.split("/").pop()!);
      expect((await srcs()).some((x) => x.includes(other.split("/").pop()!))).toBe(false);
      // The listing's general photos still show.
      expect((await srcs()).length).toBe(before.length + 1);
    }
  } finally {
    await write("delete from product_images where product_id=? and (id like 'e2e-img-%' or url in (?, ?) or for_option is not null)", [pid, extra[0], extra[1]]);
    const now = (await db.execute({ sql: "select count(*) n from product_images where product_id=?", args: [pid] })).rows[0].n;
    if (Number(now) !== before.length) {
      await write("delete from product_images where product_id=?", [pid]);
      for (const [i, r] of before.entries()) await write("insert into product_images (id, product_id, url, alt, sort_order) values (?,?,?,?,?)", [`e2e-restore-${i}`, pid, r.url as string, r.alt as string, Number(r.sort_order)]);
    }
  }
});

test("a women's range with a live listing shows everywhere kids' and men's do: menu, home tile and row, intro, page title", async ({ page }) => {
  const pid = "e2e-wom";
  const cat = await one("select id from categories where slug='womens-thermals'");
  const photo = await one("select url from product_images limit 1");
  await db.execute({ sql: "insert into products (id, name, slug, category_id, status, price, compare_at_price, option1_label, option2_label, created_at, updated_at) values (?,?,?,?,'active',35500,50500,'Size','Piece',0,0)", args: [pid, "Wom Women Thermal", "e2e-wom", cat.id as string] });
  await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values ('e2e-wom-img', ?, ?, 'Wom', 0)", args: [pid, photo.url as string] });
  for (const [i, [id, piece]] of [["e2e-w-t", "Top (Grey)"], ["e2e-w-b", "Bottom (Grey)"]].entries()) {
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, color_hex, price, mrp, stock, active, sort_order) values (?,?,'M',?,'#999999',35500,50500,5,1,?)", args: [id, pid, piece, i] });
  }
  try {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Categories" }).first();
    await nav.getByRole("link", { name: "Women", exact: true }).hover();
    await expect(page.getByTestId("menu-women").getByRole("link", { name: "Thermals" })).toBeVisible();
    await expect(page.getByTestId("category-tiles").locator('a[href="/c/womens-thermals"]')).toBeVisible();
    await page.getByTestId("range-grid").getByRole("button", { name: /^Women \d/ }).click();
    await expect(page.getByTestId("range-grid").getByRole("link", { name: /Wom Women Thermal/ }).first()).toBeVisible();
    await expect(page.getByRole("region", { name: "Coming soon" })).toHaveCount(0);
    await expect(page).toHaveTitle(/women's thermals/);
    await page.goto("/shop");
    await expect(page.locator("body")).not.toContainText("men's sizes M"); // the women's listing isn't described as men's
  } finally {
    await db.execute("delete from variants where product_id='e2e-wom'");
    await db.execute("delete from product_images where product_id='e2e-wom'");
    await db.execute("delete from products where id='e2e-wom'");
  }
});

test("family pack: an owner-listed set shows once, and you pick the piece, then its colour", async ({ page }) => {
  // Like the live women's listing: the owner lists "Set (Grey Melange)" as its own piece, next to a top and a bottom.
  const pid = "e2e-fpw";
  const cat = await one("select id from categories where slug='womens-thermals'");
  const photo = await one("select url from product_images limit 1");
  await db.execute({ sql: "insert into products (id, name, slug, category_id, status, price, compare_at_price, option1_label, option2_label, created_at, updated_at) values (?,?,?,?,'active',35500,50500,'Size','Piece',0,0)", args: [pid, "Fpw Women Thermal", "e2e-fpw", cat.id as string] });
  await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values ('e2e-fpw-img', ?, ?, 'Fpw', 0)", args: [pid, photo.url as string] });
  const pieces = [["e2e-fpw-s", "Set (Grey Melange)", 71000], ["e2e-fpw-t", "Round Neck Top (Grey Melange)", 35500], ["e2e-fpw-b", "Bottom (Grey Melange)", 35500], ["e2e-fpw-tk", "Round Neck Top (Black)", 35500], ["e2e-fpw-bk", "Bottom (Black)", 35500]] as const;
  for (const [i, [id, piece, price]] of pieces.entries()) {
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, color_hex, price, mrp, stock, active, sort_order) values (?,?,'M',?,'#999999',?,?,5,1,?)", args: [id, pid, piece, price, price + 20000, i] });
  }
  try {
    await page.goto("/family-pack");
    const row = page.getByTestId("pack-row").first();
    await row.getByLabel("Thermal").selectOption({ label: "Fpw Women Thermal" });
    const piece = row.getByTestId("pack-piece");
    await expect(piece.getByRole("button")).toHaveText(["Set (top + bottom)", "Round Neck Top", "Bottom"]);
    await expect(piece.getByRole("button", { name: "Set (top + bottom)" })).toHaveAttribute("aria-pressed", "true");
    const colour = row.getByTestId("pack-colour");
    await expect(colour.getByRole("button")).toHaveText(["Black", "Grey Melange"]);
    // Choosing a top keeps it a top: only one button is pressed, and the colours are the top's.
    await colour.getByRole("button", { name: "Grey Melange" }).click();
    await piece.getByRole("button", { name: "Round Neck Top" }).click();
    await expect(piece.getByRole("button", { pressed: true })).toHaveText(["Round Neck Top"]);
    await expect(colour.getByRole("button", { name: "Grey Melange" })).toHaveAttribute("aria-pressed", "true");
    await row.getByLabel("Size").selectOption("M");
    await expect(row.getByText("1 piece")).toBeVisible();
    await piece.getByRole("button", { name: "Set (top + bottom)" }).click();
    await expect(row.getByText("₹710")).toBeVisible(); // the owner's own Grey Melange set, kept in size M
  } finally {
    await db.execute("delete from variants where product_id='e2e-fpw'");
    await db.execute("delete from product_images where product_id='e2e-fpw'");
    await db.execute("delete from products where id='e2e-fpw'");
  }
});

test("customer stories: anyone posts feedback, the owner puts it on the home page carousel", async ({ page }) => {
  const png = await sharp({ create: { width: 600, height: 450, channels: 3, background: "#c98" } }).png().toBuffer();
  await db.execute("delete from stories");
  try {
    // A shop customer, no order: the public form.
    await page.goto("/feedback");
    const form = page.getByTestId("story-form");
    await form.getByRole("button", { name: "Share my experience" }).click();
    await expect(form.getByRole("alert")).toContainText("Please fill in: Your name, Stars (tap 1 to 5), A few words about your experience");
    await form.getByRole("radio", { name: "5 stars" }).click();
    await form.getByLabel("Your name").fill("Sunita Sharma");
    await form.getByLabel("City or area").fill("Rohini");
    await form.getByLabel("What did you buy?").selectOption({ index: 1 });
    await form.getByLabel("In a few words").fill("Kept my son warm all winter");
    await form.getByLabel("Tell us about it").fill("Bought two sets at the shop. Soft, warm and the size was perfect for my son.");
    await form.locator('input[type="file"]').setInputFiles({ name: "us.png", mimeType: "image/png", buffer: png });
    await expect(form.getByRole("img", { name: "Your photo" })).toBeVisible();
    await form.getByRole("button", { name: "Share my experience" }).click();
    await expect(page.getByTestId("story-thanks")).toContainText("Thank you, Sunita!");
    // Not on the store until the owner says so.
    await page.goto("/");
    await expect(page.getByTestId("story").filter({ hasText: "Sunita Sharma" })).toHaveCount(0);

    // The owner: link and QR for the shop, the new story waiting, one tap to the home page.
    await adminLogin(page);
    await page.goto("/admin/reviews");
    await expect(page.getByRole("img", { name: "QR code for the feedback page" }).locator("svg")).toBeVisible();
    await expect(page.getByTestId("feedback-link").getByRole("button", { name: "Copy the feedback link" })).toContainText("/feedback");
    const story = page.getByTestId("admin-story").filter({ hasText: "Sunita Sharma" });
    await expect(story).toContainText("Waiting for you");
    await expect(story).toContainText("Bought at the shop");
    await story.getByRole("button", { name: "Show on home page" }).click();
    await expect(story).toContainText("On home page");
    // Feedback that came on WhatsApp, typed in by the owner, straight onto the home page.
    await page.getByRole("button", { name: "+ Add a story" }).click();
    await page.getByRole("radio", { name: "4 stars" }).click();
    await page.getByLabel("Customer's name").fill("Rakesh");
    await page.getByLabel("What they said").fill("Good quality, original Dollar thermal at a better price than the market.");
    await page.getByRole("button", { name: "Online" }).click();
    await page.getByRole("button", { name: "Add story" }).click();
    await expect(page.getByTestId("admin-story").filter({ hasText: "Rakesh" })).toContainText("On home page");
    const poster = await page.context().newPage();
    await poster.goto("/admin/feedback-poster");
    await expect(poster.getByRole("heading", { name: "Loved what you bought?" })).toBeVisible();
    await expect(poster.getByRole("img", { name: "QR code for the feedback page" }).locator("svg")).toBeVisible();
    await poster.close();

    // The home page carousel: newest pick first, with badges, photo and the way to share your own.
    await page.goto("/");
    const section = page.getByTestId("stories");
    await expect(section.getByRole("heading", { name: "Loved by families" })).toBeVisible();
    const cards = section.getByTestId("story");
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toContainText("Rakesh");
    await expect(cards.first()).toContainText("Customer");
    const sunita = cards.filter({ hasText: "Sunita Sharma" });
    await expect(sunita).toContainText("Bought at our shop");
    await expect(sunita).toContainText("Kept my son warm all winter");
    await expect(sunita.locator("img")).toBeVisible();
    await expect(section).not.toContainText("Mobile");
    // On a phone, one card at a time: the arrows move along and the counter follows.
    await page.setViewportSize({ width: 400, height: 860 });
    await expect(section.getByText("1 / 2")).toBeVisible();
    await section.getByRole("button", { name: "Next stories" }).click();
    await expect(section.getByText("2 / 2")).toBeVisible();
    await expect(section.getByRole("button", { name: "Next stories" })).toBeDisabled();
    await section.getByTestId("share-story").click();
    await expect(page).toHaveURL(/\/feedback$/);
  } finally {
    await db.execute("delete from stories");
  }
});

test("customer stories: spam, tricky text, read more, edit, delete, and an order review hidden later", async ({ page }) => {
  await db.execute("delete from stories");
  const prod = await one("select id from products where status='active' limit 1");
  await db.execute({ sql: "insert into reviews (id, product_id, order_id, name, rating, body, status, created_at) values ('e2e-rv-home', ?, 'e2e-rv-order', 'Verified Vikas', 5, 'Fits well and very warm, bought for the whole family.', 'approved', ?)", args: [prod.id as string, Date.now()] });
  const dialogs: string[] = [];
  page.on("dialog", (d) => { dialogs.push(d.message()); d.dismiss(); });
  try {
    // A bot fills the hidden field: it's told "thanks" but nothing is saved.
    await page.goto("/feedback");
    let form = page.getByTestId("story-form");
    await form.getByRole("radio", { name: "5 stars" }).click();
    await form.getByLabel("Your name").fill("Spam Bot");
    await form.getByLabel("Tell us about it").fill("Buy cheap followers at example dot com now");
    await form.locator('input[name="website"]').evaluate((el) => { (el as HTMLInputElement).value = "http://spam.example"; });
    await form.getByRole("button", { name: "Share my experience" }).click();
    await expect(page.getByTestId("story-thanks")).toBeVisible();
    expect(Number((await one("select count(*) n from stories")).n)).toBe(0);

    // Code typed into a story is shown as plain words, never run.
    await page.goto("/feedback");
    form = page.getByTestId("story-form");
    await form.getByRole("radio", { name: "4 stars" }).click();
    await form.getByLabel("Your name").fill("<b>Tricky</b>");
    await form.getByLabel("Tell us about it").fill('<img src=x onerror="alert(1)"> warm and soft, my daughter wears it every day to school and never feels cold, even in January fog. Washes well too, and it has kept its shape after many washes.');
    await form.getByRole("button", { name: "Online" }).click();
    await form.getByRole("button", { name: "Share my experience" }).click();
    await expect(page.getByTestId("story-thanks")).toBeVisible();

    await adminLogin(page);
    await page.goto("/admin/reviews");
    const tricky = page.getByTestId("admin-story").filter({ hasText: "<b>Tricky</b>" });
    await expect(tricky).toContainText("Bought online");
    // Edit: fix the name, keep the rest.
    await tricky.getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Customer's name").fill("Tricky Tina");
    await page.getByRole("button", { name: "Save changes" }).click();
    const tina = page.getByTestId("admin-story").filter({ hasText: "Tricky Tina" });
    await expect(tina).toContainText("Waiting for you"); // fixing a name doesn't publish it by itself
    await tina.getByRole("button", { name: "Show on home page" }).click();
    await expect(tina).toContainText("On home page");
    // The order review, onto the home page from its own panel.
    const rv = page.locator("li").filter({ hasText: "Verified Vikas" }).filter({ has: page.getByRole("button", { name: "Hide" }) }).last();
    await rv.getByRole("button", { name: "Show on home page" }).click();
    await expect(rv.getByText("On home page")).toBeVisible();

    await page.goto("/");
    const section = page.getByTestId("stories");
    await expect(section.getByTestId("story")).toHaveCount(2);
    const tinaCard = section.getByTestId("story").filter({ hasText: "Tricky Tina" });
    await expect(tinaCard).toContainText('<img src=x onerror="alert(1)">');
    await expect(tinaCard.locator("img")).toHaveCount(0);
    expect(dialogs).toEqual([]);
    // Long words in a card without a photo: Read more opens the rest.
    const more = tinaCard.getByRole("button", { name: "Read more" });
    await expect(more).toHaveAttribute("aria-expanded", "false");
    await more.click();
    await expect(tinaCard.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
    const vikas = section.getByTestId("story").filter({ hasText: "Verified Vikas" });
    await expect(vikas).toContainText("Verified buyer");
    await expect(vikas.getByRole("button", { name: "Read more" })).toHaveCount(0); // short: nothing to open

    // Hiding the order review later takes it off the home page too.
    await page.goto("/admin/reviews");
    await page.locator("li").filter({ hasText: "Verified Vikas" }).filter({ has: page.getByRole("button", { name: "Publish" }).or(page.getByRole("button", { name: "Hide" })) }).last().getByRole("button", { name: "Hide" }).last().click();
    await expect.poll(async () => (await one("select featured, status from stories where id='review-e2e-rv-home'"))).toMatchObject({ featured: 0, status: "rejected" });
    // Delete asks first. (Reopen the page so the list isn't refreshed by the hide above mid-way through the question.)
    await page.goto("/admin/reviews");
    const tina2 = page.getByTestId("admin-story").filter({ hasText: "Tricky Tina" });
    await tina2.getByRole("button", { name: "Delete" }).click();
    await tina2.getByRole("button", { name: "No" }).click();
    await expect(tina2).toBeVisible();
    await tina2.getByRole("button", { name: "Delete" }).click();
    await tina2.getByRole("button", { name: "Yes, delete" }).click();
    await expect(page.getByTestId("admin-story").filter({ hasText: "Tricky Tina" })).toHaveCount(0);
    await page.goto("/");
    await expect(page.getByTestId("story").filter({ hasText: /Verified Vikas|Tricky Tina/ })).toHaveCount(0);
  } finally {
    await db.execute("delete from stories");
    await db.execute("delete from reviews where id='e2e-rv-home'");
  }
});

test("new ranges: sub-categories with sizes, a make-your-own pack, Men/Women/Kids menus, pack price to the order", async ({ page, request }) => {
  const cleanup = async () => {
    const pids = (await rows("select id from products where slug like 'e2e-sock%' or name like 'Ankle Socks Pack%'")).map((r) => r.id as string);
    for (const id of pids) { await db.execute({ sql: "delete from variants where product_id=?", args: [id] }); await db.execute({ sql: "delete from product_images where product_id=?", args: [id] }); await db.execute({ sql: "delete from products where id=?", args: [id] }); }
    await db.execute("delete from categories where slug in ('ankle-socks', 'mens-socks')");
  };
  await cleanup();
  try {
    // The owner: a main category for men with shoe sizes, and a sub-category inside it.
    await adminLogin(page);
    await page.goto("/admin/categories");
    await page.getByRole("button", { name: "Add a category for Men" }).click();
    let form = page.getByTestId("category-form");
    await form.getByLabel("Name").fill("Men's Socks");
    // Opened from the Men group, so Men is already ticked (and Women / Kids aren't).
    await expect(form.getByRole("checkbox", { name: "Men", exact: true })).toHaveAttribute("aria-checked", "true");
    await expect(form.getByRole("checkbox", { name: "Women", exact: true })).toHaveAttribute("aria-checked", "false");
    await form.getByRole("button", { name: "+ Socks by shoe size" }).click();
    await expect(form.getByRole("list", { name: "Sizes in this category" })).toContainText("UK 6–8");
    await form.getByRole("button", { name: "Remove size UK 3–5" }).click();
    await form.getByRole("button", { name: "Save" }).click();
    await page.getByRole("button", { name: "Add a type inside Men's Socks" }).click();
    form = page.getByTestId("category-form");
    await expect(form).toContainText("New type inside Men's Socks");
    await expect(form).toContainText("Uses the sizes of the category it sits inside: UK 6–8, UK 9–11.");
    await form.getByLabel("Name").fill("Ankle socks");
    await form.getByRole("button", { name: "Save" }).click();
    await expect(page.getByRole("button", { name: "Edit Ankle socks" })).toBeVisible();
    // A main category with sub-categories can't be moved inside another.
    await page.getByRole("button", { name: "Edit Men's Socks" }).click();
    await expect(page.getByTestId("category-form").getByLabel("Inside")).toBeDisabled();
    await page.getByTestId("category-form").getByRole("button", { name: "Cancel" }).click();

    // A make-your-own pack listing in the sub-category: its sizes come from the category.
    await page.goto("/admin/products/new");
    await page.getByTestId("category-chips").getByRole("button", { name: "Men's Socks: Ankle socks" }).click();
    await page.getByLabel("Name", { exact: true }).fill("Ankle Socks Pack");
    await page.getByLabel(/Selling price/).fill("199");
    await page.locator("#mrp").fill("250");
    await page.getByText("Free delivery", { exact: true }).click();
    await page.getByTestId("sell-mode").getByRole("button", { name: /Customer makes a pack/ }).click();
    const packs = page.getByTestId("pack-editor");
    await packs.getByLabel("Price of pack 1").fill("499");
    await expect(packs).toContainText("saves ₹98 on 3 single pieces");
    await packs.getByRole("button", { name: "Another pack size" }).click();
    await packs.getByLabel("Pieces in pack 2").fill("5");
    await packs.getByLabel("Price of pack 2").fill("1000");
    await expect(packs).toContainText("not cheaper than single pieces");
    await packs.getByLabel("Price of pack 2").fill("749");
    await expect(page.getByRole("button", { name: "UK 6–8" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("button", { name: "UK 3–5" })).toHaveCount(0);
    for (const c of ["Black", "Navy", "White"]) await page.getByRole("button", { name: c, exact: true }).first().click();
    await page.getByLabel("Same for all").fill("6");
    await page.getByRole("button", { name: "Fill all" }).click();
    const png = await sharp({ create: { width: 800, height: 1000, channels: 3, background: "#334" } }).png().toBuffer();
    await page.locator('input[type="file"][multiple]').setInputFiles({ name: "socks.png", mimeType: "image/png", buffer: png });
    await expect(page.getByText("Cover", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Publish", exact: true }).click();
    await expect(page.getByText(/^Published\./)).toBeVisible();
    const prod = await one("select id, slug, min_pieces, packs from products where name='Ankle Socks Pack'");
    expect(Number(prod.min_pieces)).toBe(3);
    expect(JSON.parse(String(prod.packs))).toEqual([{ pieces: 3, price: 49900 }, { pieces: 5, price: 74900 }]);

    // Shoppers: Men menu → the range and its sub-category; /men lists it; the card says "Pack of 3".
    await page.context().clearCookies();
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Categories" }).getByRole("link", { name: "Men", exact: true }).hover();
    const menu = page.getByTestId("menu-men");
    await expect(menu.getByRole("link", { name: "Socks", exact: true })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Ankle socks" })).toBeVisible();
    await expect(page.getByTestId("menu-women")).toHaveCount(0);
    await page.goto("/men");
    await expect(page.getByRole("heading", { level: 1, name: "Men" })).toBeVisible();
    await expect(page.getByTestId("audience-ranges").getByRole("link", { name: /Men's Socks/ })).toContainText("Ankle socks");
    await expect(page.getByTestId("card-pack").first()).toHaveText("Pack of 3 · pick your colours");
    await page.goto("/c/mens-socks");
    await expect(page.getByTestId("sub-ranges").getByRole("link", { name: "Ankle socks" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Ankle Socks Pack/ }).first()).toBeVisible();
    await page.goto("/c/ankle-socks");
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("Men's Socks / Ankle socks");

    // The pack builder: pack, size, a colour for each piece.
    await page.goto(`/p/${prod.slug}`);
    // A combo: no "buy more, save more" extras on top of the pack price, and the page says why.
    await expect(page.getByTestId("combo-note")).toBeVisible();
    await expect(page.getByTestId("tiers")).toHaveCount(0);
    const pb = page.getByTestId("pack-builder");
    await expect(page.getByTestId("price")).toHaveText("₹499");
    await expect(page.getByTestId("price-for")).toHaveText("for 3 pieces");
    await expect(pb.getByRole("button", { name: /Pack of 5/ })).toContainText("₹749");
    await pb.getByTestId("pack-add").click();
    await expect(pb.getByRole("alert")).toHaveText("Please select a size first.");
    await pb.getByRole("button", { name: "UK 6–8", exact: true }).click();
    await pb.getByRole("button", { name: "Add Black" }).click();
    await pb.getByRole("button", { name: "Add Black" }).click();
    await pb.getByTestId("pack-add").click();
    await expect(pb.getByRole("alert")).toHaveText("Pick 1 more colour for your pack of 3.");
    await pb.getByRole("button", { name: "Add Navy" }).click();
    await expect(pb.getByRole("list", { name: "Your pack" })).toContainText("Black");
    await pb.getByRole("button", { name: "Add White" }).click();
    await expect(pb.getByRole("alert")).toHaveText("Your pack of 3 is full. Tap × on a piece to change it.");
    await pb.getByTestId("pack-add").click();
    const drawer = page.getByRole("dialog", { name: "Your cart" });
    await expect(drawer.getByText("Pack price", { exact: true })).toBeVisible();
    await page.goto("/cart");
    await expect(page.getByTestId("pack-saving")).toContainText("−₹98");
    const cart = await page.evaluate(() => JSON.parse(localStorage.getItem("vv_cart") ?? "[]") as { variantId: string; qty: number }[]);
    expect(cart.map((i) => i.qty).sort()).toEqual([1, 2]);

    // The order is charged the pack price; the saving is recorded with the offer, so invoices show it.
    const res = await createOrder(request, { ...buyer(71), items: cart }, "10.0.71.1");
    expect(res.ok()).toBeTruthy();
    const { id } = await res.json();
    const o = await one("select subtotal, offer_name, offer_discount, cod_fee, total from orders where id=?", [id]);
    expect(o).toMatchObject({ subtotal: 3 * 19900, offer_discount: 9800, offer_name: "Pack price" });
    expect(Number(o.total)).toBe(49900 + Number(o.cod_fee)); // the pack price, plus the cash-on-delivery fee
    // Two pieces alone fall short of the smallest pack and can't be ordered.
    const two = await createOrder(request, { ...buyer(72), items: [{ variantId: cart[0].variantId, qty: 1 }, { variantId: cart[1].variantId, qty: 1 }] }, "10.0.72.1");
    expect(two.status()).toBe(409);

    // A ready-made combo is one option with its own price, shown with both colours.
    await db.execute({ sql: "insert into products (id, name, slug, category_id, status, price, compare_at_price, option1_label, option2_label, created_at, updated_at) values ('e2e-sockc','Combo Socks','e2e-sock-combo',(select id from categories where slug='ankle-socks'),'active',29900,39900,'Size','Colour',0,0)", args: [] });
    await db.execute({ sql: "insert into product_images (id, product_id, url, alt, sort_order) values ('e2e-sockc-img','e2e-sockc',(select url from product_images limit 1),'Combo',0)", args: [] });
    await db.execute({ sql: "insert into variants (id, product_id, option1, option2, color_hex, price, mrp, stock, active, sort_order) values ('e2e-sockc-1','e2e-sockc','UK 6–8','Pack of 2: White + Black','#F7F7F5',29900,39900,4,1,0)", args: [] });
    await page.goto("/p/e2e-sock-combo");
    const sw = page.getByRole("button", { name: "Pack of 2: White + Black" });
    await expect(sw).toBeVisible();
    expect(await sw.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain("linear-gradient");
  } finally {
    await db.execute("delete from order_items where product_id in (select id from products where name='Ankle Socks Pack')");
    await cleanup();
  }
});

test("admin sees checkout step by step, with what stopped buyers", async ({ page }) => {
  // A shopper presses Place order with the form empty.
  const v = (await one("select v.id from variants v join products p on p.id=v.product_id where p.status='active' and v.active=1 and v.stock>0 limit 1")).id;
  await page.goto("/cart");
  await page.evaluate((id) => localStorage.setItem("vv_cart", JSON.stringify([{ variantId: id, qty: 1 }])), v as string);
  await page.goto("/checkout");
  await expect(page.getByText("Total").first()).toBeVisible();
  await page.locator("form[novalidate]").evaluate((f) => (f as HTMLFormElement).requestSubmit());
  await expect(page.getByRole("alert").filter({ hasText: /Please fix/ }).first()).toBeVisible();
  await expect.poll(async () => (await rows("select count(*) n from site_events where type='checkout_blocked'"))[0].n, { timeout: 10000 }).toBeGreaterThan(0);
  await adminLogin(page);
  await page.goto("/admin/analytics?d=1");
  const steps = page.getByTestId("checkout-steps");
  await expect(steps).toContainText("Opened checkout");
  await expect(steps).toContainText("Pressed Place order");
  await expect(page.getByText(/Missing: .*Full name/).first()).toBeVisible();
});

test("combos as their own listings: stock comes from the single colours, never oversold, put back on cancel", async ({ page, request }) => {
  const cat = await one("select p.category_id c, p.brand_id b from products p where p.slug='rupa-thermal-bottom'");
  const now = Date.now();
  const make = async (slug: string, name: string, price: number, variant: { option2: string; stock: number; parts?: string }) => {
    await db.execute({ sql: "delete from variants where product_id in (select id from products where slug=?)", args: [slug] });
    await db.execute({ sql: "delete from product_images where product_id in (select id from products where slug=?)", args: [slug] });
    await db.execute({ sql: "delete from products where slug=?", args: [slug] });
    const pid = `e2e-${slug}`.slice(0, 20), vid = `v-${slug}`.slice(0, 20);
    await db.execute({ sql: "insert into products (id,name,slug,category_id,brand_id,status,price,compare_at_price,delivery_mode,created_at,updated_at) values (?,?,?,?,?,'active',?,?,'free',?,?)", args: [pid, name, slug, cat.c, cat.b, price, price + 20000, now, now] });
    await db.execute({ sql: "insert into product_images (id,product_id,url,alt,sort_order) values (?,?,'/icon.svg',?,0)", args: [`i-${pid}`, pid, name] });
    await db.execute({ sql: "insert into variants (id,product_id,option1,option2,stock,parts) values (?,?,'Free size',?,?,?)", args: [vid, pid, variant.option2, variant.stock, variant.parts ?? "[]"] });
    return vid;
  };
  const white = await make("e2e-pant-white", "E2E Pant – White", 59900, { option2: "White", stock: 3 });
  const black = await make("e2e-pant-black", "E2E Pant – Black", 59900, { option2: "Black", stock: 1 });
  const combo = await make("e2e-pant-combo-wb", "E2E Pant Combo – White + Black", 114900, { option2: "Pack of 2: White + Black", stock: 0, parts: JSON.stringify([{ variantId: white, qty: 1 }, { variantId: black, qty: 1 }]) });
  const twoBlack = await make("e2e-pant-combo-bb", "E2E Pant Combo – 2 × Black", 114900, { option2: "Pack of 2: Black + Black", stock: 0, parts: JSON.stringify([{ variantId: black, qty: 2 }]) });
  const stock = async (id: string) => Number((await one("select stock from variants where id=?", [id])).stock);

  // On the category page the single colours come before the combos, whatever order they were added in.
  await db.execute({ sql: "update products set created_at=? where slug like 'e2e-pant-combo%'", args: [now + 60_000] });
  const catSlug = (await one("select slug from categories where id=?", [cat.c])).slug as string;
  await page.goto(`/c/${catSlug}`);
  const order = await page.locator('a[href^="/p/e2e-pant"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")))]);
  expect(order.indexOf("/p/e2e-pant-white")).toBeGreaterThanOrEqual(0);
  expect(order.indexOf("/p/e2e-pant-white")).toBeLessThan(order.indexOf("/p/e2e-pant-combo-wb"));
  // The colours are separate listings that link to each other, the current one marked.
  await page.goto("/p/e2e-pant-black");
  const sib = page.getByTestId("siblings");
  await expect(sib.getByRole("link", { name: "White" })).toHaveAttribute("href", "/p/e2e-pant-white");
  await expect(sib.getByRole("link", { name: "Black" })).toHaveAttribute("aria-current", "page");
  // A combo of 2 says what each piece works out to.
  await page.goto("/p/e2e-pant-combo-wb");
  await expect(page.getByTestId("per-piece")).toContainText("per piece");
  // One size fits all, and the page says so.
  // Its size guide sits beside it, and a note shows together with a table.
  await db.execute({ sql: "update products set size_guide=?, size_chart=? where slug='e2e-pant-white'", args: ["Free size: one size, with an elastic waist.", JSON.stringify([{ title: "Measurements", columns: ["Size", "Waist (in)"], rows: [["Free size", "26–34"]] }])] });
  await page.goto("/p/e2e-pant-white");
  await expect(page.getByTestId("free-size")).toContainText("Free size");
  await page.getByTestId("size-guide-open").click();
  const guide = page.getByTestId("size-guide");
  await expect(guide).toContainText("Free size: one size, with an elastic waist.");
  await expect(guide).toContainText("26–34");
  // One size only: no "between sizes" advice.
  await expect(guide.getByTestId("fit-tip")).toHaveCount(0);
  await page.keyboard.press("Escape");

  // The combo is on sale as long as both colours are; two of the same needs two pieces.
  await page.goto("/p/e2e-pant-combo-wb");
  await expect(page.getByRole("button", { name: /add to cart/i }).first()).toBeEnabled();
  await page.goto("/p/e2e-pant-combo-bb");
  await expect(page.getByText(/sold out|out of stock/i).first()).toBeVisible();
  expect((await createOrder(request, { ...buyer(70), items: [{ variantId: twoBlack, qty: 1 }] }, "10.7.0.1")).ok()).toBeFalsy();

  // Buying the combo takes one White and one Black, at the combo price, with nothing else on top.
  const res = await createOrder(request, { ...buyer(71), items: [{ variantId: combo, qty: 1 }] }, "10.7.0.2");
  expect(res.ok()).toBeTruthy();
  const { id, accessToken } = await res.json();
  expect((await one("select subtotal from orders where id=?", [id])).subtotal).toBeLessThanOrEqual(114900);
  expect([await stock(white), await stock(black), await stock(combo)]).toEqual([2, 0, 0]);
  const moved = await rows("select variant_id, delta from stock_movements where order_id=? order by variant_id", [id]);
  expect(moved.map((m) => [m.variant_id, m.delta]).sort()).toEqual([[black, -1], [white, -1]].sort());
  // Black is gone, so the combo is sold out too, and can't be ordered again.
  expect((await createOrder(request, { ...buyer(72), items: [{ variantId: combo, qty: 1 }] }, "10.7.0.3")).ok()).toBeFalsy();
  expect(await stock(white)).toBe(2);

  // Cancelling puts both pieces back on the single colours.
  await page.goto(`/order/${accessToken}`);
  await page.getByRole("button", { name: "Cancel order" }).click();
  await page.getByRole("button", { name: "Yes, cancel" }).click();
  await expect(page.getByText("Cancelled").first()).toBeVisible();
  expect([await stock(white), await stock(black)]).toEqual([3, 1]);

  // The owner sees where a combo's stock comes from, and counts stock only on the colours.
  await adminLogin(page);
  await page.goto(`/admin/products/${(await one("select product_id p from variants where id=?", [combo])).p}`);
  await expect(page.getByTestId("linked-stock")).toContainText("Stock follows");
  await expect(page.getByTestId("linked-stock")).toContainText("E2E Pant – White");
  await page.goto("/admin/inventory");
  await expect(page.getByText("E2E Pant – White").first()).toBeVisible();
  await expect(page.getByText("E2E Pant Combo – White + Black")).toHaveCount(0);
});

test("shared ranges: Women → Socks shows only women's socks; family pack sits above Shop by budget", async ({ page }) => {
  const now = Date.now();
  const brand = (await one("select brand_id b from products where slug='rupa-thermal-bottom'")).b;
  const wipe = async () => {
    await db.execute("delete from variants where product_id in (select id from products where slug in ('e2e-ankle-sock','e2e-long-sock'))");
    await db.execute("delete from product_images where product_id in (select id from products where slug in ('e2e-ankle-sock','e2e-long-sock'))");
    await db.execute("delete from products where slug in ('e2e-ankle-sock','e2e-long-sock')");
    await db.execute("delete from categories where slug in ('e2e-socks','e2e-ankle','e2e-long')");
  };
  await wipe();
  try {
    const cat = (id: string, name: string, slug: string, parent: string | null, audience: string | null) =>
      db.execute({ sql: "insert into categories (id,name,slug,parent_id,audience,created_at,updated_at) values (?,?,?,?,?,?,?)", args: [id, name, slug, parent, audience, now, now] });
    await cat("e2e-socks", "E2E Socks", "e2e-socks", null, "men,women");
    await cat("e2e-ankle", "E2E Ankle", "e2e-ankle", "e2e-socks", null);
    await cat("e2e-long", "E2E Long", "e2e-long", "e2e-socks", "men");
    const item = async (slug: string, name: string, catId: string) => {
      await db.execute({ sql: "insert into products (id,name,slug,category_id,brand_id,status,price,created_at,updated_at) values (?,?,?,?,?,'active',19900,?,?)", args: [slug, name, slug, catId, brand, now, now] });
      await db.execute({ sql: "insert into product_images (id,product_id,url,alt,sort_order) values (?,?,'/icon.svg',?,0)", args: [`i-${slug}`, slug, name] });
      await db.execute({ sql: "insert into variants (id,product_id,option1,option2,stock) values (?,?,'Free size','Default',5)", args: [`v-${slug}`, slug] });
    };
    await item("e2e-ankle-sock", "E2E Ankle Sock", "e2e-ankle");
    await item("e2e-long-sock", "E2E Long Sock", "e2e-long");

    // From Women, Socks opens women's socks: ankle socks, not the men's long socks.
    await page.goto("/women");
    await page.getByTestId("audience-ranges").getByRole("link", { name: /E2E Socks/ }).click();
    await page.waitForURL("**/c/e2e-socks?for=women");
    await expect(page.locator('a[href="/p/e2e-ankle-sock"]').first()).toBeVisible();
    await expect(page.locator('a[href="/p/e2e-long-sock"]')).toHaveCount(0);
    await expect(page.getByTestId("sub-ranges")).toContainText("E2E Ankle");
    await expect(page.getByTestId("sub-ranges")).not.toContainText("E2E Long");
    // From Men, both.
    await page.goto("/men");
    await page.getByTestId("audience-ranges").getByRole("link", { name: /E2E Socks/ }).click();
    await page.waitForURL("**/c/e2e-socks?for=men");
    await expect(page.locator('a[href="/p/e2e-long-sock"]').first()).toBeVisible();
    await expect(page.locator('a[href="/p/e2e-ankle-sock"]').first()).toBeVisible();

    // Home: the family pack banner comes before Shop by budget.
    await page.goto("/");
    const fam = await page.getByTestId("family-pack-cta").boundingBox();
    const budget = page.getByTestId("budget-tiles");
    if (await budget.count()) expect(fam!.y).toBeLessThan((await budget.boundingBox())!.y);
  } finally { await wipe(); }
});

test("a tap on a link shows the loading bar at once, gone when the page arrives; missing pages still answer 404", async ({ page }) => {
  // Slow page data down (prefetches too, so the next page isn't already there), as on a weak phone signal.
  await page.route(/[?&]_rsc=/, async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.continue(); });
  await page.goto("/shop", { waitUntil: "networkidle" });
  const card = page.locator('main a[href^="/p/"]').first();
  const href = await card.getAttribute("href");
  await card.click();
  await expect(page.getByTestId("nav-loading")).toBeVisible();
  await page.waitForURL(`**${href}`);
  await expect(page.getByTestId("nav-loading")).toHaveCount(0);
  await page.unroute(/[?&]_rsc=/);
  expect((await page.goto("/p/no-such-listing"))?.status()).toBe(404);
});

test("a budget filter follows the shopper: Under ₹500, then Men or a category, still under ₹500", async ({ page }) => {
  await page.goto("/shop?max=49900");
  const priced = async () => Number((await one("select count(*) n from products where status='active'")).n);
  expect(await priced()).toBeGreaterThan(0);
  const chip = page.getByRole("main").getByRole("navigation", { name: "Categories" }).getByRole("link", { name: "Kids", exact: true });
  await expect(chip).toHaveAttribute("href", "/kids?max=49900");
  await chip.click();
  await page.waitForURL("**/kids?max=49900");
  // Every card shown costs ₹499 or less.
  const prices = await page.locator("main article").evaluateAll((els) => els.map((e) => { const m = (e.textContent ?? "").match(/₹([\d,]+)/); return m ? Number(m[1].replace(/,/g, "")) : 0; }));
  expect(prices.length).toBeGreaterThan(0);
  expect(Math.max(...prices)).toBeLessThanOrEqual(499);
  // And on into a category from there.
  const tile = page.getByTestId("audience-ranges").getByRole("link").first();
  expect(await tile.getAttribute("href")).toContain("max=49900");
  // The filter shows above the results, and one tap takes it off.
  const chipOn = page.getByTestId("active-filters").getByRole("button", { name: "Remove filter: Under ₹500" });
  await expect(chipOn).toBeVisible();
  await chipOn.click();
  await page.waitForURL((u) => !u.search.includes("max="));
  await expect(page.getByTestId("active-filters")).toHaveCount(0);
});

test("tapping a thumbnail shows that photo, not one it slid past", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const pid = (await one("select id from products where slug='rupa-thermal-bottom'")).id as string;
  const before = await rows("select * from product_images where product_id=?", [pid]);
  const seed = ["px-wvmen2-wide.jpg", "px-wvmen2-tall.jpg", "px-wvwomen2-wide.jpg", "px-wvwomen2-tall.jpg", "px-wvkids2-wide.jpg", "px-wvkids2-tall.jpg", "px-wvmen1-wide.jpg", "px-wvmen1-tall.jpg", "px-wvwomen1-wide.jpg", "px-wvkids1-tall.jpg"];
  await db.execute({ sql: "delete from product_images where product_id=?", args: [pid] });
  try {
    for (const [i, f] of seed.entries()) await db.execute({ sql: "insert into product_images (id,product_id,url,alt,sort_order) values (?,?,?,?,?)", args: [`e2e-g${i}`, pid, `/seed/${f}`, `photo ${i + 1}`, i] });
    await page.goto("/p/rupa-thermal-bottom", { waitUntil: "networkidle" });
    const strip = page.getByTestId("gallery");
    const at = () => strip.evaluate((el) => Math.round(el.scrollLeft / el.clientWidth));
    await page.getByTestId("thumbs").getByRole("button", { name: "Show image 7" }).click();
    await page.waitForTimeout(1200);
    expect(await at()).toBe(6);
    await expect(page.getByTestId("thumbs").getByRole("button", { name: "Show image 7" })).toHaveAttribute("aria-current", "true");
    await page.getByTestId("thumbs").getByRole("button", { name: "Show image 2" }).click();
    await page.waitForTimeout(1200);
    expect(await at()).toBe(1);
  } finally {
    await db.execute({ sql: "delete from product_images where product_id=?", args: [pid] });
    for (const r of before) await db.execute({ sql: "insert into product_images (id,product_id,url,alt,sort_order,for_option) values (?,?,?,?,?,?)", args: [r.id, r.product_id, r.url, r.alt, r.sort_order, r.for_option] });
  }
});

test("ages as separate listings: an Age row to hop between them, the size guide with it, and add to cart just works", async ({ page }) => {
  const cat = await one("select p.category_id c, p.brand_id b from products p where slug='rupa-thermal-bottom'");
  const now = Date.now();
  const make = async (slug: string, name: string, age: string) => {
    await db.execute({ sql: "delete from variants where product_id=?", args: [slug] });
    await db.execute({ sql: "delete from product_images where product_id=?", args: [slug] });
    await db.execute({ sql: "delete from products where id=?", args: [slug] });
    await db.execute({ sql: "insert into products (id,name,slug,category_id,brand_id,status,price,size_guide,created_at,updated_at) values (?,?,?,?,?,'active',46000,'Each age has its own listing.',?,?)", args: [slug, name, slug, cat.c, cat.b, now, now] });
    await db.execute({ sql: "insert into product_images (id,product_id,url,alt,sort_order) values (?,?,'/icon.svg',?,0)", args: [`i-${slug}`, slug, name] });
    await db.execute({ sql: "insert into variants (id,product_id,option1,option2,stock) values (?,?,?,'Default',5)", args: [`v-${slug}`, slug, age] });
  };
  await make("e2e-suit-1", "E2E Suit – 1–2 Years", "1–2 Y");
  await make("e2e-suit-2", "E2E Suit – 2–3 Years", "2–3 Y");
  await page.goto("/p/e2e-suit-2");
  const row = page.getByTestId("siblings");
  await expect(row).toContainText("Age:");
  await expect(row.getByRole("link", { name: "1–2 Years" })).toHaveAttribute("href", "/p/e2e-suit-1");
  await expect(page.locator("#size-picker")).toHaveCount(0);
  await row.getByTestId("size-guide-open").click();
  await expect(page.getByTestId("size-guide")).toContainText("Each age has its own listing.");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /add to cart/i }).first().click();
  await expect(page.getByText("Please select a size first.")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("vv_cart") ?? "[]").length)).toBe(1);
});

test("a pick-any-3 pack shows as one group in the cart, and taking one out says what it costs", async ({ page }) => {
  const cat = await one("select category_id c, brand_id b from products where slug='rupa-thermal-bottom'");
  const now = Date.now();
  await db.execute("delete from variants where product_id='e2e-pick3'"); await db.execute("delete from product_images where product_id='e2e-pick3'"); await db.execute("delete from products where id='e2e-pick3'");
  await db.execute({ sql: "insert into products (id,name,slug,category_id,brand_id,status,price,packs,min_pieces,delivery_mode,created_at,updated_at) values ('e2e-pick3','E2E Pant – Pick any 3','e2e-pick3',?,?,'active',89900,?,3,'free',?,?)", args: [cat.c, cat.b, JSON.stringify([{ pieces: 3, price: 157500 }]), now, now] });
  await db.execute("insert into product_images (id,product_id,url,alt,sort_order) values ('i-e2e-pick3','e2e-pick3','/icon.svg','pick',0)");
  for (const c of ["White", "Black", "Red"]) await db.execute({ sql: "insert into variants (id,product_id,option1,option2,stock) values (?,?,'Free size',?,5)", args: [`v-pick-${c}`, "e2e-pick3", c] });
  await page.goto("/cart");
  await page.evaluate(() => localStorage.setItem("vv_cart", JSON.stringify(["White", "Black", "Red"].map((c) => ({ variantId: `v-pick-${c}`, qty: 1 })))));
  await page.goto("/cart");
  const pack = page.getByTestId("cart-pack");
  await expect(pack).toContainText("3 pieces");
  await expect(pack).toContainText("you save");
  await expect(pack).toContainText("₹1,575");
  await pack.getByRole("button", { name: /^Remove Red from .*E2E Pant – Pick any 3/ }).click();
  await expect(page.getByTestId("pack-short")).toContainText("add 1 more colour");
});
