"use client";
import { SizeChartEditor, type SizeTable } from "./size-chart-editor";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Camera, Check, ChevronDown, Circle, Loader2, Plus, Star, Trash2, Upload, X } from "lucide-react";
import { saveProduct } from "@/app/admin/actions";
import { COLOURS, SIZE_SETS, TYPICAL_HEIGHTS, autoShortDescription, colourHex, presetFor, type SizeSet } from "@/lib/listing-presets";
import { Panel } from "./ui";
import type { FormCategory } from "@/lib/catalog";
import { comboName, parseCombo, swatchFor } from "@/lib/combos";
import { isBottom, isTop, pieceChoices, splitPiece } from "@/lib/sets";
import { withBrand } from "@/lib/utils";
import { whoSet } from "@/lib/ranges";

type Variant = { id?: string; sku: string; option1: string; option2: string; colorHex: string; price: string; mrp?: string; minPrice?: string; stock: string; active: boolean;
  /** A combo: the single colours its stock follows ("Lux Lyra … White + … Black · 3 available now"). */
  linkedTo?: string };
export type ProductFormData = {
  id?: string; name: string; slug: string; shortDescription: string; description: string; categoryId: string; brandId: string; status: "draft" | "active" | "archived";
  price: string; compareAtPrice: string; tags: string; featured: boolean; material: string; care: string; sizeChart?: SizeTable[]; sizeGuide: string;
  option1Label: string; option2Label: string; deliveryMode: "free" | "flat"; deliveryCharge: string; codAllowed: boolean; returnable: boolean;
  forceOutOfStock: boolean; comingSoon: boolean; launchNote: string; showStockCount: boolean; maxPerOrder: string; maxPerCustomer: string; lowStockThreshold: string; minPieces?: string; comboAbove?: string; hsnCode: string; seoTitle: string; seoDescription: string;
  /** forOption: the colour or piece a photo shows (a variant's option2); empty means every variant. */
  images: { url: string; alt: string; forOption?: string | null }[]; variants: Variant[];
  /** Height in cm per size, e.g. { "4–6 Y": "104–116" }. */
  sizeHeights: Record<string, string>;
  /** Make-your-own packs: pieces and pack price (₹), as typed. */
  packs?: { pieces: string; price: string }[];
};
const paise = (s: string) => Math.round(Number(s) * 100);
const optInt = (s: string) => (s.trim() ? Math.floor(Number(s)) : null);
const FREE = "Free size", PLAIN = "Default";
const key = (size: string, colour: string) => `${size}|${colour}`;
const uniq = (xs: string[]) => [...new Set(xs)];
const tagList = (s: string) => s.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);

function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 py-1">
      <input type="checkbox" className="mt-0.5 size-4 accent-ink" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="text-sm"><b>{label}</b>{hint && <span className="block text-xs text-ink-soft">{hint}</span>}</span>
    </label>
  );
}
/** A tappable choice. Big enough for a thumb, clearly on or off. */
/** Ready-made pack sizes offered as taps when a listing's option is named "Pack". */
const PACK_CHOICES = ["Pack of 2", "Pack of 3", "Pack of 4", "Pack of 5", "Pack of 6", "Pack of 10"];

function Chip({ on, onClick, children, label, swatch }: { on: boolean; onClick: () => void; children: React.ReactNode; label?: string; swatch?: string }) {
  return (
    <button type="button" aria-pressed={on} aria-label={label} onClick={onClick}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
      {swatch && <span className="size-4 shrink-0 rounded-full border border-black/15" style={{ background: swatch }} aria-hidden />}
      {children}
      {on && <Check size={14} aria-hidden />}
    </button>
  );
}
function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-sm border border-line bg-white p-4">
      <h2 className="flex items-baseline gap-2 font-sans text-base font-semibold tracking-normal">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-xs text-white">{n}</span>{title}
      </h2>
      {hint && <p className="mt-0.5 pl-8 text-xs text-ink-soft">{hint}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function ProductForm({ initial, categories, brands, startCategory }: { initial: ProductFormData; categories: FormCategory[]; brands: { id: string; name: string; isHouse: boolean }[]; /** New listing opened from a category's "Add a listing": pick it, with its sizes and fabric defaults. */ startCategory?: string }) {
  const router = useRouter();
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const camRef = useRef<HTMLInputElement>(null);
  const set = <K extends keyof ProductFormData>(k: K, v: ProductFormData[K]) => setF((x) => ({ ...x, [k]: v }));

  // Sizes × colours is the model the seller thinks in; variants are derived from it on save.
  const live = initial.variants.filter((v) => v.active).length ? initial.variants.filter((v) => v.active) : initial.variants;
  const [sizes, setSizes] = useState<string[]>(() => uniq(live.map((v) => v.option1)).filter((s) => s !== FREE));
  const [colours, setColours] = useState<{ name: string; hex: string }[]>(() =>
    // Packs ("Pack of 4") have no colour, so no swatch is guessed for them.
    uniq(live.map((v) => v.option2)).filter((c) => c !== PLAIN).map((c) => ({ name: c, hex: live.find((v) => v.option2 === c)?.colorHex || (/^packs?$/i.test(initial.option2Label.trim()) ? "" : colourHex(c)) })));
  const [stock, setStock] = useState<Record<string, string>>(() => Object.fromEntries(initial.variants.map((v) => [key(v.option1, v.option2), v.active ? v.stock : "0"])));
  const [meta, setMeta] = useState<Record<string, { id?: string; sku: string; price: string; mrp: string; minPrice: string }>>(() => Object.fromEntries(initial.variants.map((v) => [key(v.option1, v.option2), { id: v.id, sku: v.sku, price: v.price, mrp: v.mrp ?? "", minPrice: v.minPrice ?? "" }])));
  const [customSize, setCustomSize] = useState("");
  const [customColour, setCustomColour] = useState("");
  const [fillAll, setFillAll] = useState("");
  // Kids' sizes carry a height in cm too. New listings start from typical heights; the seller corrects them to the brand's chart.
  const [heights, setHeights] = useState<Record<string, string>>(() => ({ ...(initial.sizeHeights ?? {}) }));
  const heightOf = (s: string) => heights[s] ?? (initial.id ? "" : TYPICAL_HEIGHTS[s] ?? "");

  const category = categories.find((c) => c.id === f.categoryId);
  const parentCat = categories.find((c) => c.id === category?.parentId);
  const preset = useMemo(() => presetFor(`${parentCat?.name ?? ""} ${category?.name ?? ""}`), [category?.name, parentCat?.name]);
  const tags = tagList(f.tags);
  const audiences = preset.audiences ?? [];
  const chosenAudience = audiences.filter((a) => tags.includes(a.tag));
  // Size chips on offer: the set(s) that fit this category and audience, plus anything already chosen.
  const sizeSets: SizeSet[] = chosenAudience.length ? uniq(chosenAudience.map((a) => a.sizes)) as SizeSet[] : preset.audiences ? ["kids"] : [preset.sizes];
  // The category's own size list when it has one (set in Categories), else sizes that fit its kind.
  const sizeChoices = uniq([...(category?.sizes.length ? category.sizes : sizeSets.flatMap((s) => [...SIZE_SETS[s]])), ...sizes]).filter((s) => s !== FREE);
  const forKids = preset.kind === "kids" || whoSet(category?.audience).includes("kids");
  const colourChoices = [...COLOURS, ...colours.filter((c) => !COLOURS.some((k) => k.name === c.name))];

  const S = sizes.length ? sizes : [FREE];
  const C = colours.length ? colours.map((c) => c.name) : [PLAIN];
  // Prices are complete with the usual price, or with a price on every size of every piece (step 5);
  // then the listing's headline price is the lowest of them.
  const sizePrices = C.flatMap((c) => S.map((sz) => Number(meta[key(sz, c)]?.price) || 0));
  const allPriced = sizePrices.length > 0 && sizePrices.every((x) => x > 0);
  const effectivePrice = Number(f.price) > 0 ? f.price : allPriced ? String(Math.min(...sizePrices)) : "";
  // Combos: options whose stock follows other listings (shown instead of a stock box).
  const linked = Object.fromEntries(initial.variants.filter((v) => v.linkedTo).map((v) => [key(v.option1, v.option2), v.linkedTo!]));
  const totalStock = C.reduce((a, c) => a + S.reduce((b, s) => b + Number(stock[key(s, c)] || 0), 0), 0);

  // Adding the first real sizes to a Free-size listing: each new size starts with the Free-size price and MRP.
  const hadFree = useRef(initial.variants.some((v) => v.option1 === FREE));
  useEffect(() => {
    if (!hadFree.current || !sizes.length) return;
    setMeta((m) => {
      const next = { ...m };
      for (const c of C) for (const sz of sizes) {
        const from = m[key(FREE, c)], cur = next[key(sz, c)];
        if (from && !cur?.price && !cur?.mrp) next[key(sz, c)] = { ...(cur ?? { sku: "", minPrice: "" }), id: cur?.id, sku: cur?.sku ?? "", price: from.price, mrp: from.mrp, minPrice: cur?.minPrice ?? "" };
      }
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sizes.join("|")]);
  // Free-size stock that would come off sale once real sizes are listed.
  const freeStockLeft = sizes.length ? initial.variants.filter((v) => v.option1 === FREE && v.active).reduce((a, v) => a + Number(v.stock || 0), 0) : 0;

  function chooseCategory(id: string) {
    const cat = categories.find((c) => c.id === id);
    const parentName = categories.find((c) => c.id === cat?.parentId)?.name ?? "";
    const p = presetFor(`${parentName} ${cat?.name ?? ""}`);
    setF((x) => ({
      ...x, categoryId: id,
      material: x.material || p.material, care: x.care || p.care, hsnCode: x.hsnCode || p.hsn,
      tags: uniq([...tagList(x.tags), ...p.tags]).join(", "),
    }));
    // A category with its own size list starts the listing with all of them; untick any you don't have.
    // Only on a new listing: on a saved Free-size listing this would quietly replace its stocked Free-size options.
    if (!initial.id && !sizes.length && cat?.sizes.length) setSizes(cat.sizes.filter((s) => s !== FREE));
    else if (!initial.id && !sizes.length && !p.audiences) setSizes([...SIZE_SETS[p.sizes]].filter((s) => s !== FREE));
    // A new thermal listing starts as pieces: Top and Bottom, with the set offered automatically.
    if (p.pieces && !initial.id && !colours.length) {
      setF((x) => ({ ...x, option2Label: "Piece" }));
      setColours([{ name: "Top", hex: "" }, { name: "Bottom", hex: "" }]);
    }
  }
  useEffect(() => {
    if (startCategory && !initial.id) chooseCategory(startCategory);
    // Once, when the form opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function toggleAudience(tag: string) {
    const on = tags.includes(tag);
    const next = on ? tags.filter((t) => t !== tag) : [...tags, tag];
    set("tags", next.join(", "));
    const a = audiences.find((x) => x.tag === tag);
    // First audience picked fills in its usual sizes; the seller can untick any.
    if (!on && a && !sizes.length) setSizes([...SIZE_SETS[a.sizes]]);
  }
  const toggleSize = (s: string) => setSizes((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : sizeChoices.filter((c) => c === s || xs.includes(c)).concat(xs.filter((x) => !sizeChoices.includes(x)))));
  const toggleColour = (c: { name: string; hex: string }) => setColours((xs) => (xs.some((x) => x.name === c.name) ? xs.filter((x) => x.name !== c.name) : [...xs, c]));
  function addCustomSize() { const s = customSize.trim(); if (s && !sizes.includes(s)) setSizes([...sizes, s]); setCustomSize(""); }
  function addCustomColour() {
    let c = customColour.trim();
    const packs = /^packs?$/i.test(f.option2Label.trim());
    if (packs && /^\d+$/.test(c)) c = `Pack of ${c}`; // "12" → "Pack of 12"
    if (c && !colours.some((x) => x.name.toLowerCase() === c.toLowerCase())) setColours([...colours, { name: c, hex: packs ? "" : colourHex(c) }]);
    setCustomColour("");
  }
  // Thermals sell pieces (Top / Bottom), each in the colour in stock: "Top (Black)". Renaming a piece or
  // changing its colour keeps its stock, prices, SKU and identity, so nothing is lost or duplicated.
  const pieceMode = colours.some((c) => isTop(c.name) || isBottom(c.name)) || /piece/i.test(f.option2Label);
  // Ready-made packs ("Pack of 2", "Pack of 4"): the option is named Pack, its choices are pack sizes, and they carry no colour.
  const packOptions = !pieceMode && /^packs?$/i.test(f.option2Label.trim());
  const compose = (base: string, colour: string | null) => (colour?.trim() ? `${base.trim()} (${colour.trim()})` : base.trim());
  const colourNames = uniq([...COLOURS.map((k) => k.name), ...colours.map((c) => splitPiece(c.name).colour ?? "").filter(Boolean)]);
  function renameOption(from: string, to: { name: string; hex: string }) {
    if (!to.name.trim()) return;
    if (to.name !== from && colours.some((c) => c.name === to.name)) { setMsg({ ok: false, text: `There's already a piece called “${to.name}”.` }); return; }
    setColours((xs) => xs.map((x) => (x.name === from ? to : x)));
    if (to.name === from) return;
    const move = <T,>(rec: Record<string, T>) => Object.fromEntries(Object.entries(rec).map(([k, v]) => { const [sz, c] = k.split("|"); return [c === from ? key(sz, to.name) : k, v]; }));
    setStock(move); setMeta(move);
    setF((x) => ({ ...x, images: x.images.map((im) => (im.forOption === from ? { ...im, forOption: to.name } : im)) }));
  }
  const setPieceColour = (name: string, colour: string) => {
    const base = splitPiece(name).base;
    renameOption(name, { name: compose(base, colour || null), hex: colour ? COLOURS.find((k) => k.name.toLowerCase() === colour.toLowerCase())?.hex ?? colourHex(colour) : "" });
  };
  const addPiece = (base: string) => {
    const colour = colours.map((c) => splitPiece(c.name).colour).find(Boolean) ?? null;
    let name = compose(base, colour); let n = 2;
    while (colours.some((c) => c.name === name)) name = compose(`${base} ${n++}`, colour);
    setColours((xs) => [...xs, { name, hex: colour ? colours.find((c) => splitPiece(c.name).colour === colour)?.hex ?? colourHex(colour) : "" }]);
  };
  /** Colours → pieces: each colour becomes "Top (colour)" (keeping its stock and prices), plus a matching Bottom. */
  function sellAsPieces() {
    set("option2Label", "Piece");
    if (!colours.length) { setColours([{ name: "Top", hex: "" }, { name: "Bottom", hex: "" }]); return; }
    for (const c of colours) renameOption(c.name, { name: compose("Top", c.name), hex: c.hex });
    const first = colours[0];
    setColours((xs) => [...xs, { name: compose("Bottom", first.name), hex: first.hex }]);
  }
  /** Pieces → colours: only from an empty piece list, so no stock or prices are lost. */
  function sellByColour() { set("option2Label", "Colour"); setColours([]); }
  const setPrice = (sz: string, c: string, field: "price" | "mrp", v: string) =>
    setMeta((x) => ({ ...x, [key(sz, c)]: { ...(x[key(sz, c)] ?? { sku: "", price: "", mrp: "", minPrice: "" }), [field]: v } }));
  const fillDown = (c: string, field: "price" | "mrp") => {
    const v = meta[key(S[0], c)]?.[field] ?? "";
    setMeta((x) => ({ ...x, ...Object.fromEntries(S.map((sz) => [key(sz, c), { ...(x[key(sz, c)] ?? { sku: "", price: "", mrp: "", minPrice: "" }), [field]: v }])) }));
  };
  const copyPrices = (from: string) => setMeta((x) => ({ ...x, ...Object.fromEntries(C.filter((c) => c !== from).flatMap((c) => S.map((sz) => [key(sz, c), { ...(x[key(sz, c)] ?? { sku: "", price: "", mrp: "", minPrice: "" }), price: x[key(sz, from)]?.price ?? "", mrp: x[key(sz, from)]?.mrp ?? "" }]))) }));
  const bottomPiece = colours.find((c) => isBottom(c.name))?.name;
  // What the shop page offers: each piece (sets worked out automatically), then that piece's colours.
  const choices = pieceMode ? pieceChoices(colours.map((c) => c.name)) ?? [] : [];
  const autoSets = choices.filter((c) => c.set).map((c) => ({ name: c.name, set: c.set! }));
  const customerSees = [...new Set(choices.map((c) => c.base))].map((b) => {
    const cs = choices.filter((c) => c.base === b).map((c) => c.colour).filter(Boolean);
    return cs.length ? `${b} in ${cs.join(", ")}` : b;
  });
  /** Every piece in one more colour: "Top (Navy)", "Bottom (Navy)" next to the Black ones. */
  const [newColour, setNewColour] = useState("");
  function addColourToPieces() {
    const colour = newColour.trim(); if (!colour) return;
    const bases = [...new Set(colours.map((c) => splitPiece(c.name).base))];
    const hex = COLOURS.find((k) => k.name.toLowerCase() === colour.toLowerCase())?.hex ?? colourHex(colour);
    const add = bases.map((b) => compose(b, colour)).filter((n) => !colours.some((c) => c.name.toLowerCase() === n.toLowerCase()));
    if (!add.length) { setMsg({ ok: false, text: `Every piece is already listed in ${colour}.` }); return; }
    // Pieces with no colour yet take this one, keeping their stock and prices.
    const plain = colours.filter((c) => !splitPiece(c.name).colour);
    for (const c of plain) renameOption(c.name, { name: compose(c.name, colour), hex });
    setColours((xs) => [...xs, ...add.filter((n) => !plain.some((c) => compose(c.name, colour) === n)).map((name) => ({ name, hex }))]);
    setNewColour("");
  }
  // How customers buy it: one at a time (colours, ready-made combos), a pack they make, or thermal pieces.
  const [buildMode, setBuildMode] = useState(Boolean(initial.packs?.length));
  const [packs, setPacks] = useState<{ pieces: string; price: string }[]>(initial.packs?.length ? initial.packs : []);
  const [singlesToo, setSinglesToo] = useState(Number(initial.minPieces || 1) <= 1 && Boolean(initial.packs?.length));
  const sellMode: "single" | "pack" | "pieces" = pieceMode ? "pieces" : buildMode ? "pack" : "single";
  const onePiece = Number(effectivePrice) || 0;
  function chooseMode(m: "single" | "pack" | "pieces") {
    if (m === sellMode) return;
    if (pieceMode && colours.length) { setMsg({ ok: false, text: "Remove the pieces in step 4 first (bin icon), then choose how to sell it." }); return; }
    if (m === "pieces") { setBuildMode(false); sellAsPieces(); return; }
    if (pieceMode) sellByColour();
    // Leaving packs: the "fewest pieces" came from the smallest pack, so it goes too (or one piece couldn't be bought).
    if (sellMode === "pack" && m !== "pack") set("minPieces", "");
    setBuildMode(m === "pack");
    if (m === "pack" && !packs.length) setPacks([{ pieces: "3", price: "" }]);
  }
  // Ready-made combos ("Pack of 2: White + Black"): colours tapped in order, sold as one option with its own price and stock.
  const [combo, setCombo] = useState<string[]>([]);
  const [comboOpen, setComboOpen] = useState(false);
  function addCombo() {
    if (combo.length < 2) { setMsg({ ok: false, text: "Tap at least 2 colours for the combo." }); return; }
    const name = comboName(combo);
    if (colours.some((c) => c.name.toLowerCase() === name.toLowerCase())) { setMsg({ ok: false, text: `${name} is already listed.` }); return; }
    setColours((xs) => [...xs, { name, hex: colourHex(combo[0]) }]);
    setCombo([]);
  }

  // "Same for every size" boxes on each variant card.
  const [quick, setQuick] = useState<Record<string, { price: string; mrp: string; stock: string }>>({});
  function applyQuick(c: string) {
    const q = quick[c]; if (!q) return;
    if (q.price || q.mrp) setMeta((x) => ({ ...x, ...Object.fromEntries(S.map((sz) => { const m = x[key(sz, c)] ?? { sku: "", price: "", mrp: "", minPrice: "" }; return [key(sz, c), { ...m, ...(q.price ? { price: q.price } : {}), ...(q.mrp ? { mrp: q.mrp } : {}) }]; })) }));
    if (q.stock !== "") setStock((st) => ({ ...st, ...Object.fromEntries(S.map((sz) => [key(sz, c), q.stock])) }));
  }
  function applyFillAll() { if (fillAll.trim() === "") return; setStock((st) => ({ ...st, ...Object.fromEntries(C.flatMap((c) => S.map((s) => [key(s, c), fillAll]))) })); }

  async function upload(files: FileList | File[]) {
    setUploading(true); setMsg(null);
    const form = new FormData();
    Array.from(files).forEach((x) => form.append("files", x));
    const res = await fetch("/api/admin/upload", { method: "POST", body: form });
    const json = await res.json().catch(() => ({}));
    setUploading(false);
    if (!res.ok) return setMsg({ ok: false, text: json.error ?? "Upload failed." });
    setF((x) => ({ ...x, images: [...x.images, ...json.urls.map((url: string) => ({ url, alt: x.name }))] }));
  }
  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= f.images.length) return;
    const next = [...f.images];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    set("images", next);
  };

  const brandName = brands.find((b) => b.id === f.brandId)?.name;
  const missing = [
    !f.images.length && "a photo",
    !f.categoryId && "a category",
    !f.name.trim() && "a name",
    !(Number(effectivePrice) > 0) && "a price",
    totalStock === 0 && !f.comingSoon && "stock",
    sellMode === "pack" && !packs.some((k) => Number(k.pieces) >= 2 && Number(k.price) > 0) && "a pack price",
    sellMode === "pack" && colours.length === 0 && "colours to pick from",
  ].filter(Boolean) as string[];

  async function submit(status?: ProductFormData["status"]) {
    if (status === "active" && missing.length) return setMsg({ ok: false, text: `To publish, add ${missing.join(", ").replace(/, ([^,]*)$/, " and $1")}.` });
    const badHeight = S.find((sz) => heightOf(sz).trim() && !/^\d{2,3}(\s*[-–]\s*\d{2,3})?$/.test(heightOf(sz).trim()));
    if (badHeight) { document.querySelector<HTMLInputElement>(`[aria-label="Height for ${badHeight} (cm)"]`)?.focus(); return setMsg({ ok: false, text: `The height for ${badHeight} should be a number in cm, like 104 or 104–116.` }); }
    const packRows = sellMode === "pack" ? packs.filter((k) => k.pieces.trim() || k.price.trim()) : [];
    const badPack = packRows.find((k) => !(Number(k.pieces) >= 2) || !(Number(k.price) > 0));
    if (badPack) return setMsg({ ok: false, text: "Each pack needs how many pieces (2 or more) and its price." });
    setBusy(true); setMsg(null);
    const variants = C.flatMap((c) => S.map((s) => {
      const m = meta[key(s, c)];
      return { id: m?.id, sku: m?.sku || null, option1: s, option2: c, colorHex: packOptions ? null : colours.find((x) => x.name === c)?.hex || null, price: m?.price ? paise(m.price) : null, mrp: m?.mrp ? paise(m.mrp) : null, minPrice: m?.minPrice ? paise(m.minPrice) : null, stock: Number(stock[key(s, c)] || 0), active: true };
    }));
    const r = await saveProduct({
      id: f.id, name: f.name, slug: f.slug || undefined,
      shortDescription: f.shortDescription || autoShortDescription({ brand: brandName, name: f.name, colours: pieceMode ? [] : C, sizes: S, material: f.material }) || null,
      description: f.description || null, categoryId: f.categoryId, brandId: f.brandId || null, status: status ?? f.status,
      price: paise(effectivePrice), compareAtPrice: f.compareAtPrice ? paise(f.compareAtPrice) : null, tags: tagList(f.tags), featured: f.featured,
      material: f.material || null, care: f.care || null, sizeGuide: f.sizeGuide || null, sizeChart: (f.sizeChart ?? []).map((t) => ({ title: t.title.trim(), columns: t.columns.map((c) => c.trim()), rows: t.rows.filter((r) => r.some((c) => c.trim())).map((r) => r.map((c) => c.trim())) })).filter((t) => t.rows.length), option1Label: f.option1Label, option2Label: f.option2Label,
      deliveryMode: f.deliveryMode, deliveryCharge: paise(f.deliveryCharge || "0"), codAllowed: f.codAllowed, returnable: f.returnable, forceOutOfStock: f.forceOutOfStock, comingSoon: f.comingSoon, launchNote: f.launchNote || null, showStockCount: f.showStockCount,
      maxPerOrder: optInt(f.maxPerOrder), maxPerCustomer: optInt(f.maxPerCustomer), lowStockThreshold: Number(f.lowStockThreshold || 0), minPieces: packRows.length ? (singlesToo ? 1 : Math.min(...packRows.map((k) => Number(k.pieces)))) : Math.max(1, Number(f.minPieces || 1)),
      packs: packRows.map((k) => ({ pieces: Math.floor(Number(k.pieces)), price: paise(k.price) })), comboAbove: f.comboAbove ? paise(f.comboAbove) : null, hsnCode: f.hsnCode || null, seoTitle: f.seoTitle || null, seoDescription: f.seoDescription || null,
      images: f.images, variants,
      sizeHeights: Object.fromEntries(S.map((s) => [s, heightOf(s).trim()]).filter(([, h]) => h)),
    });
    setBusy(false);
    if (r.error) return setMsg({ ok: false, text: r.error });
    if (status) set("status", status);
    setMsg({ ok: true, text: status === "active" ? `Published. ${r.message && r.message !== "Saved." ? r.message : "It's live in your store."}` : r.message ?? "Saved." });
    if (!f.id && r.id) router.replace(`/admin/products/${r.id}`);
    else router.refresh();
  }

  const discount = f.compareAtPrice && f.price && Number(f.compareAtPrice) > Number(f.price) ? Math.round((1 - Number(f.price) / Number(f.compareAtPrice)) * 100) : 0;
  const isLive = f.status === "active";
  const actions = () => (
    <div className="flex gap-2 [&>*]:flex-1 lg:flex-wrap lg:[&>*]:flex-none">
      {/* Saving waits for photo uploads to finish, so a just-added photo is never left out. */}
      <button type="submit" disabled={busy || uploading} className="btn btn-white btn-sm">{(busy || uploading) && <Loader2 size={14} className="animate-spin" aria-hidden />}{uploading ? "Uploading photos…" : isLive ? "Save changes" : "Save draft"}</button>
      {!isLive && <button type="button" disabled={busy || uploading} className="btn btn-primary btn-sm" onClick={() => submit("active")}>Publish</button>}
      {isLive && <button type="button" disabled={busy || uploading} className="btn btn-white btn-sm" onClick={() => submit("draft")}>Unpublish</button>}
    </div>
  );

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="grid grid-cols-1 gap-4 pb-24 lg:grid-cols-3 lg:pb-0">
      <div className="min-w-0 space-y-4 lg:col-span-2">
        <Step n={1} title="Photos" hint="The first photo is the cover. Clear photos on a plain background sell best.">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { if (e.dataTransfer.files.length) { e.preventDefault(); upload(e.dataTransfer.files); } }}>
            {f.images.map((im, i) => (
              <div key={im.url + i} className="min-w-0">
              <div draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { if (drag != null && !e.dataTransfer.files.length) { e.stopPropagation(); moveImage(drag, i); setDrag(null); } }}
                className="group relative aspect-[4/5] cursor-move overflow-hidden rounded-sm border border-line bg-ivory">
                <Image src={im.url} alt={im.alt} fill sizes="160px" className="object-cover" />
                {i === 0 && <span className="absolute top-1 left-1 flex items-center gap-0.5 rounded-full bg-sand px-1.5 text-[10px] font-medium"><Star size={9} aria-hidden /> Cover</span>}
                {im.url.startsWith("/seed/") && <span className="absolute top-1 right-1 rounded-full bg-gold px-1.5 text-[10px] font-medium text-white">Sample</span>}
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/70 p-1 text-white">
                  <button type="button" aria-label="Move earlier" onClick={() => moveImage(i, i - 1)}><ArrowLeft size={15} /></button>
                  <button type="button" aria-label="Remove image" onClick={() => set("images", f.images.filter((_, n) => n !== i))}><Trash2 size={15} /></button>
                  <button type="button" aria-label="Move later" onClick={() => moveImage(i, i + 1)}><ArrowRight size={15} /></button>
                </div>
              </div>
              {C[0] !== PLAIN && C.length > 1 && (
                <select aria-label={`Photo ${i + 1} shows`} className={`mt-1 w-full rounded-sm border px-1 py-1 text-[11px] ${im.forOption && C.includes(im.forOption) ? "border-ink font-semibold" : "border-line text-ink-soft"}`}
                  value={im.forOption && C.includes(im.forOption) ? im.forOption : ""}
                  onChange={(e) => set("images", f.images.map((x, n) => (n === i ? { ...x, forOption: e.target.value || null } : x)))}>
                  <option value="">All {pieceMode ? "pieces" : `${f.option2Label.toLowerCase()}s`}</option>
                  {C.map((c) => <option key={c} value={c}>Only {c}</option>)}
                </select>
              )}
              </div>
            ))}
            <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="flex aspect-[4/5] flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-ink/40 bg-white text-xs font-medium hover:border-ink">
              {uploading ? <Loader2 className="animate-spin" aria-hidden /> : <Upload aria-hidden />}{uploading ? "Uploading" : "Add photos"}
            </button>
            <button type="button" onClick={() => camRef.current?.click()} disabled={uploading} className="flex aspect-[4/5] flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-ink/40 bg-white text-xs font-medium hover:border-ink md:hidden">
              <Camera aria-hidden />Take photo
            </button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden aria-label="Add photos" onChange={(e) => { if (e.target.files?.length) upload(e.target.files); e.target.value = ""; }} />
          <input ref={camRef} type="file" accept="image/*" capture="environment" hidden aria-label="Take a photo" onChange={(e) => { if (e.target.files?.length) upload(e.target.files); e.target.value = ""; }} />
          {C[0] !== PLAIN && C.length > 1 && f.images.length > 0 && <p className="mt-2 text-xs text-ink-soft">Every photo shows for all {pieceMode ? "pieces" : `${f.option2Label.toLowerCase()}s`}. To show a photo only when a customer picks one {pieceMode ? "piece" : f.option2Label.toLowerCase()} (say {C[0]}), choose it under the photo.</p>}
          <p className="mt-2 text-xs text-ink-soft">Pick several at once. JPG, PNG, WebP or HEIC, up to 10 MB each. Photos are resized and location data is removed automatically. {f.images.some((i) => i.url.startsWith("/seed/")) && <b className="text-ink">Photos marked “Sample” are placeholders: replace them with your own.</b>}</p>
        </Step>

        <Step n={2} title="What is it?">
          <fieldset>
            <legend className="label">Category</legend>
            {/* Main categories, each with its sub-categories under it. A listing can sit in either. */}
            <div className="space-y-2" data-testid="category-chips">
              {categories.filter((c) => !c.parentId).map((m) => {
                const subs = categories.filter((c) => c.parentId === m.id);
                return (
                  <div key={m.id} className="flex flex-wrap items-center gap-2">
                    <Chip on={f.categoryId === m.id} onClick={() => chooseCategory(m.id)}>{m.name}</Chip>
                    {subs.length > 0 && <span className="text-ink-soft" aria-hidden>›</span>}
                    {subs.map((c) => <Chip key={c.id} on={f.categoryId === c.id} label={`${m.name}: ${c.name}`} onClick={() => chooseCategory(c.id)}>{c.name}</Chip>)}
                  </div>
                );
              })}
            </div>
          </fieldset>
          {audiences.length > 0 && (
            <fieldset className="mt-4">
              <legend className="label">Who is it for? <span className="font-normal text-ink-soft">(pick one or more)</span></legend>
              <div className="flex flex-wrap gap-2">{audiences.map((a) => <Chip key={a.tag} on={tags.includes(a.tag)} onClick={() => toggleAudience(a.tag)}>{a.label}</Chip>)}</div>
            </fieldset>
          )}
          <fieldset className="mt-4">
            <legend className="label">Brand</legend>
            <div className="flex flex-wrap gap-2">
              {brands.map((b) => <Chip key={b.id} on={f.brandId === b.id} onClick={() => set("brandId", f.brandId === b.id ? "" : b.id)}>{b.name}{b.isHouse ? " (ours)" : ""}</Chip>)}
              <a href="/admin/brands" className="inline-flex min-h-10 items-center gap-1 rounded-full border border-dashed border-ink/40 px-3.5 text-sm font-medium hover:border-ink"><Plus size={14} aria-hidden /> New brand</a>
            </div>
          </fieldset>
          <div className="mt-4">
            <label className="label" htmlFor="name">Name</label>
            <input id="name" className="input" required value={f.name} onChange={(e) => set("name", e.target.value)} placeholder={preset.names[0] ? `e.g. ${preset.names[0]}` : "e.g. Thermal Set"} />
            {preset.names.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs"><span className="text-ink-soft">Quick pick:</span>
                {preset.names.map((n) => <button key={n} type="button" onClick={() => set("name", n)} className="rounded-full bg-sand-soft px-2.5 py-1 font-medium hover:bg-sand">{n}</button>)}
              </div>
            )}
            {brandName && f.name && <p className="mt-1 text-xs text-ink-soft">Shown in the store as <b>{withBrand(f.name, brandName)}</b></p>}
          </div>
        </Step>

        <Step n={3} title={sellMode === "pack" ? "Price of one piece" : "Usual price"} hint={sellMode === "pack" ? "Used when someone buys more pieces than a pack. You set the pack prices in step 4." : "Fills every size for you. You can change any size, and set stock, in step 5."}>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label" htmlFor="price">Selling price ₹ <span className="font-normal text-ink-soft">(usual)</span></label><input id="price" className="input" type="number" inputMode="decimal" min="1" step="0.01" required={!allPriced} value={f.price} onChange={(e) => set("price", e.target.value)} /></div>
            <div><label className="label" htmlFor="mrp">MRP ₹ <span className="font-normal text-ink-soft">(printed on tag)</span></label><input id="mrp" className="input" type="number" inputMode="decimal" min="1" step="0.01" value={f.compareAtPrice} onChange={(e) => set("compareAtPrice", e.target.value)} /></div>
          </div>
          {discount > 0 && <p className="mt-2 text-sm font-medium text-pine">Buyers see {discount}% off MRP</p>}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(["free", "flat"] as const).map((m) => (
              <label key={m} className={`cursor-pointer rounded-sm border p-2 text-center text-sm font-medium ${f.deliveryMode === m ? "border-ink bg-sand-soft" : "border-line"}`}>
                <input type="radio" name="dm" className="sr-only" checked={f.deliveryMode === m} onChange={() => set("deliveryMode", m)} />{m === "free" ? "Free delivery" : "Charge delivery"}
              </label>
            ))}
          </div>
          {f.deliveryMode === "flat" && <div className="mt-2"><label className="label" htmlFor="dc">Delivery charge ₹</label><input id="dc" className="input" type="number" inputMode="numeric" min="0" step="1" required value={f.deliveryCharge} onChange={(e) => set("deliveryCharge", e.target.value)} /></div>}
        </Step>

        <Step n={4} title={pieceMode ? "Sizes & pieces" : sellMode === "pack" ? "Packs, sizes & colours" : packOptions ? "Sizes & packs" : "Sizes & colours"} hint={pieceMode ? "Tap the sizes you have, then list the pieces with the colour in stock." : sellMode === "pack" ? "Set your pack prices, tap the sizes you have, then the colours customers choose from." : packOptions ? "Tap the sizes you have, then the packs you sell. Each pack gets its own price and stock in step 5." : "Tap everything you have. Leave colours empty if there's only one."}>
          <fieldset className="mb-4" data-testid="sell-mode">
            <legend className="label">How do customers buy it?</legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {([
                ["single", "One at a time", "Each colour (or ready-made combo, like White + Black) has its own price."],
                ["pack", "Customer makes a pack", "They pick 3 or 5 pieces, then a colour for each. You set the pack price."],
                ["pieces", "Thermal pieces", "Top, Bottom and a Set (top + bottom), worked out for you."],
              ] as const).map(([m, title, text]) => (
                <button key={m} type="button" aria-pressed={sellMode === m} onClick={() => chooseMode(m)}
                  className={`rounded-sm border p-3 text-left ${sellMode === m ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
                  <b className="flex items-center gap-1.5 text-sm">{sellMode === m && <Check size={14} aria-hidden />}{title}</b>
                  <span className={`mt-0.5 block text-xs ${sellMode === m ? "text-white/80" : "text-ink-soft"}`}>{text}</span>
                </button>
              ))}
            </div>
          </fieldset>
          {sellMode === "pack" && (
            <fieldset className="mb-4 rounded-sm border border-ink/30 bg-sand-soft p-3" data-testid="pack-editor">
              <legend className="px-1 text-sm font-semibold">Pack sizes and prices</legend>
              <div className="space-y-2">
                {packs.map((k, i) => {
                  const n = Number(k.pieces), pr = Number(k.price);
                  const each = n >= 2 && pr > 0 ? Math.round(pr / n) : 0;
                  const save = onePiece && n >= 2 && pr > 0 ? Math.round(onePiece * n - pr) : 0;
                  return (
                    <div key={i} className="flex flex-wrap items-end gap-2">
                      <label className="block"><span className="block text-xs text-ink-soft">Pieces in the pack</span>
                        <input aria-label={`Pieces in pack ${i + 1}`} className="input w-24 py-2 text-center" type="number" inputMode="numeric" min="2" max="24" value={k.pieces} onChange={(e) => setPacks((xs) => xs.map((x, j) => (j === i ? { ...x, pieces: e.target.value } : x)))} /></label>
                      <label className="block"><span className="block text-xs text-ink-soft">Pack price ₹</span>
                        <input aria-label={`Price of pack ${i + 1}`} className="input w-28 py-2 text-center" type="number" inputMode="decimal" min="1" step="0.01" value={k.price} onChange={(e) => setPacks((xs) => xs.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} /></label>
                      <span className="pb-2 text-xs">
                        {each > 0 && <>₹{each} a piece</>}
                        {save > 0 ? <b className="ml-1 text-pine">saves ₹{save} on {n} single pieces</b> : save < 0 || (each > 0 && onePiece && each >= onePiece) ? <b className="ml-1 text-clay">not cheaper than single pieces (₹{onePiece} each)</b> : null}
                      </span>
                      {packs.length > 1 && <button type="button" aria-label={`Remove pack ${i + 1}`} className="grid size-10 place-items-center text-ink-soft hover:text-clay" onClick={() => setPacks((xs) => xs.filter((_, j) => j !== i))}><Trash2 size={16} /></button>}
                    </div>
                  );
                })}
              </div>
              {packs.length < 6 && <button type="button" className="btn btn-white btn-sm mt-2" onClick={() => setPacks((xs) => [...xs, { pieces: String(Math.max(2, ...xs.map((x) => Number(x.pieces) || 0)) + 2), price: "" }])}><Plus size={14} aria-hidden /> Another pack size</button>}
              <div className="mt-2"><Toggle label="Customers can also buy single pieces" hint={singlesToo ? `At the single-piece price (step 3). Packs are cheaper.` : "Off: they must take at least the smallest pack."} checked={singlesToo} onChange={setSinglesToo} /></div>
              <p className="mt-1 text-xs text-ink-soft">On the listing, customers pick a pack, a size, then a colour for each piece. Any mix of sizes and colours in the cart gets the pack price.</p>
            </fieldset>
          )}
          <fieldset>
            <legend className="label">{f.option1Label}s</legend>
            {freeStockLeft > 0 && <p className="mb-2 rounded-sm bg-clay-soft p-2.5 text-sm" role="alert" data-testid="free-size-warning"><b>{freeStockLeft} in stock as “Free size” will come off sale when you save,</b> because this listing now has sizes. Put that stock into the sizes in step 5 (the prices are copied over for you).</p>}
            <div className="flex flex-wrap gap-2">
              {sizeChoices.map((s) => <Chip key={s} on={sizes.includes(s)} onClick={() => toggleSize(s)}>{s}</Chip>)}
              <span className="inline-flex items-center gap-1">
                <input aria-label="Other size" className="input min-h-10 w-28 py-1.5 text-sm" placeholder="Other size" value={customSize} onChange={(e) => setCustomSize(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomSize(); } }} />
                <button type="button" aria-label="Add size" className="grid size-10 place-items-center rounded-full border border-line hover:border-ink" onClick={addCustomSize}><Plus size={16} /></button>
              </span>
            </div>
          </fieldset>
          {sizes.length > 0 && (forKids || sizes.some((s) => heightOf(s))) && (
            <fieldset className="mt-4">
              <legend className="label">Child&apos;s height for each size (cm)</legend>
              <p className="mb-2 text-xs text-ink-soft">Shown under each size, so parents can pick by height as well as age. Use the brand&apos;s size chart, e.g. 104–116. Leave blank to show age only.</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <label key={s} className="flex items-center gap-1.5 rounded-sm border border-line px-2 py-1 text-sm">
                    <span className="font-medium whitespace-nowrap">{s}</span>
                    <input aria-label={`Height for ${s} (cm)`} className="input w-24 px-2 py-1 text-sm" inputMode="numeric" placeholder={TYPICAL_HEIGHTS[s] ?? "cm"} value={heightOf(s)} onChange={(e) => setHeights((h) => ({ ...h, [s]: e.target.value.replace(/[^\d–-]/g, "") }))} />
                    <span className="text-xs text-ink-soft">cm</span>
                  </label>
                ))}
              </div>
              {sizes.some((s) => !heightOf(s) && TYPICAL_HEIGHTS[s]) && <button type="button" className="mt-2 text-sm font-medium underline" onClick={() => setHeights((h) => ({ ...h, ...Object.fromEntries(sizes.filter((s) => !heightOf(s) && TYPICAL_HEIGHTS[s]).map((s) => [s, TYPICAL_HEIGHTS[s]])) }))}>Fill typical heights for the empty ones</button>}
            </fieldset>
          )}
          {pieceMode ? (
            <fieldset className="mt-4" data-testid="piece-editor">
              <legend className="label">Pieces you sell, and the colour in stock</legend>
              <p className="mb-2 text-xs text-ink-soft">One row for each piece in each colour you have, like Top in Black and Top in Navy. A set (top + bottom of the same colour) is offered automatically, so you don&apos;t need to add a Set row. Changing a colour keeps the stock and prices.</p>
              <div className="space-y-2">
                {colours.map((c, i) => { const sp = splitPiece(c.name); return (
                  <div key={c.name} className="grid grid-cols-[1fr_auto] items-end gap-2 rounded-sm border border-line p-2.5 sm:flex sm:flex-wrap sm:items-center">
                    <label className="block sm:contents"><span className="mb-0.5 block text-xs text-ink-soft sm:hidden">Piece</span>
                    <input aria-label={`Piece ${i + 1} name`} className="input w-full py-2 sm:w-44" defaultValue={sp.base} placeholder="Top"
                      onBlur={(e) => { if (e.target.value.trim() && e.target.value.trim() !== sp.base) renameOption(c.name, { name: compose(e.target.value, sp.colour), hex: c.hex }); }} />
                    </label>
                    <button type="button" className="row-span-2 grid size-10 place-items-center self-start text-ink-soft hover:text-clay sm:order-last sm:ml-auto sm:size-9" aria-label={`Remove ${c.name}`} onClick={() => setColours((xs) => xs.filter((x) => x.name !== c.name))}><Trash2 size={16} /></button>
                    <span className="hidden text-sm text-ink-soft sm:inline">in</span>
                    <label className="flex items-end gap-2 sm:contents"><span className="w-full sm:contents"><span className="mb-0.5 block text-xs text-ink-soft sm:hidden">Colour in stock</span>
                    <input aria-label={`Colour of ${sp.base}`} list="piece-colours" className="input w-full py-2 sm:w-40" defaultValue={sp.colour ?? ""} placeholder="No colour"
                      onBlur={(e) => { if ((e.target.value.trim() || null) !== sp.colour) setPieceColour(c.name, e.target.value.trim()); }}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); (e.target as HTMLInputElement).blur(); } }} />
                    </span>{c.hex && <span aria-hidden className="mb-2.5 size-5 shrink-0 rounded-full border border-black/15 sm:mb-0" style={{ background: c.hex }} />}</label>
                  </div>
                ); })}
                <datalist id="piece-colours">{colourNames.map((n) => <option key={n} value={n} />)}</datalist>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {!colours.some((c) => isTop(c.name)) && <button type="button" className="btn btn-white btn-sm" onClick={() => addPiece("Top")}><Plus size={14} aria-hidden /> Top</button>}
                {!bottomPiece && <button type="button" className="btn btn-white btn-sm" onClick={() => addPiece("Bottom")}><Plus size={14} aria-hidden /> Bottom</button>}
                <button type="button" className="btn btn-white btn-sm" onClick={() => addPiece("Top, V-neck")}><Plus size={14} aria-hidden /> Another top style</button>
                {!colours.length && <button type="button" className="btn btn-white btn-sm" onClick={sellByColour}>Sell by colour instead</button>}
              </div>
              <div className="mt-3 flex flex-wrap items-end gap-2 rounded-sm border border-dashed border-line p-2.5">
                <label className="block"><span className="mb-0.5 block text-xs font-semibold">Have it in another colour too?</span>
                  <input aria-label="Another colour for every piece" list="piece-colours" className="input w-44 py-2" placeholder="e.g. Navy" value={newColour} onChange={(e) => setNewColour(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addColourToPieces(); } }} />
                </label>
                <button type="button" className="btn btn-white btn-sm" onClick={addColourToPieces}><Plus size={14} aria-hidden /> Add this colour to every piece</button>
                <span className="w-full text-xs text-ink-soft">Adds each piece again in that colour, with its own stock and prices. Remove any piece you don&apos;t have in it.</span>
              </div>
              {customerSees.length > 0 && <div className="mt-3 rounded-sm bg-sand-soft p-2.5 text-sm" data-testid="customer-sees"><b>Customers pick a piece, then its colour:</b><ul className="mt-1 list-disc pl-5">{customerSees.map((x) => <li key={x}>{x}</li>)}</ul></div>}
            </fieldset>
          ) : (
          <fieldset className="mt-4">
              <legend className="label">{sellMode === "pack" ? "Colours customers pick from" : packOptions ? "Packs customers pick from" : `${f.option2Label}s`}</legend>
              {packOptions && <p className="-mt-1 mb-2 text-xs text-ink-soft">Stock in step 5 is counted in packs: 10 means ten packs.</p>}
              <div className="flex flex-wrap gap-2">
                {packOptions && uniq([...PACK_CHOICES, ...colours.map((c) => c.name)]).map((n) => <Chip key={n} on={colours.some((x) => x.name === n)} onClick={() => toggleColour({ name: n, hex: "" })}>{n}</Chip>)}
                {!packOptions && colourChoices.filter((c) => sellMode !== "pack" || !parseCombo(c.name)).map((c) => <Chip key={c.name} swatch={parseCombo(c.name) ? swatchFor(c.name) : c.hex} on={colours.some((x) => x.name === c.name)} onClick={() => toggleColour(c)}>{c.name}</Chip>)}
                <span className="inline-flex items-center gap-1">
                  <input aria-label={packOptions ? "Other pack" : "Other colour"} className="input min-h-10 w-32 py-1.5 text-sm" placeholder={packOptions ? "e.g. Pack of 12" : "Other colour"} value={customColour} onChange={(e) => setCustomColour(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomColour(); } }} />
                  <button type="button" aria-label="Add colour" className="grid size-10 place-items-center rounded-full border border-line hover:border-ink" onClick={addCustomColour}><Plus size={16} /></button>
                </span>
              </div>
              {sellMode === "single" && !packOptions && !comboOpen && !colours.some((c) => parseCombo(c.name)) && (
                <button type="button" className="btn btn-white btn-sm mt-3" onClick={() => setComboOpen(true)}><Plus size={14} aria-hidden /> Add a ready-made combo (e.g. 2 leggings: White + Black)</button>
              )}
              {sellMode === "single" && !packOptions && (comboOpen || colours.some((c) => parseCombo(c.name))) && (
                <div className="mt-3 rounded-sm border border-dashed border-line p-3" data-testid="combo-builder">
                  <p className="text-sm font-semibold">Ready-made combos <span className="font-normal text-ink-soft">(optional, e.g. 2 leggings: White + Black, sold together)</span></p>
                  <p className="mt-0.5 text-xs text-ink-soft">Tap the colours in the combo, in order (tap a colour twice for 2 of it), then Add combo. It gets its own price and stock in step 5.</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {COLOURS.map((k) => <button key={k.name} type="button" aria-label={`Add ${k.name} to the combo`} onClick={() => setCombo((x) => (x.length < 6 ? [...x, k.name] : x))} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs hover:border-ink"><span className="size-3.5 rounded-full border border-black/15" style={{ background: k.hex }} aria-hidden />{k.name}</button>)}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium" aria-live="polite">{combo.length ? comboName(combo) : "No colours tapped yet"}</span>
                    {combo.length > 0 && <button type="button" className="text-xs underline" onClick={() => setCombo([])}>Start again</button>}
                    <button type="button" className="btn btn-ink btn-sm" disabled={combo.length < 2} onClick={addCombo}><Plus size={14} aria-hidden /> Add combo</button>
                  </div>
                  {colours.some((c) => parseCombo(c.name)) && <p className="mt-2 text-xs text-ink-soft">Combos listed: {colours.filter((c) => parseCombo(c.name)).map((c) => c.name).join(", ")}. Remove one by tapping it in the list above.</p>}
                </div>
              )}
            </fieldset>
          )}
        </Step>

        <Step n={5} title={`Price, MRP and stock: ${totalStock} ${/^packs?$/i.test(f.option2Label) ? (totalStock === 1 ? "pack" : "packs") : totalStock === 1 ? "piece" : "pieces"} in stock`} hint={C[0] === PLAIN ? "Fill the selling price, the MRP printed on the tag, and how many you have, for each size." : `One box for each ${pieceMode ? "piece" : f.option2Label.toLowerCase()}. In each, fill the selling price, the MRP printed on the tag, and how many you have, size by size.`}>
          <div className="mb-3 flex flex-wrap items-end gap-2 text-sm">
            <div><label className="label text-xs" htmlFor="fill">Same for all</label><input id="fill" className="input w-24 py-1.5" type="number" inputMode="numeric" min="0" placeholder="Stock" value={fillAll} onChange={(e) => setFillAll(e.target.value)} /></div>
            <button type="button" className="btn btn-white btn-sm" onClick={applyFillAll}>Fill all</button>
            <span className="pb-2 text-xs text-ink-soft">Puts the same stock in every box below.</span>
          </div>
          <div className="space-y-3" data-testid="variant-cards">
            {C.map((c) => {
              const hex = colours.find((x) => x.name === c)?.hex;
              const q = quick[c] ?? { price: "", mrp: "", stock: "" };
              const inStock = S.reduce((a, sz) => a + Number(stock[key(sz, c)] || 0), 0);
              const label = (sz: string) => [c !== PLAIN && c, sz !== FREE && sz].filter(Boolean).join(" · ") || "This item";
              return (
                <section key={c} className="rounded-sm border border-line" aria-label={c === PLAIN ? "Prices and stock" : `${c}: prices and stock`}>
                  <header className="flex items-center justify-between gap-2 border-b border-line bg-sand-soft px-3 py-2">
                    <span className="flex items-center gap-2 font-semibold">{hex && <span className="size-4 rounded-full border border-black/15" style={{ background: swatchFor(c, hex) }} aria-hidden />}{c === PLAIN ? f.name || "This listing" : c}</span>
                    <span className="text-xs text-ink-soft">{inStock} in stock</span>
                  </header>
                  {S.length > 1 && (
                    <div className="flex flex-wrap items-end gap-2 border-b border-line px-3 py-2 text-xs">
                      <span className="w-full font-medium text-ink-soft sm:w-auto sm:pb-2">Same for every size:</span>
                      {(["price", "mrp", "stock"] as const).map((fld) => (
                        <label key={fld} className="block"><span className="block text-[11px] text-ink-soft">{fld === "price" ? "Price ₹" : fld === "mrp" ? "MRP ₹" : "Stock"}</span>
                          <input aria-label={`${fld === "price" ? "Price" : fld === "mrp" ? "MRP" : "Stock"} for every size of ${c === PLAIN ? "this listing" : c}`} className="input w-20 px-2 py-1.5 text-center" type="number" inputMode="decimal" min="0" value={q[fld]} onChange={(e) => setQuick((x) => ({ ...x, [c]: { ...q, [fld]: e.target.value } }))} /></label>
                      ))}
                      <button type="button" className="btn btn-ink btn-sm" onClick={() => applyQuick(c)}>Apply to all sizes</button>
                    </div>
                  )}
                  <div className="grid grid-cols-[minmax(4.5rem,auto)_1fr_1fr_1fr] items-center gap-x-2 gap-y-1.5 px-3 py-2 text-sm">
                    <span className="text-[11px] font-medium text-ink-soft">{S[0] === FREE ? "" : "Size"}</span>
                    <span className="text-[11px] font-medium text-ink-soft">Price ₹</span>
                    <span className="text-[11px] font-medium text-ink-soft">MRP ₹</span>
                    <span className="text-[11px] font-medium text-ink-soft">Stock</span>
                    {S.map((sz) => {
                      const m = meta[key(sz, c)];
                      const pr = Number(m?.price || f.price || 0), mr = Number(m?.mrp || f.compareAtPrice || 0);
                      const off = pr > 0 && mr > pr ? Math.round((1 - pr / mr) * 100) : 0;
                      return (
                        <Fragment key={sz}>
                          <span className="font-medium leading-tight whitespace-nowrap">{sz === FREE ? "" : sz}{off > 0 && <span className="block text-[11px] font-semibold text-pine">{off}% off</span>}</span>
                          <input aria-label={`Price for ${label(sz)}`} className="input w-full min-w-0 px-2 py-2 text-center" type="number" inputMode="decimal" min="1" step="0.01" placeholder={f.price || "₹"} value={m?.price ?? ""} onChange={(e) => setPrice(sz, c, "price", e.target.value)} />
                          <input aria-label={`MRP for ${label(sz)}`} className="input w-full min-w-0 px-2 py-2 text-center" type="number" inputMode="decimal" min="1" step="0.01" placeholder={f.compareAtPrice || "₹"} value={m?.mrp ?? ""} onChange={(e) => setPrice(sz, c, "mrp", e.target.value)} />
                          {linked[key(sz, c)] ? <p className="text-xs leading-snug text-ink-soft" data-testid="linked-stock">Stock follows {linked[key(sz, c)]}. Change it on those listings.</p> : <input aria-label={`Stock for ${[c !== PLAIN && c, sz !== FREE && sz].filter(Boolean).join(" ") || "this item"}`} className="input w-full min-w-0 px-2 py-2 text-center" type="number" inputMode="numeric" min="0" placeholder="0" value={stock[key(sz, c)] ?? ""} onChange={(e) => setStock((st) => ({ ...st, [key(sz, c)]: e.target.value }))} />}
                        </Fragment>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
          {C.length > 1 && C[0] !== PLAIN && <button type="button" className="mt-2 text-sm font-medium underline" onClick={() => copyPrices(C[0])}>Copy {C[0]}&apos;s prices to every {pieceMode ? "piece" : f.option2Label.toLowerCase()}</button>}
          {pieceMode && autoSets.length > 0 && (
            <div className="mt-3 rounded-sm bg-sand-soft p-3 text-sm" data-testid="set-prices">
              <p className="font-semibold">What a set costs customers <span className="font-normal text-ink-soft">(top + bottom, worked out for you)</span></p>
              <ul className="mt-1 space-y-0.5">
                {autoSets.map(({ name, set: [top, bottomPiece] }) => (
                  <li key={name}><span className="font-medium">{name}:</span>{" "}
                    {S.map((sz) => {
                      const v = (c: string, fld: "price" | "mrp") => Number(meta[key(sz, c)]?.[fld] || (fld === "price" ? f.price : f.compareAtPrice) || 0);
                      const tp = v(top, "price"), bp = v(bottomPiece, "price");
                      const price = tp && bp ? tp + bp : 0, mrp = v(top, "mrp") && v(bottomPiece, "mrp") ? v(top, "mrp") + v(bottomPiece, "mrp") : 0;
                      return <span key={sz} className="mr-3 inline-block whitespace-nowrap">{sz !== FREE && `${sz.replace(/\s*\(.*\)$/, "")} `}{price ? `₹${price}` : <span className="text-ink-soft">– (price both pieces)</span>}{price && mrp > price ? <span className="text-ink-soft"> (MRP ₹{mrp})</span> : null}</span>;
                    })}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Step>

        <details className="group rounded-sm border border-line bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-semibold">
            <span>More options <span className="block text-xs font-normal text-ink-soft">Description, care, returns, limits, codes and link sharing. All optional, with defaults filled in.</span></span>
            <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="space-y-4 border-t border-line p-4">
            <div><label className="label" htmlFor="short">Short description <span className="font-normal text-ink-soft">(written for you if left blank)</span></label><input id="short" className="input" maxLength={200} value={f.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} placeholder={autoShortDescription({ brand: brandName, name: f.name, colours: pieceMode ? [] : C, sizes: S, material: f.material })} /></div>
            <div><label className="label" htmlFor="desc">Full description</label><textarea id="desc" className="input" rows={4} value={f.description} onChange={(e) => set("description", e.target.value)} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="label" htmlFor="mat">Material</label><input id="mat" className="input" value={f.material} onChange={(e) => set("material", e.target.value)} /></div>
              <div><label className="label" htmlFor="hsn">HSN code <span className="font-normal text-ink-soft">(for GST bills, already filled in)</span></label><input id="hsn" className="input" value={f.hsnCode} onChange={(e) => set("hsnCode", e.target.value)} /></div>
            </div>
            <div><label className="label" htmlFor="care">Care instructions</label><textarea id="care" className="input" rows={2} value={f.care} onChange={(e) => set("care", e.target.value)} /></div>
            <div>
              <p className="label">Size chart <span className="font-normal text-ink-soft">(shown as a table under “Size guide” on the listing)</span></p>
              <SizeChartEditor value={f.sizeChart ?? []} onChange={(v) => set("sizeChart", v)} sizes={S.filter((x) => x !== FREE)} />
            </div>
            <div><label className="label" htmlFor="sg">Size guide note <span className="font-normal text-ink-soft">(optional, shown under the chart)</span></label><textarea id="sg" className="input" rows={2} value={f.sizeGuide} onChange={(e) => set("sizeGuide", e.target.value)} /></div>
            <div>
              <label className="label" htmlFor="tags">Extra search words <span className="font-normal text-ink-soft">(separate with commas)</span></label>
              <input id="tags" className="input" placeholder="winter, value, new" value={f.tags} onChange={(e) => set("tags", e.target.value)} />
              <p className="mt-1 text-xs text-ink-soft">“new” and “bestseller” add badges and feed the homepage rails.</p>
              <Toggle label="Feature on homepage" checked={f.featured} onChange={(v) => set("featured", v)} />
            </div>
            <div>
              <Toggle label="Allow cash on delivery" checked={f.codAllowed} onChange={(v) => set("codAllowed", v)} />
              <Toggle label="Returnable" checked={f.returnable} onChange={(v) => set("returnable", v)} />
              <Toggle label="Coming soon" hint="Shown in the store with a Coming soon badge but can't be bought. Buyers can sign up, and they're told when you switch this off." checked={f.comingSoon} onChange={(v) => set("comingSoon", v)} />
              {f.comingSoon && <div className="mb-2"><label className="label text-xs" htmlFor="ln">Launch note (optional)</label><input id="ln" className="input" maxLength={80} placeholder="e.g. Launching in December" value={f.launchNote} onChange={(e) => set("launchNote", e.target.value)} /></div>}
              <Toggle label="Mark out of stock" hint="Hides the buy button but keeps the page live, with Notify Me on" checked={f.forceOutOfStock} onChange={(v) => set("forceOutOfStock", v)} />
              <Toggle label="Show pieces available" hint="e.g. “12 pieces available”" checked={f.showStockCount} onChange={(v) => set("showStockCount", v)} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div><label className="label text-xs" htmlFor="mpo">Most pieces in one order</label><input id="mpo" className="input" type="number" min="1" placeholder="No limit" value={f.maxPerOrder} onChange={(e) => set("maxPerOrder", e.target.value)} /></div>
              <div><label className="label text-xs" htmlFor="mpc">Most pieces one customer can buy, ever</label><input id="mpc" className="input" type="number" min="1" placeholder="No limit" value={f.maxPerCustomer} onChange={(e) => set("maxPerCustomer", e.target.value)} /></div>
              <div><label className="label text-xs" htmlFor="lst">Say “only a few left” below</label><input id="lst" className="input" type="number" min="0" value={f.lowStockThreshold} onChange={(e) => set("lowStockThreshold", e.target.value)} /></div>
            </div>
            <fieldset className="rounded-sm border border-line p-3">
              <legend className="px-1 text-sm font-semibold">Sold in sets <span className="font-normal text-ink-soft">(optional, e.g. kids&apos; wear sold in 2s)</span></legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><label className="label text-xs" htmlFor="minp">Fewest pieces per order</label><input id="minp" className="input" type="number" min="1" placeholder="1" value={f.minPieces ?? ""} onChange={(e) => set("minPieces", e.target.value)} /></div>
                <div><label className="label text-xs" htmlFor="cabove">…but any number when the whole cart is above ₹</label><input id="cabove" className="input" type="number" min="1" placeholder="Never" value={f.comboAbove ?? ""} onChange={(e) => set("comboAbove", e.target.value)} /></div>
              </div>
              <p className="mt-2 text-xs text-ink-soft">Pieces of this listing count together, any sizes. Leave empty to sell single pieces.</p>
            </fieldset>
            <div>
              <p className="label">Product codes (SKU) and minimum prices <span className="font-normal text-ink-soft">(optional. SKUs are made for you. Minimum price is used only when you run a “minimum price” sale)</span></p>
              <div className="max-h-72 overflow-auto rounded-sm border border-line">
                <table className="w-full text-sm [&_td]:px-2 [&_td]:py-1 [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_th]:text-xs [&_th]:font-medium [&_th]:text-ink-soft">
                  <thead><tr><th>Variant</th><th title="Used only when you run a minimum-price sale">Min price ₹</th><th>SKU</th></tr></thead>
                  <tbody>
                    {C.flatMap((c) => S.map((s) => {
                      const k = key(s, c); const m = meta[k] ?? { sku: "", price: "", mrp: "", minPrice: "" };
                      const label = [c !== PLAIN && c, s !== FREE && s].filter(Boolean).join(" · ") || "This item";
                      return (
                        <tr key={k} className="border-t border-line">
                          <td className="whitespace-nowrap">{label}</td>
                          <td><input aria-label={`Min price for ${label}`} className="input w-24 px-2 py-1" type="number" min="1" step="0.01" placeholder="None" value={m.minPrice} onChange={(e) => setMeta((x) => ({ ...x, [k]: { ...m, minPrice: e.target.value } }))} /></td>
                          <td><input aria-label={`SKU for ${label}`} className="input w-36 px-2 py-1 font-mono text-xs" placeholder="Auto" value={m.sku} onChange={(e) => setMeta((x) => ({ ...x, [k]: { ...m, sku: e.target.value } }))} /></td>
                        </tr>
                      );
                    }))}
                  </tbody>
                </table>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <div><label className="label text-xs" htmlFor="o1">Name for “size”</label><input id="o1" className="input py-1.5" value={f.option1Label} onChange={(e) => set("option1Label", e.target.value)} /></div>
                <div><label className="label text-xs" htmlFor="o2">Name for “colour”</label><input id="o2" className="input py-1.5" value={f.option2Label} onChange={(e) => set("option2Label", e.target.value)} /></div>
              </div>
            </div>
            <div className="space-y-3">
              <div><label className="label" htmlFor="slug">Web address of this listing</label><div className="flex items-center gap-1 text-sm"><span className="text-ink-soft">/p/</span><input id="slug" className="input" value={f.slug} onChange={(e) => set("slug", e.target.value)} placeholder="made from the name" /></div>
                {f.id && <p className="mt-1 text-xs font-medium text-clay">Changing this breaks links already shared on Instagram or WhatsApp.</p>}</div>
              <div><label className="label" htmlFor="st">Title on Google and WhatsApp previews <span className="font-normal text-ink-soft">(optional)</span></label><input id="st" className="input" maxLength={70} value={f.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} placeholder={f.name} /></div>
              <div><label className="label" htmlFor="sd">Description on Google and WhatsApp previews <span className="font-normal text-ink-soft">(optional)</span></label><textarea id="sd" className="input" rows={2} maxLength={170} value={f.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} placeholder={f.shortDescription} /></div>
            </div>
          </div>
        </details>
      </div>

      <div className="space-y-4">
        <Panel title={isLive ? "Live in your store" : f.status === "archived" ? "Archived" : "Draft"} className="lg:sticky lg:top-4">
          <ul className="mb-3 space-y-1 text-sm" aria-label="Ready to publish">
            {[["Photo", f.images.length > 0], ["Category", Boolean(f.categoryId)], ["Name", Boolean(f.name.trim())], ["Price", Number(effectivePrice) > 0], ["Stock", totalStock > 0 || f.comingSoon]].map(([label, ok]) => (
              <li key={label as string} className={`flex items-center gap-2 ${ok ? "" : "text-ink-soft"}`}>
                {ok ? <Check size={15} className="text-pine" aria-hidden /> : <Circle size={15} aria-hidden />}{label as string}{!ok && <span className="sr-only"> (missing)</span>}
              </li>
            ))}
          </ul>
          {/* One block: pinned to the bottom of the screen on phones (always in reach), in this panel on desktop. */}
          <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:static lg:border-0 lg:p-0">
            {msg && <p className={`mb-2 flex items-start justify-between gap-2 rounded-sm p-2 text-sm font-medium ${msg.ok ? "bg-pine-soft" : "bg-clay-soft"}`} role={msg.ok ? "status" : "alert"}>{msg.text}<button type="button" aria-label="Dismiss message" className="lg:hidden" onClick={() => setMsg(null)}><X size={16} /></button></p>}
            {actions()}
          </div>
          {f.id && isLive && <a className="mt-3 inline-flex text-sm font-medium underline underline-offset-4" href={`/p/${f.slug}`} target="_blank" rel="noreferrer">View in store</a>}
        </Panel>
      </div>

    </form>
  );
}
