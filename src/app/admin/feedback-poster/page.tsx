import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { feedbackQrSvg, feedbackUrl } from "@/lib/feedback-qr";
import { PrintButton } from "./print-button";

export const metadata: Metadata = { title: "Feedback QR poster", robots: { index: false, follow: false } };

/** An A4/A5 poster for the shop counter: customers scan it and land on the feedback form. */
export default async function FeedbackPoster() {
  await requireAdmin();
  const qr = await feedbackQrSvg();
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-white px-6 py-10 text-center print:min-h-0 print:py-10">
      <div className="mb-6 print:hidden"><PrintButton /></div>
      <p className="font-display text-3xl tracking-[0.18em] text-maroon">WONDERVASTRA</p>
      <h1 className="mt-8 text-5xl leading-tight text-maroon sm:text-7xl">Loved what you bought?</h1>
      <p className="mt-4 max-w-lg text-2xl">Scan to tell us how they were. It takes a minute and helps other families choose.</p>
      <div className="mt-10 w-[26rem] max-w-full border-[12px] border-gold-soft bg-white p-3" dangerouslySetInnerHTML={{ __html: qr }} role="img" aria-label="QR code for the feedback page" />
      <p className="mt-6 text-2xl font-medium">{feedbackUrl().replace(/^https?:\/\//, "")}</p>
      <p className="mt-10 text-base text-ink-soft">100% original brands, always below MRP</p>
    </div>
  );
}
