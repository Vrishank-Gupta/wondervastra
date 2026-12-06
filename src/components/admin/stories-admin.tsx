"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Home, Star } from "lucide-react";
import { reviewToHome, storyAction } from "@/app/admin/actions";
import { StoryForm, type StoryDraft } from "@/components/store/story-form";

export type AdminStory = {
  id: string; name: string; city: string | null; phone: string | null; rating: number; title: string | null; body: string;
  product: string | null; productId: string | null; photo: string | null; boughtAt: "shop" | "online" | "order";
  source: "form" | "admin" | "review"; status: "pending" | "approved" | "rejected"; featured: boolean; createdAt: number;
};
type Product = { id: string; name: string };

/** How many the home page carousel shows (lib/stories.ts homeStories). */
const HOME_MAX = 12;
const WHERE = { shop: "Bought at the shop", online: "Bought online", order: "Verified order" } as const;
const FROM = { form: "Sent by the customer", admin: "Added by you", review: "From an order review" } as const;

/** One story with plain one-tap buttons: show on home page, publish or hide, edit, delete. */
function Row({ s, products, homeCount }: { s: AdminStory; products: Product[]; homeCount: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [sure, setSure] = useState(false);
  const [err, setErr] = useState("");
  const go = async (what: Parameters<typeof storyAction>[1]) => {
    setBusy(true); setErr("");
    const r = await storyAction(s.id, what);
    setBusy(false);
    if (r.error) setErr(r.error); else router.refresh();
  };
  if (editing) {
    const draft: StoryDraft = {
      id: s.id, name: s.name, city: s.city ?? "", phone: s.phone ?? "", rating: s.rating, title: s.title ?? "", body: s.body,
      productId: s.productId ?? (s.product ? "other" : ""), product: s.productId ? "" : s.product ?? "", photo: s.photo,
      boughtAt: s.boughtAt === "online" ? "online" : "shop", featured: s.featured,
    };
    return <li className="py-4"><StoryForm admin products={products} initial={draft} onDone={() => { setEditing(false); router.refresh(); }} /></li>;
  }
  const chip = s.status === "pending" ? ["bg-sand-soft", "Waiting for you"] : s.status === "rejected" ? ["bg-line", "Hidden"] : s.featured ? ["bg-pine-soft text-pine", "On home page"] : ["bg-gold-soft", "Published"];
  return (
    <li className="flex gap-3 py-4 text-sm" data-testid="admin-story">
      {s.photo && <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-sm border border-line"><Image src={s.photo} alt="" fill sizes="64px" className="object-cover" /></div>}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <b>{s.name}</b>{s.city && <span className="text-ink-soft">{s.city}</span>}
          <span className="flex" aria-label={`${s.rating} out of 5`}>{Array.from({ length: s.rating }).map((_, i) => <Star key={i} size={13} className="fill-ink" aria-hidden />)}</span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${chip[0]}`}>{chip[1]}</span>
        </div>
        <p className="mt-0.5 text-xs text-ink-soft">{[s.product, WHERE[s.boughtAt], FROM[s.source], s.phone && `Mobile ${s.phone}`, new Date(s.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })].filter(Boolean).join(" · ")}</p>
        {s.title && <p className="mt-1.5 font-medium">{s.title}</p>}
        <p className="mt-1 whitespace-pre-line text-ink-soft">{s.body}</p>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {s.featured
            ? <><button className="btn btn-white btn-sm" disabled={busy} onClick={() => go("unhome")}>Take off home page</button>
                {homeCount > 1 && <button className="btn btn-white btn-sm" disabled={busy} onClick={() => go("first")}>Show first</button>}</>
            : <button className="btn btn-ink btn-sm" disabled={busy} onClick={() => go("home")}><Home size={14} aria-hidden />Show on home page</button>}
          {s.status !== "approved" && !s.featured && <button className="btn btn-white btn-sm" disabled={busy} onClick={() => go("publish")}>Publish only</button>}
          {s.status !== "rejected" && <button className="btn btn-white btn-sm" disabled={busy} onClick={() => go("hide")}>Hide</button>}
          {s.source !== "review" && <button className="btn btn-white btn-sm" disabled={busy} onClick={() => setEditing(true)}>Edit</button>}
          {sure
            ? <><span className="text-xs">Delete for good?</span><button className="btn btn-red btn-sm" disabled={busy} onClick={() => go("delete")}>Yes, delete</button><button className="btn btn-white btn-sm" onClick={() => setSure(false)}>No</button></>
            : <button className="btn btn-white btn-sm" disabled={busy} onClick={() => setSure(true)}>Delete</button>}
        </div>
        {err && <p className="mt-1.5 text-xs text-clay" role="alert">{err}</p>}
      </div>
    </li>
  );
}

export function StoriesAdmin({ stories, products }: { stories: AdminStory[]; products: Product[] }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const homeCount = stories.filter((s) => s.featured).length;
  const groups: [string, AdminStory[]][] = [
    ["Waiting for you", stories.filter((s) => s.status === "pending")],
    [`On the home page (${homeCount})${homeCount > HOME_MAX ? `: the home page shows the first ${HOME_MAX}; use Show first to choose` : ""}`, stories.filter((s) => s.featured && s.status === "approved")],
    ["Published, not on the home page", stories.filter((s) => !s.featured && s.status === "approved")],
    ["Hidden", stories.filter((s) => s.status === "rejected")],
  ];
  return (
    <div>
      <div className="mb-3">
        {adding
          ? <div className="rounded-sm border border-line p-4"><p className="mb-3 font-medium">Add feedback you got on WhatsApp or at the shop</p><StoryForm admin products={products} onDone={() => { setAdding(false); router.refresh(); }} /><button className="btn btn-white btn-sm mt-2" onClick={() => setAdding(false)}>Close</button></div>
          : <button className="btn btn-white btn-sm" onClick={() => setAdding(true)}>+ Add a story</button>}
      </div>
      {stories.length === 0 && <p className="py-4 text-sm text-ink-soft">No stories yet. Share the link or print the QR code above, and they&apos;ll arrive here for you to publish.</p>}
      {groups.filter(([, list]) => list.length).map(([title, list]) => (
        <div key={title} className="mt-3">
          <h3 className="text-xs font-bold tracking-[0.08em] text-ink-soft uppercase">{title}</h3>
          <ul className="divide-y divide-ink/10">{list.map((s) => <Row key={s.id} s={s} products={products} homeCount={homeCount} />)}</ul>
        </div>
      ))}
    </div>
  );
}

/** On an order review: put it on the home page carousel (once it has words). */
export function ReviewToHome({ id, onHome }: { id: string; onHome: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (onHome) return <span className="rounded-full bg-pine-soft px-2 py-0.5 text-xs font-medium text-pine">On home page</span>;
  return (
    <span className="flex items-center gap-2">
      <button className="btn btn-white btn-sm" disabled={busy} onClick={async () => { setBusy(true); const r = await reviewToHome(id); setBusy(false); if (r.error) setErr(r.error); else router.refresh(); }}><Home size={14} aria-hidden />Show on home page</button>
      {err && <span className="text-xs text-clay">{err}</span>}
    </span>
  );
}
