import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/auth";
import { MAX_UPLOAD_BYTES, saveImage } from "@/lib/storage";

/** One photo for a customer story (the form is public, so it's limited per visitor). */
export async function POST(req: Request) {
  if (!(await rateLimit(`story-photo:${await clientIp()}`, 30, 60 * 60_000))) return NextResponse.json({ error: "Too many photos. Please try again in an hour." }, { status: 429 });
  const f = (await req.formData()).get("file");
  if (!(f instanceof File)) return NextResponse.json({ error: "Choose a photo." }, { status: 400 });
  if (f.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: `That photo is too big. Try one under ${MAX_UPLOAD_BYTES / 1024 / 1024} MB.` }, { status: 413 });
  try { return NextResponse.json({ url: await saveImage(Buffer.from(await f.arrayBuffer())) }); }
  catch { return NextResponse.json({ error: "That file couldn't be read as a photo. Use a JPG, PNG or WebP." }, { status: 400 }); }
}
