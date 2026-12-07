/**
 * Shop search: whole words (so "men" doesn't find "women"), the store's own words for things ("innerwear",
 * "nightsuit", "lycra", "baniyan"), and one-letter typos in longer words ("termal").
 */
const words = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
const stem = (w: string) => w.replace(/(ies)$/, "y").replace(/(es|s)$/, "");

/** What shoppers type → words the listings use. */
const SYNONYMS: Record<string, string[]> = {
  lycra: ["lyra"], legging: ["pant", "lyra"], pants: ["pant"], trouser: ["pant", "bottom"],
  nightsuit: ["night", "suit"], nightwear: ["night", "suit"], pajama: ["night", "suit"], pyjama: ["night", "suit"], pj: ["night", "suit"],
  innerwear: ["brief", "trunk", "vest"], inner: ["brief", "trunk", "vest"], underwear: ["brief", "trunk"], undergarment: ["brief", "trunk", "vest"],
  chaddi: ["brief", "trunk"], jocky: ["brief"], baniyan: ["vest"], banian: ["vest"], vests: ["vest"], hanky: ["handkerchief"], hankies: ["handkerchief"], rumal: ["handkerchief"],
  warmer: ["thermal"], inners: ["thermal"], winter: ["thermal"], boy: ["kid"], boys: ["kid"], girl: ["kid"], girls: ["kid"], child: ["kid"], children: ["kid"], baby: ["kid"],
  ladies: ["women"], lady: ["women"], woman: ["women"], female: ["women"], gents: ["men"], man: ["men"], male: ["men"], sock: ["sock"], mojay: ["sock"],
};
function near(a: string, b: string) {
  // One letter added, missing or changed, for words of 5+ letters ("termal", "thermel").
  if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}
/** Does one typed word match the listing's words? Whole word, plural, prefix of 3+ letters, synonym or near miss. */
function hit(term: string, hay: string[]) {
  const t = stem(term);
  const alts = [t, ...(SYNONYMS[term] ?? SYNONYMS[t] ?? []).map(stem)];
  return hay.some((w) => { const s = stem(w); return alts.some((a) => s === a || (a.length >= 3 && s.startsWith(a)) || near(a, s)); });
}
/** Joined words like "nightsuit" also match their parts. */
export function searchMatch(q: string, text: string, name: string) {
  const hay = words(text);
  const terms = words(q);
  if (!terms.length) return { matches: true, score: 0 };
  const matches = terms.every((t) => hit(t, hay));
  const nameWords = words(name);
  return { matches, score: terms.filter((t) => hit(t, nameWords)).length * 2 + (matches ? 1 : 0) };
}
