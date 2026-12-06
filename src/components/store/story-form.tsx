"use client";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { Camera, CheckCircle2, X } from "lucide-react";
import { submitStory } from "@/app/(store)/story-actions";
import { saveStory } from "@/app/admin/actions";
import { Stars } from "./order-actions-ui";

type Product = { id: string; name: string };
export type StoryDraft = { id?: string; name: string; city: string; phone: string; rating: number; title: string; body: string; productId: string; product: string; photo: string | null; boughtAt: "shop" | "online"; featured: boolean };
const EMPTY: StoryDraft = { name: "", city: "", phone: "", rating: 0, title: "", body: "", productId: "", product: "", photo: null, boughtAt: "shop", featured: true };

/**
 * The story form. On the public page anyone can share how their thermals were (no order needed); in admin
 * the owner types in feedback that came by WhatsApp or at the shop, and can show it on the home page at once.
 */
export function StoryForm({ products, admin, initial, onDone }: { products: Product[]; admin?: boolean; initial?: StoryDraft; onDone?: () => void }) {
  const [f, setF] = useState<StoryDraft>(initial ?? EMPTY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);
  const bot = useRef<HTMLInputElement>(null);
  const set = (p: Partial<StoryDraft>) => setF((x) => ({ ...x, ...p }));
  const who = admin ? "Customer's" : "Your";
  const uid = useId(); // two forms can be open in admin (add + edit): keep their labels apart

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true); setError("");
    const fd = new FormData(); fd.append(admin ? "files" : "file", file);
    const r = await fetch(admin ? "/api/admin/upload" : "/api/story-photo", { method: "POST", body: fd }).then((x) => x.json()).catch(() => ({ error: "The photo didn't upload. Check your internet and try again." }));
    setUploading(false);
    const url = r.url ?? r.urls?.[0];
    if (url) set({ photo: url }); else setError(r.error ?? "The photo didn't upload.");
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError("");
    const other = f.productId === "other";
    const data = { ...f, productId: other ? "" : f.productId, product: other ? f.product : "", website: bot.current?.value ?? "" };
    const r = admin ? await saveStory(f.id ?? null, data) : await submitStory(data);
    setBusy(false);
    if (r.error) return setError(r.error);
    if (admin) { setF(EMPTY); onDone?.(); } else setDone(true);
  };

  if (done) return (
    <div className="rounded-lg border border-pine/30 bg-pine-soft p-6 text-center" role="status" data-testid="story-thanks">
      <CheckCircle2 className="mx-auto text-pine" size={40} aria-hidden />
      <p className="mt-3 font-display text-2xl">Thank you, {f.name.split(" ")[0]}!</p>
      <p className="mt-1 text-sm text-ink-soft">We read every message. Yours may appear on our home page once we&apos;ve had a look.</p>
    </div>
  );

  const field = "input";
  return (
    <form onSubmit={send} className="space-y-4" noValidate data-testid="story-form">
      <div>
        <p className="label">{admin ? "Stars they gave" : "How would you rate us?"} <span className="text-clay">*</span></p>
        <Stars value={f.rating} onChange={(n) => set({ rating: n })} label={admin ? "Stars they gave" : "Your rating"} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label className="label" htmlFor={`${uid}-name`}>{who} name <span className="text-clay">*</span></label>
          <input id={`${uid}-name`} className={field} value={f.name} maxLength={60} autoComplete={admin ? "off" : "name"} onChange={(e) => set({ name: e.target.value })} /></div>
        <div><label className="label" htmlFor={`${uid}-city`}>City or area <span className="text-ink-soft">(optional)</span></label>
          <input id={`${uid}-city`} className={field} value={f.city} maxLength={40} placeholder="e.g. Rohini, Delhi" onChange={(e) => set({ city: e.target.value })} /></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label className="label" htmlFor={`${uid}-prod`}>What did {admin ? "they" : "you"} buy? <span className="text-ink-soft">(optional)</span></label>
          <select id={`${uid}-prod`} className={field} value={f.productId} onChange={(e) => set({ productId: e.target.value })}>
            <option value="">Choose</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            <option value="other">Something else</option>
          </select>
          {f.productId === "other" && <input aria-label="What did you buy" className={`${field} mt-2`} value={f.product} maxLength={80} placeholder="e.g. Kids' thermal set" onChange={(e) => set({ product: e.target.value })} />}
        </div>
        <fieldset><legend className="label">Where did {admin ? "they" : "you"} buy?</legend>
          <div className="flex overflow-hidden rounded-sm border border-line">
            {([["shop", "At the shop"], ["online", "Online"]] as const).map(([v, l]) => (
              <button key={v} type="button" aria-pressed={f.boughtAt === v} onClick={() => set({ boughtAt: v })} className={`min-h-12 flex-1 px-3 text-sm font-medium ${f.boughtAt === v ? "bg-ink text-white" : "bg-white"}`}>{l}</button>
            ))}
          </div>
        </fieldset>
      </div>
      <div><label className="label" htmlFor={`${uid}-title`}>In a few words <span className="text-ink-soft">(optional)</span></label>
        <input id={`${uid}-title`} className={field} value={f.title} maxLength={80} placeholder="e.g. Kept my son warm all winter" onChange={(e) => set({ title: e.target.value })} /></div>
      <div><label className="label" htmlFor={`${uid}-body`}>{admin ? "What they said" : "Tell us about it"} <span className="text-clay">*</span></label>
        <textarea id={`${uid}-body`} className={`${field} min-h-32`} value={f.body} maxLength={1200} placeholder={admin ? "Paste or type their words" : "Fit, warmth, softness, how the kids liked it..."} onChange={(e) => set({ body: e.target.value })} /></div>
      <div>
        <p className="label">A photo <span className="text-ink-soft">(optional{admin ? "" : ", e.g. wearing it"})</span></p>
        {f.photo ? (
          <div className="relative h-36 w-28 overflow-hidden rounded-sm border border-line">
            <Image src={f.photo} alt="Your photo" fill sizes="112px" className="object-cover" />
            <button type="button" aria-label="Remove photo" className="absolute top-1 right-1 grid size-7 place-items-center rounded-full bg-white/90" onClick={() => set({ photo: null })}><X size={15} /></button>
          </div>
        ) : (
          <label className="btn btn-white btn-sm cursor-pointer">
            <Camera size={16} aria-hidden />{uploading ? "Uploading…" : "Add a photo"}
            <input type="file" accept="image/*" className="sr-only" disabled={uploading} onChange={(e) => upload(e.target.files?.[0])} />
          </label>
        )}
      </div>
      {!admin && (
        <div><label className="label" htmlFor={`${uid}-phone`}>Mobile <span className="text-ink-soft">(optional, never shown. Only so we can thank you)</span></label>
          <input id={`${uid}-phone`} className={field} inputMode="tel" autoComplete="tel" value={f.phone} maxLength={15} onChange={(e) => set({ phone: e.target.value })} /></div>
      )}
      {admin && (
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <input type="checkbox" className="size-5 accent-ink" checked={f.featured} onChange={(e) => set({ featured: e.target.checked })} /> Show on home page
        </label>
      )}
      <input ref={bot} name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && <p className="rounded-sm bg-clay-soft p-3 text-sm text-clay" role="alert">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button className="btn btn-ink" disabled={busy || uploading}>{busy ? "Saving…" : admin ? (f.id ? "Save changes" : "Add story") : "Share my experience"}</button>
        {admin && onDone && f.id && <button type="button" className="btn btn-white" onClick={onDone}>Cancel</button>}
      </div>
    </form>
  );
}
