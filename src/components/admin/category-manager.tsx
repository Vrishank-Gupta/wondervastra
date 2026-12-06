"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, CornerDownRight, Loader2, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import { deleteCategory, saveCategory } from "@/app/admin/actions";
import { RANGE_SIZE_SETS } from "@/lib/listing-presets";
import { audienceValue, whoSet, type Who } from "@/lib/ranges";

/** "men", "women", "kids", "all", or several joined by commas ("men,women"). */
type Audience = string;
type Cat = {
  id?: string; name: string; tagline: string; image: string; accent: string; sortOrder: number; active: boolean; comingSoon: boolean;
  parentId: string | null; audience: Audience | null; sizes: string[]; slug?: string; count?: number; /** Listings saved as drafts, not yet in the store. */ drafts?: number; guessed?: Audience;
};
const NEW: Cat = { name: "", tagline: "", image: "", accent: "#E8DFCF", sortOrder: 100, active: true, comingSoon: false, parentId: null, audience: null, sizes: [] };
const FOR: { key: Who; label: string }[] = [{ key: "men", label: "Men" }, { key: "women", label: "Women" }, { key: "kids", label: "Kids" }];
const groupNames = (a: Audience | null | undefined) => FOR.filter((x) => whoSet(a).includes(x.key)).map((x) => x.label);

/** Sizes as taps: ready-made lists, plus any size typed by hand. */
function SizePicker({ sizes, onChange, inherited }: { sizes: string[]; onChange: (s: string[]) => void; inherited: string[] }) {
  const [custom, setCustom] = useState("");
  const add = () => { const v = custom.trim(); if (v && !sizes.some((s) => s.toLowerCase() === v.toLowerCase())) onChange([...sizes, v]); setCustom(""); };
  return (
    <div>
      {sizes.length > 0 ? (
        <ul className="mb-2 flex flex-wrap gap-1.5" aria-label="Sizes in this category">
          {sizes.map((s) => (
            <li key={s} className="flex items-center gap-1 rounded-full border border-ink bg-ink py-1 pr-1 pl-3 text-sm text-white">
              {s}<button type="button" aria-label={`Remove size ${s}`} className="grid size-6 place-items-center rounded-full hover:bg-white/20" onClick={() => onChange(sizes.filter((x) => x !== s))}><X size={13} /></button>
            </li>
          ))}
          <li><button type="button" className="px-2 py-1 text-xs underline" onClick={() => onChange([])}>Clear all</button></li>
        </ul>
      ) : <p className="mb-2 text-xs text-ink-soft">{inherited.length ? `Uses the sizes of the category it sits inside: ${inherited.join(", ")}.` : "No sizes yet. Tap a ready-made list, or type your own."}</p>}
      <div className="flex flex-wrap gap-1.5">
        {RANGE_SIZE_SETS.map((set) => (
          <button key={set.label} type="button" title={set.sizes.join(", ")} className="rounded-full border border-line px-3 py-1.5 text-xs font-medium hover:border-ink"
            onClick={() => onChange([...sizes, ...set.sizes.filter((x) => !sizes.includes(x))])}>+ {set.label}</button>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input className="input max-w-56 py-2" aria-label="Type a size" placeholder="Type a size, e.g. 2–3 Y" value={custom} maxLength={30}
          onChange={(e) => setCustom(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} />
        <button type="button" className="btn btn-white btn-sm" onClick={add}>Add size</button>
      </div>
    </div>
  );
}

export function CategoryManager({ categories }: { categories: Cat[] }) {
  const router = useRouter();
  const [edit, setEdit] = useState<Cat | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  // The form opens at the top of the page, so bring it into view when it opens from a group further down.
  const formRef = useRef<HTMLFormElement>(null);
  const editing = edit ? `${edit.id ?? "new"}-${edit.parentId ?? ""}-${edit.id ? "" : edit.audience ?? ""}` : "";
  useEffect(() => { if (editing) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [editing]);
  const mains = categories.filter((c) => !c.parentId);
  const subsOf = (id?: string) => categories.filter((c) => c.parentId === id);
  const parent = edit?.parentId ? categories.find((c) => c.id === edit.parentId) : null;
  // A range with sub-ranges of its own must stay a main range.
  const canNest = !edit?.id || subsOf(edit.id).length === 0;

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    setBusy(true);
    const r = await saveCategory({
      id: edit.id, name: edit.name, tagline: edit.tagline || null, image: edit.image || null, accent: edit.accent, sortOrder: Number(edit.sortOrder) || 0,
      active: edit.active, comingSoon: edit.comingSoon, parentId: edit.parentId, audience: edit.audience, sizes: edit.sizes,
    });
    setBusy(false);
    if (r.error) setError(r.error); else { setEdit(null); setError(""); router.refresh(); }
  };

  // A main category counts its sub-categories' listings too.
  const total = (c: Cat) => (c.count ?? 0) + subsOf(c.id).reduce((a, x) => a + (x.count ?? 0), 0);
  // A type's drafts are counted on its own row only; a category's row counts its own.
  const draftsIn = (c: Cat) => c.drafts ?? 0;
  // Hidden categories (not ticked "Visible in store") go in one list at the bottom, not under every group.
  const visibleMains = mains.filter((m) => m.active);
  const hiddenMains = mains.filter((m) => !m.active);
  const row = (c: Cat, sub = false) => (
    <div key={c.id} className={`flex items-center gap-3 ${sub ? "py-2 pl-2" : "p-3"}`} data-testid="category-row">
      {sub ? <CornerDownRight size={16} className="shrink-0 text-ink-soft" aria-hidden /> : (
        <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-sm border border-line" style={{ background: c.accent }}>{c.image && <Image src={c.image} alt="" fill sizes="56px" className="object-cover" />}</span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{c.name}</p>
        {!sub && groupNames(c.audience ?? c.guessed ?? "all").length > 1 && <p className="text-xs font-medium text-madder">Shows under {groupNames(c.audience ?? c.guessed ?? "all").join(" and ")}</p>}
        <p className="text-xs text-ink-soft">
          {total(c)} live listing{total(c) === 1 ? "" : "s"}{!sub && subsOf(c.id).length > 0 && total(c) > (c.count ?? 0) ? " (with the types inside)" : ""}{!c.active && " · hidden"}{c.active && c.comingSoon && total(c) === 0 && " · shown as Coming soon"}{c.active && !c.comingSoon && total(c) === 0 && " · hidden until a listing is published"}
          {c.sizes.length > 0 && ` · sizes ${c.sizes.length > 4 ? `${c.sizes[0]} to ${c.sizes[c.sizes.length - 1]}` : c.sizes.join(", ")}`}
        </p>
        {draftsIn(c) > 0 && <Link href="/admin/products?status=draft" className="mt-0.5 inline-block text-xs font-semibold text-madder underline underline-offset-2">{draftsIn(c)} draft{draftsIn(c) === 1 ? "" : "s"} waiting to be published</Link>}
        {c.active && <Link href={`/admin/products/new?category=${c.id}`} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2"><Plus size={12} aria-hidden /> Add a listing</Link>}
      </div>
      <button aria-label={`Edit ${c.name}`} className="grid size-10 place-items-center" onClick={() => { setEdit(c); setError(""); }}><Pencil size={16} /></button>
      {confirmDelete === c.id
        ? <span className="flex gap-1"><button className="btn btn-red btn-sm" onClick={async () => { const r = await deleteCategory(c.id!); setConfirmDelete(null); if (r.error) setError(r.error); else router.refresh(); }}>Delete</button><button className="btn btn-white btn-sm" onClick={() => setConfirmDelete(null)}>Keep</button></span>
        : <button aria-label={`Delete ${c.name}`} className="grid size-10 place-items-center hover:text-clay" onClick={() => setConfirmDelete(c.id!)}><Trash2 size={16} /></button>}
    </div>
  );

  return (
    <div className="space-y-4">
      {error && <p className="rounded-sm bg-clay-soft p-3 text-sm font-medium" role="alert">{error}</p>}
      {edit && (
        <form ref={formRef} className="scroll-mt-20 grid gap-4 rounded-sm border border-line bg-white p-4 sm:grid-cols-2" onSubmit={save} data-testid="category-form">
          <p className="font-medium sm:col-span-2">{edit.id ? `Edit ${edit.name}` : parent ? `New type inside ${parent.name}` : `New category for ${FOR.find((x) => x.key === edit.audience)?.label ?? "everyone"}`}</p>
          <div><label className="label" htmlFor="cn">Name</label><input id="cn" className="input" required minLength={2} maxLength={60} placeholder={parent ? "e.g. Ankle socks" : `e.g. ${edit.audience === "women" ? "Women's" : edit.audience === "kids" ? "Kids'" : "Men's"} Underwear`} value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
          <div>
            <label className="label" htmlFor="cp">Sits inside</label>
            <select id="cp" className="input" value={edit.parentId ?? ""} disabled={!canNest} onChange={(e) => setEdit({ ...edit, parentId: e.target.value || null })}>
              <option value="">Nothing: it&apos;s a category of its own</option>
              {mains.filter((m) => m.id !== edit.id).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            {!canNest && <p className="mt-1 text-xs text-ink-soft">It has types inside it, so it stays a category of its own.</p>}
          </div>
          <fieldset className="sm:col-span-2">
            <legend className="label">Who is it for? <span className="font-normal text-ink-soft">Customers find it under each group you tick. Tick more than one for things like socks, for men and women.</span></legend>
            {(() => {
              // What's ticked: this category's own choice, else (for a type) its category's, else a guess from the name.
              const shown = whoSet(edit.audience ?? (parent ? parent.audience ?? parent.guessed : edit.guessed));
              return (
                <div className="flex flex-wrap gap-1.5">
                  {FOR.map((a) => {
                    const on = shown.includes(a.key);
                    return (
                      <button key={a.key} type="button" role="checkbox" aria-checked={on} className={`flex min-h-11 items-center gap-2 rounded-sm border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-white" : "border-line bg-white"}`}
                        onClick={() => {
                          // At least one group stays ticked: unticking the last one would leave the category nowhere in the menu.
                          if (on && shown.length === 1) { setError(`Tick another group first, then untick ${a.label}. A category needs at least one.`); return; }
                          setError("");
                          setEdit({ ...edit, audience: audienceValue(on ? shown.filter((x) => x !== a.key) : [...shown, a.key]) });
                        }}>
                        <span className={`grid size-4 place-items-center rounded-[3px] border ${on ? "border-white" : "border-ink-soft"}`} aria-hidden>{on && <Check size={12} />}</span>{a.label}
                      </button>
                    );
                  })}
                </div>
              );
            })()}
            {!edit.audience && parent && <p className="mt-1 text-xs text-ink-soft">Same as {parent.name} unless you change it.</p>}
          </fieldset>
          <div className="sm:col-span-2">
            <p className="label">Sizes <span className="font-normal text-ink-soft">Offered as taps when you add a listing here</span></p>
            <SizePicker sizes={edit.sizes} onChange={(sizes) => setEdit({ ...edit, sizes })} inherited={parent?.sizes ?? []} />
          </div>
          <div><label className="label" htmlFor="ct">Short line <span className="font-normal text-ink-soft">(optional)</span></label><input id="ct" className="input" maxLength={120} placeholder="e.g. Soft cotton, all-day comfort" value={edit.tagline} onChange={(e) => setEdit({ ...edit, tagline: e.target.value })} /></div>
          <div><label className="label" htmlFor="co">Position in lists <span className="font-normal text-ink-soft">(smaller shows first)</span></label><input id="co" className="input" type="number" value={edit.sortOrder} onChange={(e) => setEdit({ ...edit, sortOrder: Number(e.target.value) })} /></div>
          <div className="sm:col-span-2">
            <span className="label">Photo <span className="font-normal text-ink-soft">(for the home page tile; a listing&apos;s photo is used if empty)</span></span>
            <div className="flex items-center gap-3">
              {edit.image && <span className="relative h-20 w-16 overflow-hidden rounded-sm border border-line"><Image src={edit.image} alt="" fill sizes="64px" className="object-cover" /></span>}
              <label className="btn btn-white btn-sm cursor-pointer">{uploading ? <Loader2 size={14} className="animate-spin" aria-hidden /> : <Upload size={14} aria-hidden />} Upload
                <input type="file" accept="image/*" hidden onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setUploading(true);
                  const form = new FormData(); form.append("files", file);
                  const res = await fetch("/api/admin/upload", { method: "POST", body: form });
                  const json = await res.json().catch(() => ({ error: "The photo didn't upload." }));
                  setUploading(false);
                  if (res.ok) setEdit((c) => ({ ...c!, image: json.urls[0] })); else setError(json.error);
                }} />
              </label>
              {edit.image && <button type="button" className="text-xs underline" onClick={() => setEdit({ ...edit, image: "" })}>Remove</button>}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2"><input type="checkbox" className="size-5 accent-ink" checked={edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} /> Visible in store</label>
          <label className="flex items-start gap-2 text-sm font-medium sm:col-span-2"><input type="checkbox" className="mt-0.5 size-5 accent-ink" checked={edit.comingSoon} onChange={(e) => setEdit({ ...edit, comingSoon: e.target.checked })} />
            <span>Show as &ldquo;Coming soon&rdquo; before it has listings<span className="block text-xs font-normal text-ink-soft">Customers see it with a Coming soon label. It turns into a normal category by itself once a listing in it is on sale.</span></span>
          </label>
          <div className="flex gap-2 sm:col-span-2"><button className="btn btn-ink btn-sm" disabled={busy}>{busy ? "Saving…" : "Save"}</button><button type="button" className="btn btn-white btn-sm" onClick={() => { setEdit(null); setError(""); }}>Cancel</button></div>
        </form>
      )}
      {/* Grouped the way customers see the store: Men, Women, Kids (and ranges for everyone), each with its categories. */}
      {FOR.map((w) => {
        const inGroup = visibleMains.filter((m) => whoSet(m.audience ?? m.guessed ?? "all").includes(w.key));
        return (
          <section key={w.key} aria-label={w.label} className="space-y-2" data-testid={`group-${w.key}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink pb-1.5">
              <h2 className="text-lg font-bold">{w.label}</h2>
              {!edit && <button className="btn btn-white btn-sm" onClick={() => { setEdit({ ...NEW, audience: w.key, sortOrder: (inGroup.length + 1) * 10 }); setError(""); }}><Plus size={15} aria-hidden /> Add a category for {w.label}</button>}
            </div>
            {inGroup.length === 0 && <p className="text-sm text-ink-soft">No categories for {w.label.toLowerCase()} yet, e.g. &ldquo;{w.label === "Kids" ? "Kids'" : `${w.label}'s`} Thermals&rdquo; or &ldquo;{w.label === "Kids" ? "Kids'" : `${w.label}'s`} Underwear&rdquo;.</p>}
            <div className="grid gap-3 lg:grid-cols-2">
              {inGroup.map((m) => (
                <div key={m.id} className="rounded-sm border border-line bg-white">
                  {row(m)}
                  <div className="border-t border-line px-3 pb-2">
                    {subsOf(m.id).map((s) => row(s, true))}
                    <button className="mt-1 inline-flex min-h-10 items-center gap-1 text-sm font-medium underline underline-offset-2" onClick={() => { setEdit({ ...NEW, parentId: m.id!, sortOrder: (subsOf(m.id).length + 1) * 10 }); setError(""); }}>
                      <Plus size={14} aria-hidden /> Add a type inside {m.name}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
      {hiddenMains.length > 0 && (
        <details className="rounded-sm border border-line bg-white" data-testid="hidden-categories">
          <summary className="cursor-pointer p-3 text-sm font-semibold">Hidden categories ({hiddenMains.length}) <span className="font-normal text-ink-soft">Not shown to customers. Edit one and tick “Visible in store” to bring it back.</span></summary>
          <div className="grid gap-3 border-t border-line p-3 lg:grid-cols-2">
            {hiddenMains.map((m) => <div key={m.id} className="rounded-sm border border-line">{row(m)}{subsOf(m.id).length > 0 && <div className="border-t border-line px-3 pb-2">{subsOf(m.id).map((x) => row(x, true))}</div>}</div>)}
          </div>
        </details>
      )}
    </div>
  );
}
