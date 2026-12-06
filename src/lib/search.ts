import { articles } from "@/data/articles";
import { provinces } from "@/data/provinces";
import { provinceDetails } from "@/data/province-details";
import { events } from "@/data/timeline";
import { collections } from "@/data/collections";
import { getCollectionPage } from "@/data/collection-pages";
import { foldArabic, indexBoth } from "@/lib/localized";

export type SearchKind = "article" | "province" | "event" | "collection";
export interface SearchEntry { id: string; kind: SearchKind; title: string; date?: string; index: string }
const paragraphs = (body: string | string[]) => Array.isArray(body) ? body : [body];
const aliases: Record<string, string> = {
  diriyah: "Diriyya Dirayah Ad Diriyah الدرعية الدرعيه",
  hegra: "Al Hijr Al-Hijr Mada'in Salih Madain Saleh مدائن صالح الحجر الحِجر",
  asir: "Aseer Assir عسير",
  makkah: "Mecca مكة مكة المكرمة",
  madinah: "Medina المدينة المدينة المنورة",
  "al-jawf": "Al Jouf Al-Jouf الجوف",
};
export const normalizeSearch = (value: string) => foldArabic(value)
  .replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) - (d >= "۰" ? 0x6f0 : 0x660)))
  .replace(/[’'‘-]/g, " ").replace(/\s+/g, " ").trim();
const makeEntry = (kind: SearchKind, id: string, title: string, text: string[], date?: string): SearchEntry => ({
  kind, id, title, ...(date ? { date } : {}), index: normalizeSearch(indexBoth([title, aliases[id], ...text])),
});
export const searchEntries: SearchEntry[] = [
  ...articles.map((a) => makeEntry("article", a.slug, a.title, [a.titleAr, a.kicker, a.lede, ...a.facts.flat(), ...a.sections.flatMap((s) => [s.heading, ...paragraphs(s.body)])])),
  ...provinces.map((p) => {
    const detail = provinceDetails[p.slug];
    return makeEntry("province", p.slug, p.name, [p.nameAr, p.overview, p.capital, p.landscape, ...p.highlights, ...(detail?.sections.flatMap((s) => [s.title, ...paragraphs(s.body)]) ?? []), ...(detail?.keyPlaces.flatMap((p) => [p.name, p.note]) ?? []), ...(detail?.traditions ?? [])]);
  }),
  ...events.map((e) => makeEntry("event", e.id, e.title, [e.summary, e.date, e.evidence, e.place ?? ""], e.date)),
  ...collections.map((c) => {
    const page = getCollectionPage(c.slug);
    return makeEntry("collection", c.slug, c.name, [c.nameAr, c.intro, ...c.planned, ...(page ? [page.subtitle, page.evidence, ...page.sections.flatMap((s) => [s.title, ...s.body])] : [])]);
  }),
];
export function searchAtlas(query: string) {
  const normalized = normalizeSearch(query);
  if (normalized.length < 2) return [];
  const terms = normalized.split(" ");
  return searchEntries.filter((entry) => terms.every((term) => entry.index.includes(term)));
}