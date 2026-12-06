// Only the QR maths and the SVG writer: the package's main entry also loads PNG and terminal output
// (zlib, streams), which Cloudflare's servers don't need.
import { create } from "qrcode/lib/core/qrcode";
import { render } from "qrcode/lib/renderer/svg-tag";

/** The public feedback page, for the link and QR code at the shop. */
export const feedbackUrl = () => `${(process.env.NEXT_PUBLIC_SITE_URL || "https://wondervastra.in").replace(/\/$/, "")}/feedback`;

/** The QR code as an SVG (scales to any print size). */
export async function feedbackQrSvg() {
  return render(create(feedbackUrl(), { errorCorrectionLevel: "M" }), { margin: 0, color: { dark: "#111111ff", light: "#ffffffff" } });
}
