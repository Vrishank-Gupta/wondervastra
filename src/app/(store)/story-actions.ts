"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { clientIp, rateLimit } from "@/lib/auth";
import { dispatch } from "@/lib/notifications";
import { getSettings } from "@/lib/settings";
import { cleanStory } from "@/lib/stories";
import { escapeHtml, newId } from "@/lib/utils";

/** Anyone can share how their thermals were, order or no order. It waits for the owner to approve it. */
export async function submitStory(input: Record<string, unknown>): Promise<{ error?: string; ok?: boolean }> {
  if (typeof input?.website === "string" && input.website) return { ok: true }; // a bot filled the hidden field
  const { f, errors } = cleanStory(input ?? {});
  if (errors.length) return { error: `Please fill in: ${errors.join(", ")}.` };
  // Generous per connection: customers at the counter on the shop's Wi-Fi all share one.
  const ip = await clientIp();
  if (!(await rateLimit(`story:${ip}`, 20, 60 * 60_000))) return { error: "Thank you! You've shared a few already. Please try again in an hour." };
  if (f.productId) {
    const [p] = await db.select({ name: schema.products.name }).from(schema.products).where(eq(schema.products.id, f.productId));
    if (p) f.product = p.name; else f.productId = null;
  }
  const id = newId();
  await db.insert(schema.stories).values({ id, ...f, source: "form", status: "pending" });
  revalidatePath("/admin/reviews");
  const s = await getSettings();
  if (s.adminAlertEmail) {
    await dispatch({
      event: "admin_new_story",
      email: {
        to: s.adminAlertEmail,
        subject: `New customer feedback: ${f.rating}★ from ${f.name}`,
        html: `<p><b>${escapeHtml(f.name)}</b>${f.city ? `, ${escapeHtml(f.city)}` : ""} gave ${f.rating}★${f.product ? ` for ${escapeHtml(f.product)}` : ""}.</p>`
          + `${f.title ? `<p><b>${escapeHtml(f.title)}</b></p>` : ""}<p>${escapeHtml(f.body).replace(/\n/g, "<br>")}</p>`
          + `<p>Open Seller admin → Reviews & feedback to publish it or show it on the home page.</p>`,
      },
    }).catch(() => {});
  }
  return { ok: true };
}
